/**
 * ScratchLive – sessione di editing collaborativo in tempo reale.
 *
 * Modello dati su Firebase Realtime Database:
 *
 *   rooms/{roomId}/base      {p, logKey, ts}  progetto di partenza (JSON della VM) e
 *                                             chiave del log da cui ripartire
 *   rooms/{roomId}/log/{key} {c, k, ...}      log ordinato delle modifiche:
 *        k = 'b'  operazione sui blocchi  {t: target, e: evento serializzato}
 *        k = 's'  snapshot dell'intero progetto  {p: JSON della VM, rb: blocchi grezzi}
 *        k = 'x'  blocchi copiati su un altro sprite  {t, blocks}
 *        k = 'p'  proprietà di uno sprite (x, y, dimensione, direzione, costume…)  {t, v}
 *   rooms/{roomId}/assets/{assetId_formato}   costumi/suoni in base64
 *   rooms/{roomId}/presence/{uid}_{clientId}  utenti collegati
 *
 * Ogni voce del log porta `u` = uid Firebase Auth (login anonimo): le regole in
 * database.rules.json verificano che nessuno scriva a nome di altri.
 *
 * - Le modifiche ai blocchi (crea, sposta, cancella, cambia campo, variabili,
 *   commenti) viaggiano come singoli eventi Blockly: sono piccole e non
 *   disturbano chi sta lavorando su altri blocchi.
 * - Le modifiche "strutturali" (sprite aggiunti/rinominati/eliminati, costumi,
 *   suoni, estensioni, progetto caricato da file) viaggiano come snapshot completo
 *   del progetto, che gli altri client ricaricano.
 * - Chi entra in una stanza carica `base` e riapplica il log successivo.
 */
import {initializeApp} from 'firebase/app';
import {connectAuthEmulator, getAuth, signInAnonymously} from 'firebase/auth';
import {
    connectDatabaseEmulator,
    get,
    getDatabase,
    onChildAdded,
    onDisconnect,
    onValue,
    orderByKey,
    push,
    query,
    ref,
    remove,
    runTransaction,
    serverTimestamp,
    set,
    startAfter
} from 'firebase/database';

import log from '../log';
import {
    AUTH_EMULATOR_PORT,
    DATABASE_EMULATOR_PORT,
    EMULATOR_HOST,
    USE_EMULATOR,
    firebaseConfig,
    isConfigured
} from './firebase-config';
import spriteLibrary from '../libraries/sprites.json';
import costumeLibrary from '../libraries/costumes.json';
import backdropLibrary from '../libraries/backdrops.json';
import soundLibrary from '../libraries/sounds.json';

const STAGE_KEY = '__stage__';
const STRUCTURE_DEBOUNCE_MS = 700;
const PROPS_THROTTLE_MS = 100;

/* Eventi Blockly che modificano il progetto (gli altri sono solo UI). */
const EVENT_CLASSES = {
    create: 'Create',
    delete: 'Delete',
    change: 'Change',
    move: 'Move',
    var_create: 'VarCreate',
    var_delete: 'VarDelete',
    var_rename: 'VarRename',
    comment_create: 'CommentCreate',
    comment_change: 'CommentChange',
    comment_move: 'CommentMove',
    comment_delete: 'CommentDelete'
};

let firebaseApp = null;
let database = null;
let auth = null;
const getApp = () => {
    if (!firebaseApp) firebaseApp = initializeApp(firebaseConfig, 'scratchlive');
    return firebaseApp;
};
const getDb = () => {
    if (!database) {
        database = getDatabase(getApp());
        if (USE_EMULATOR) connectDatabaseEmulator(database, EMULATOR_HOST, DATABASE_EMULATOR_PORT);
    }
    return database;
};
const getAuthInstance = () => {
    if (!auth) {
        auth = getAuth(getApp());
        if (USE_EMULATOR) {
            connectAuthEmulator(auth, `http://${EMULATOR_HOST}:${AUTH_EMULATOR_PORT}`, {disableWarnings: true});
        }
    }
    return auth;
};

/*
 * Asset che ogni client sa già procurarsi da solo (libreria di Scratch sul CDN):
 * non serve caricarli su Firebase, si risparmia spazio della quota gratuita.
 */
const PUBLIC_ASSET_IDS = new Set();
[costumeLibrary, backdropLibrary, soundLibrary].forEach(lib => lib.forEach(item => PUBLIC_ASSET_IDS.add(item.assetId)));
spriteLibrary.forEach(sprite => {
    sprite.costumes.forEach(c => PUBLIC_ASSET_IDS.add(c.assetId));
    sprite.sounds.forEach(snd => PUBLIC_ASSET_IDS.add(snd.assetId));
});

const randomId = (len = 8) => {
    const chars = 'abcdefghijkmnpqrstuvwxyz23456789';
    let out = '';
    const bytes = crypto.getRandomValues(new Uint8Array(len));
    for (let i = 0; i < len; i++) out += chars[bytes[i] % chars.length];
    return out;
};

const toBase64 = bytes => {
    let binary = '';
    const CHUNK = 0x8000;
    for (let i = 0; i < bytes.length; i += CHUNK) {
        binary += String.fromCharCode.apply(null, bytes.subarray(i, i + CHUNK));
    }
    return btoa(binary);
};

const fromBase64 = b64 => {
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
};

const assetKey = (assetId, dataFormat) => `${assetId}_${dataFormat}`;

/* Blockly consegna gli eventi con setTimeout(0): due giri bastano a svuotare la coda. */
const flushBlocklyEvents = () => new Promise(resolve => setTimeout(() => setTimeout(resolve, 0), 0));

class CollabSession {
    constructor () {
        this.vm = null;
        this.ScratchBlocks = null;
        this.workspace = null;
        this.roomId = null;
        this.clientId = randomId(12);
        this.active = false;
        this.applying = 0;
        this.capturePaused = 0;
        this.originalShareBlocks = null;
        this.uid = null;
        this.lastProps = {};
        this.propsTimer = null;
        this.running = false;
        this.queue = Promise.resolve();
        this.knownAssets = new Set();
        this.lastSignature = null;
        this.structureTimer = null;
        this.refreshTimer = null;
        this.unsubscribers = [];
        this.statusListeners = new Set();
        this.status = {state: 'idle', roomId: null, users: 0, error: null};

        this.blockListener = this.blockListener.bind(this);
        this.scheduleStructureCheck = this.scheduleStructureCheck.bind(this);
        this.scheduleTargetCheck = this.scheduleTargetCheck.bind(this);
        this.handleRunStart = this.handleRunStart.bind(this);
        this.handleRunStop = this.handleRunStop.bind(this);
    }

    /* ---------- integrazione con la GUI ---------- */

    /**
     * Chiamato da containers/blocks.jsx quando il workspace è pronto.
     * @param {object} ScratchBlocks - la libreria scratch-blocks collegata alla VM
     * @param {object} workspace - il workspace principale
     */
    attachWorkspace (ScratchBlocks, workspace) {
        this.ScratchBlocks = ScratchBlocks;
        this.workspace = workspace;
    }

    detachWorkspace (workspace) {
        if (this.workspace === workspace) this.workspace = null;
    }

    /**
     * Blockly accoda gli eventi e li invia con setTimeout(0): quelli generati mentre
     * la GUI ricarica il workspace (cambio sprite, progetto caricato) arriverebbero
     * dopo, come se l'utente avesse cancellato e ricreato tutti i blocchi.
     * resumeCapture() riattiva la cattura solo dopo lo svuotamento di quella coda.
     */
    pauseCapture () {
        this.capturePaused++;
    }

    resumeCapture () {
        setTimeout(() => {
            this.capturePaused--;
        }, 0);
    }

    onStatusChange (fn) {
        this.statusListeners.add(fn);
        fn(this.status);
        return () => this.statusListeners.delete(fn);
    }

    setStatus (patch) {
        this.status = Object.assign({}, this.status, patch);
        this.statusListeners.forEach(fn => fn(this.status));
    }

    path (sub) {
        return ref(getDb(), `rooms/${this.roomId}/${sub}`);
    }

    /* ---------- avvio / stop ---------- */

    /**
     * Entra in una stanza. Se la stanza è vuota, il progetto aperto ora diventa
     * il progetto della stanza; altrimenti viene sostituito da quello della stanza.
     * @param {VirtualMachine} vm - la VM della GUI
     * @param {string} roomId - id della stanza
     */
    async start (vm, roomId) {
        if (this.active) return;
        this.vm = vm;
        this.roomId = roomId;
        this.active = true;
        this.setStatus({state: 'connecting', roomId, error: null});

        try {
            if (!isConfigured) {
                throw new Error('Firebase non configurato: compila src/lib/collab/firebase-config.js');
            }
            const credential = await signInAnonymously(getAuthInstance());
            this.uid = credential.user.uid;
            // Asset del progetto di default: inclusi nel sito, ogni client li ha già.
            const builtin = vm.runtime.storage.builtinHelper.assets;
            Object.keys(builtin).forEach(id => PUBLIC_ASSET_IDS.add(id));

            let startKey;
            let baseSnap = await get(this.path('base'));

            if (!baseSnap.exists()) {
                // Stanza nuova: proviamo a diventarne i creatori.
                await this.uploadAssets();
                const reservedKey = push(this.path('log')).key; // solo genera la chiave
                const mine = {
                    u: this.uid,
                    p: this.vm.toJSON(),
                    rb: this.rawBlocks(),
                    logKey: reservedKey,
                    ts: Date.now(),
                    by: this.clientId
                };
                const result = await runTransaction(this.path('base'), cur => (cur === null ? mine : void 0));
                if (result.committed && result.snapshot.val().by === this.clientId) {
                    startKey = reservedKey;
                } else {
                    baseSnap = result.snapshot; // qualcuno ci ha preceduto
                }
            }

            if (typeof startKey === 'undefined') {
                const base = baseSnap.val();
                await this.applySnapshot(base.p, base.rb);
                startKey = base.logKey;
            }

            this.lastSignature = this.structureSignature();
            this.listenLog(startKey);
            this.listenPresence();
            this.wrapShareBlocks();
            this.running = this.vm.runtime.threads.length > 0;
            this.snapshotProps();
            this.vm.on('PROJECT_CHANGED', this.scheduleTargetCheck);
            this.vm.on('targetsUpdate', this.scheduleTargetCheck);
            this.vm.on('PROJECT_RUN_START', this.handleRunStart);
            this.vm.on('PROJECT_RUN_STOP', this.handleRunStop);
            this.setStatus({state: 'online'});
        } catch (err) {
            log.error('ScratchLive collab: start failed', err);
            this.active = false;
            this.setStatus({state: 'error', error: err.message || String(err)});
        }
    }

    stop () {
        if (!this.active) return;
        this.active = false;
        this.unsubscribers.forEach(unsub => unsub());
        this.unsubscribers = [];
        if (this.originalShareBlocks) {
            this.vm.shareBlocksToTarget = this.originalShareBlocks;
            this.originalShareBlocks = null;
        }
        this.vm.removeListener('PROJECT_CHANGED', this.scheduleTargetCheck);
        this.vm.removeListener('targetsUpdate', this.scheduleTargetCheck);
        this.vm.removeListener('PROJECT_RUN_START', this.handleRunStart);
        this.vm.removeListener('PROJECT_RUN_STOP', this.handleRunStop);
        remove(this.path(`presence/${this.presenceKey()}`));
        this.setStatus({state: 'idle', users: 0});
    }

    listenLog (startKey) {
        const q = startKey ?
            query(this.path('log'), orderByKey(), startAfter(startKey)) :
            query(this.path('log'), orderByKey());
        this.unsubscribers.push(onChildAdded(q, snap => {
            const entry = snap.val();
            if (!entry || entry.c === this.clientId) return; // le nostre le abbiamo già
            this.enqueue(() => this.applyEntry(entry));
        }));
    }

    presenceKey () {
        return `${this.uid}_${this.clientId}`;
    }

    /**
     * Aggiunge una voce al log, firmata con il nostro uid e clientId.
     * @param {object} entry - la voce (k = tipo, più i suoi dati)
     * @returns {{key: string, write: Promise}} chiave della voce e promessa della scrittura
     */
    pushLog (entry) {
        const entryRef = push(this.path('log'));
        const write = set(entryRef, Object.assign({u: this.uid, c: this.clientId}, entry));
        write.catch(err => log.error('ScratchLive collab: write rejected', entry.k, err));
        return {key: entryRef.key, write};
    }

    listenPresence () {
        const me = this.path(`presence/${this.presenceKey()}`);
        // onDisconnect: il server ci rimuove se chiudiamo la pagina o cade la rete
        onDisconnect(me).remove();
        set(me, {joinedAt: serverTimestamp()});
        this.unsubscribers.push(onValue(this.path('presence'), snap => {
            this.setStatus({users: snap.exists() ? Object.keys(snap.val()).length : 0});
        }));
        this.unsubscribers.push(onValue(ref(getDb(), '.info/connected'), snap => {
            if (!this.active) return;
            if (snap.val() === true) {
                onDisconnect(me).remove();
                set(me, {joinedAt: serverTimestamp()});
                this.setStatus({state: 'online'});
            } else if (this.status.state === 'online') {
                this.setStatus({state: 'reconnecting'});
            }
        }));
    }

    enqueue (task) {
        this.queue = this.queue.then(task).catch(err => {
            log.error('ScratchLive collab: failed to apply remote change', err);
        });
        return this.queue;
    }

    async applyEntry (entry) {
        if (entry.k === 'b') this.applyBlockOp(entry);
        else if (entry.k === 'x') this.applySharedBlocks(entry);
        else if (entry.k === 'p') this.applyProps(entry);
        else if (entry.k === 's') await this.applySnapshot(entry.p, entry.rb);
    }

    /* ---------- target: identificati per nome (gli id cambiano a ogni caricamento) ---------- */

    targetKey (target) {
        return target.isStage ? STAGE_KEY : target.sprite.name;
    }

    findTarget (key) {
        if (key === STAGE_KEY) return this.vm.runtime.getTargetForStage();
        return this.vm.runtime.getSpriteTargetByName(key);
    }

    /* ---------- blocchi: locale -> Firebase ---------- */

    serializeEvent (e) {
        const props = {type: e.type};
        Object.keys(e).forEach(k => {
            const v = e[k];
            if (k === 'workspaceId' || k === 'comment_' || typeof v === 'undefined' || typeof v === 'function') return;
            if (v && typeof v === 'object' && v.nodeType === 1) {
                props[k] = {__xml: this.ScratchBlocks.Xml.domToText(v)};
            } else {
                props[k] = v;
            }
        });
        return JSON.stringify(props);
    }

    /**
     * Listener del workspace, registrato accanto a vm.blockListener in blocks.jsx
     * (e staccato insieme a lui quando la GUI ricarica il workspace).
     * @param {Blockly.Events.Abstract} e - evento Blockly
     */
    blockListener (e) {
        if (!this.active || this.applying || this.capturePaused || !EVENT_CLASSES[e.type]) return;
        const target = this.vm.editingTarget;
        if (!target) return;
        let serialized;
        try {
            serialized = this.serializeEvent(e);
        } catch (err) {
            log.warn('ScratchLive collab: cannot serialize event', e.type, err);
            return;
        }
        this.pushLog({
            k: 'b',
            t: this.targetKey(target),
            e: serialized
        });
    }

    /* ---------- blocchi: Firebase -> locale ---------- */

    buildEvent (props) {
        const SB = this.ScratchBlocks;
        const Ctor = SB.Events[EVENT_CLASSES[props.type]];
        const ev = Object.create(Ctor.prototype);
        Object.keys(props).forEach(k => {
            const v = props[k];
            ev[k] = (v && typeof v === 'object' && typeof v.__xml === 'string') ?
                SB.Xml.textToDom(`<xml>${v.__xml}</xml>`).firstChild :
                v;
        });
        delete ev.type; // resta quello del prototipo
        if (this.workspace) ev.workspaceId = this.workspace.id;
        return ev;
    }

    applyBlockOp (entry) {
        const target = this.findTarget(entry.t);
        if (!target || !this.ScratchBlocks) {
            log.warn('ScratchLive collab: target not found', entry.t);
            return;
        }
        const props = JSON.parse(entry.e);
        const stage = this.vm.runtime.getTargetForStage();
        const isEditing = target === this.vm.editingTarget;
        const isVar = props.type.indexOf('var_') === 0;
        const isGlobalVar = isVar && (props.type === 'var_create' ?
            !props.isLocal :
            Object.prototype.hasOwnProperty.call(stage.variables, props.varId));

        // 1) VM: applichiamo l'evento al target giusto, anche se non è quello aperto.
        //    La VM usa getEditingTarget() per variabili/commenti, quindi lo
        //    impostiamo temporaneamente.
        const runtime = this.vm.runtime;
        const prevEditing = runtime._editingTarget;
        runtime._editingTarget = target;
        try {
            target.blocks.blocklyListen(this.buildEvent(props));
        } finally {
            runtime._editingTarget = prevEditing;
        }

        // 2) UI: se l'utente sta guardando quel target, aggiorniamo il workspace
        //    con gli eventi Blockly disattivati (così non tornano alla VM né a Firebase).
        if (this.workspace && (isEditing || isGlobalVar)) {
            const SB = this.ScratchBlocks;
            SB.Events.disable();
            try {
                this.buildEvent(props).run(true);
            } catch (err) {
                log.warn('ScratchLive collab: UI apply failed, refreshing workspace', err);
                this.scheduleWorkspaceRefresh();
            } finally {
                SB.Events.enable();
            }
            if (isVar && this.workspace.getToolbox()) {
                this.workspace.getToolbox().refreshSelection();
            }
        }
    }

    /**
     * Copiare uno script su un altro sprite (o dallo zaino) modifica la VM
     * direttamente, senza eventi Blockly: mandiamo i blocchi creati, con i loro id.
     */
    wrapShareBlocks () {
        const vm = this.vm;
        const original = vm.shareBlocksToTarget;
        this.originalShareBlocks = original;
        vm.shareBlocksToTarget = (blocks, targetId, optFromTargetId) => {
            const target = vm.runtime.getTargetById(targetId);
            const before = new Set(target ? Object.keys(target.blocks._blocks) : []);
            return original.call(vm, blocks, targetId, optFromTargetId).then(result => {
                if (this.active && !this.applying && target) {
                    const added = Object.keys(target.blocks._blocks)
                        .filter(id => !before.has(id))
                        .map(id => target.blocks._blocks[id]);
                    if (added.length) {
                        this.pushLog({
                            k: 'x',
                            t: this.targetKey(target),
                            blocks: JSON.stringify(added)
                        });
                    }
                }
                return result;
            });
        };
    }

    applySharedBlocks (entry) {
        const target = this.findTarget(entry.t);
        if (!target) return;
        JSON.parse(entry.blocks).forEach(block => {
            if (!target.blocks.getBlock(block.id)) target.blocks.createBlock(block);
        });
        target.blocks.updateTargetSpecificBlocks(target.isStage);
        if (target === this.vm.editingTarget) this.scheduleWorkspaceRefresh();
    }

    /** Ricarica il workspace dalla VM (fallback), aspettando la fine di un eventuale drag. */
    scheduleWorkspaceRefresh () {
        clearTimeout(this.refreshTimer);
        this.refreshTimer = setTimeout(() => {
            if (this.workspace && this.workspace.isDragging()) {
                this.scheduleWorkspaceRefresh();
                return;
            }
            this.applying++;
            try {
                this.vm.emitWorkspaceUpdate();
            } finally {
                this.applying--;
            }
        }, 150);
    }

    /* ---------- modifiche strutturali (sprite, costumi, suoni, estensioni) ---------- */

    structureSignature () {
        const targets = this.vm.runtime.targets
            .filter(t => t.isOriginal)
            .map(t => [
                this.targetKey(t),
                t.sprite.costumes.map(c => [c.assetId, c.name, c.rotationCenterX, c.rotationCenterY]),
                t.sprite.sounds.map(s => [s.assetId, s.name])
            ]);
        const extensions = Array.from(this.vm.extensionManager._loadedExtensions.keys()).sort();
        return JSON.stringify([targets, extensions]);
    }

    /* ---------- proprietà degli sprite (posizione, dimensione, costume…) ---------- */

    readProps (t) {
        if (t.isStage) return {c: t.currentCostume};
        return {
            x: Math.round(t.x * 100) / 100,
            y: Math.round(t.y * 100) / 100,
            s: Math.round(t.size * 100) / 100,
            d: Math.round(t.direction * 100) / 100,
            v: t.visible,
            c: t.currentCostume,
            g: t.draggable,
            r: t.rotationStyle
        };
    }

    /** Memorizza le proprietà attuali come "già sincronizzate", senza inviarle. */
    snapshotProps () {
        this.lastProps = {};
        this.vm.runtime.targets.filter(t => t.isOriginal).forEach(t => {
            this.lastProps[this.targetKey(t)] = JSON.stringify(this.readProps(t));
        });
    }

    /*
     * Mentre il progetto è in esecuzione gli script muovono gli sprite di continuo:
     * non trasmettiamo ogni passo, solo lo stato in cui restano gli sprite allo stop,
     * così tutti hanno di nuovo lo stesso progetto.
     */
    handleRunStart () {
        this.running = true;
    }

    handleRunStop () {
        this.running = false;
        this.scheduleTargetCheck();
    }

    /** Chiamato a ogni targetsUpdate / PROJECT_CHANGED della VM. */
    scheduleTargetCheck () {
        if (!this.active) return;
        this.scheduleStructureCheck();
        if (!this.propsTimer) {
            this.propsTimer = setTimeout(() => {
                this.propsTimer = null;
                this.checkProps();
            }, PROPS_THROTTLE_MS);
        }
    }

    checkProps () {
        if (!this.active || this.applying || this.running) return;
        this.vm.runtime.targets.filter(t => t.isOriginal).forEach(t => {
            const key = this.targetKey(t);
            const props = JSON.stringify(this.readProps(t));
            if (!(key in this.lastProps)) {
                // Target nuovo: arriverà con lo snapshot strutturale.
                this.lastProps[key] = props;
                return;
            }
            if (this.lastProps[key] === props) return;
            this.lastProps[key] = props;
            this.pushLog({k: 'p', t: key, v: props});
        });
    }

    applyProps (entry) {
        const t = this.findTarget(entry.t);
        if (!t) return;
        const p = JSON.parse(entry.v);
        this.applying++;
        try {
            if (!t.isStage) {
                t.setXY(p.x, p.y, true);
                t.setSize(p.s);
                t.setDirection(p.d);
                t.setVisible(p.v);
                t.setDraggable(p.g);
                t.setRotationStyle(p.r);
            }
            if (typeof p.c === 'number' && p.c < t.sprite.costumes.length) t.setCostume(p.c);
            this.lastProps[entry.t] = JSON.stringify(this.readProps(t));
        } finally {
            this.applying--;
        }
        this.vm.runtime.requestTargetsUpdate(t);
    }

    scheduleStructureCheck () {
        if (!this.active) return;
        clearTimeout(this.structureTimer);
        this.structureTimer = setTimeout(() => {
            this.enqueue(() => this.checkStructure());
        }, STRUCTURE_DEBOUNCE_MS);
    }

    async checkStructure () {
        if (!this.active || this.applying) return;
        const signature = this.structureSignature();
        if (signature === this.lastSignature) return;
        this.lastSignature = signature;
        await this.pushSnapshot();
    }

    async pushSnapshot () {
        await this.uploadAssets();
        const p = this.vm.toJSON();
        const rb = this.rawBlocks();
        this.snapshotProps(); // le proprietà attuali viaggiano dentro lo snapshot
        const entry = this.pushLog({k: 's', p, rb});
        await entry.write;
        // Chi entra dopo parte da qui invece di riapplicare tutto il log.
        await set(this.path('base'), {u: this.uid, p, rb, logKey: entry.key, ts: Date.now(), by: this.clientId});
    }

    /**
     * Il formato sb3 compatta i blocchi-valore (es. il "10" di "fai 10 passi") e al
     * caricamento la VM rigenera i loro id a caso: ogni client avrebbe id diversi e le
     * modifiche successive a quei valori non troverebbero il blocco. Per questo insieme
     * allo snapshot mandiamo anche i blocchi "grezzi" della VM, con i loro id.
     * @returns {string} JSON {targetKey: [blocchi]}
     */
    rawBlocks () {
        const out = {};
        this.vm.runtime.targets.filter(t => t.isOriginal).forEach(t => {
            out[this.targetKey(t)] = Object.values(t.blocks._blocks);
        });
        return JSON.stringify(out);
    }

    restoreRawBlocks (rawJson) {
        const raw = JSON.parse(rawJson);
        Object.keys(raw).forEach(key => {
            const target = this.findTarget(key);
            if (!target) return;
            target.blocks.deleteAllBlocks();
            raw[key].forEach(block => target.blocks.createBlock(block));
            target.blocks.updateTargetSpecificBlocks(target.isStage);
        });
    }

    /** Rimuove blocchi-valore (shadow) che nessun blocco usa più. */
    pruneOrphanShadows () {
        this.vm.runtime.targets.filter(t => t.isOriginal).forEach(t => {
            const blocks = t.blocks._blocks;
            const used = new Set();
            Object.values(blocks).forEach(b => {
                Object.values(b.inputs).forEach(input => {
                    if (input.block) used.add(input.block);
                    if (input.shadow) used.add(input.shadow);
                });
            });
            Object.values(blocks).forEach(b => {
                if (b.shadow && !b.topLevel && !used.has(b.id)) delete blocks[b.id];
            });
            t.blocks.resetCache();
        });
    }

    async applySnapshot (projectJson, rawBlocksJson) {
        this.applying++;
        try {
            await this.downloadAssets(JSON.parse(projectJson));
            const editing = this.vm.editingTarget;
            const editingKey = editing ? this.targetKey(editing) : null;
            await this.vm.loadProject(projectJson);
            // loadProject ha fatto ricaricare il workspace: lasciamo che Blockly consegni
            // alla VM gli eventi di quel caricamento PRIMA di sostituire i blocchi, altrimenti
            // ricreerebbero i blocchi-valore con gli id casuali.
            await flushBlocklyEvents();
            if (rawBlocksJson) this.restoreRawBlocks(rawBlocksJson);
            const restored = editingKey && this.findTarget(editingKey);
            if (restored && restored !== this.vm.editingTarget) {
                this.vm.setEditingTarget(restored.id);
            } else {
                this.vm.emitWorkspaceUpdate();
            }
            await flushBlocklyEvents();
            this.pruneOrphanShadows();
            this.lastSignature = this.structureSignature();
            this.snapshotProps();
        } finally {
            this.applying--;
        }
    }

    /* ---------- asset (costumi e suoni) ---------- */

    async uploadAssets () {
        const tasks = [];
        this.vm.runtime.targets.filter(t => t.isOriginal).forEach(t => {
            [...t.sprite.costumes, ...t.sprite.sounds].forEach(item => {
                const asset = item.asset;
                if (!asset || !asset.data) return;
                const key = assetKey(asset.assetId, asset.dataFormat);
                if (this.knownAssets.has(key) || PUBLIC_ASSET_IDS.has(asset.assetId)) return;
                this.knownAssets.add(key);
                const assetRef = this.path(`assets/${key}`);
                tasks.push(get(this.path(`assets/${key}/format`)).then(snap => {
                    if (snap.exists()) return;
                    return set(assetRef, {
                        u: this.uid,
                        type: asset.assetType.name,
                        format: asset.dataFormat,
                        data: toBase64(asset.data)
                    });
                })
                    // un altro utente può averlo caricato nello stesso istante: va bene così
                    .catch(err => log.warn('ScratchLive collab: asset upload skipped', key, err.message)));
            });
        });
        await Promise.all(tasks);
    }

    async downloadAssets (project) {
        const storage = this.vm.runtime.storage;
        const tasks = [];
        (project.targets || []).forEach(t => {
            [...(t.costumes || []), ...(t.sounds || [])].forEach(item => {
                const key = assetKey(item.assetId, item.dataFormat);
                if (this.knownAssets.has(key) || PUBLIC_ASSET_IDS.has(item.assetId)) return;
                this.knownAssets.add(key);
                tasks.push(get(this.path(`assets/${key}`)).then(snap => {
                    if (!snap.exists()) return; // asset di libreria: arriva dal CDN di Scratch
                    const {type, format, data} = snap.val();
                    // Mette l'asset nella cache interna dello storage, da cui la VM lo legge.
                    storage.builtinHelper._store(storage.AssetType[type], format, fromBase64(data), item.assetId);
                }));
            });
        });
        await Promise.all(tasks);
    }
}

/* Una sola sessione per pagina. */
const collabSession = new CollabSession();
// Comodo per il debug dalla console del browser: window.ScratchLive.status, .vm, ...
if (typeof window !== 'undefined') window.ScratchLive = collabSession;

export const getRoomFromUrl = () => {
    const match = window.location.search.match(/[?&]room=([A-Za-z0-9_-]{3,64})/);
    return match ? match[1] : null;
};

export const createRoomId = () => randomId(8);

export default collabSession;
