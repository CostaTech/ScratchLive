# ScratchLive – collab live

## Avvio in sviluppo

Due terminali, dentro `scratch-gui/`:

```bash
npm run collab:emulator   # Firebase locale: Database (9000) + Auth (9099), pannello su http://localhost:4000
npm start                 # editor su http://localhost:8601
```

Apri http://localhost:8601, premi **Collabora** nella barra menu: l'URL diventa
`?room=xxxx`. Con **Copia link** lo mandi agli altri, che aprendolo entrano nella stessa stanza.
Senza `?room=` l'editor funziona come Scratch normale.

Da un altro PC della stessa rete: `http://<IP-di-questo-PC>:8601/?room=xxxx`
(l'emulatore ascolta su 0.0.0.0).

## File

| file | cosa fa |
|---|---|
| `src/lib/collab/collab-session.js` | tutta la logica di sincronizzazione |
| `src/lib/collab/firebase-config.js` | configurazione Firebase / emulatore |
| `src/components/collab-status/` | indicatore nella barra menu (Collabora, utenti online, Copia link) |
| `src/containers/blocks.jsx` | aggancia il listener collab al workspace (righe marcate `ScratchLive`) |
| `src/components/menu-bar/menu-bar.jsx` | mostra `<CollabStatus />` |
| `firebase.json`, `database.rules.json` | emulatore e regole del database |
| `scripts/relative-public-path-loader.js` | fa trovare il worker di scratch-storage anche quando il sito è in una sottocartella (GitHub Pages) |
| `.github/workflows/deploy-pages.yml` | build e pubblicazione automatica su GitHub Pages a ogni push su `main` |
| `static/favicon.svg` | icona della scheda (due gatti di spalle, disegno originale) |
| `webpack.config.js` | copia il worker `chunks/fetch-worker` di scratch-storage (senza, la libreria di sprite/costumi/suoni non carica: bug dello scratch-gui originale) |

## Come funziona

Firebase Realtime Database, sotto `rooms/{roomId}/`:

- `base` – progetto di partenza (JSON della VM + blocchi grezzi con i loro id) e chiave del log da cui ripartire
- `log` – modifiche in ordine:
  - `b` evento Blockly (crea/sposta/cancella/cambia blocco, variabili, commenti), con il nome dello sprite
  - `x` blocchi copiati su un altro sprite o dallo zaino
  - `s` snapshot completo, per le modifiche strutturali (sprite aggiunti/rinominati/eliminati, costumi, suoni, disegni nel paint editor, sfondi, estensioni, progetto caricato da file)
  - `p` proprietà di uno sprite: x, y, dimensione, direzione, visibilità, costume corrente, trascinabile, stile di rotazione
- `assets` – costumi e suoni in base64 (solo quelli creati o caricati dagli utenti: gli asset della
  libreria di Scratch e del progetto di default arrivano dal CDN o dal sito, non occupano quota)
- `presence` – utenti collegati (rimossi automaticamente alla disconnessione)

Ogni visitatore fa un login **anonimo** (Firebase Auth) e ogni voce scritta porta il suo `uid`.
Le regole (`database.rules.json`) permettono di leggere/scrivere una stanza solo a chi è autenticato e
ne conosce l'id, impediscono di elencare le stanze, di scrivere a nome di altri e di modificare o
cancellare il log.

Chi riceve un evento lo applica alla VM sullo sprite giusto. Se sta guardando quello sprite, lo
applica anche al workspace con gli eventi Blockly disattivati, così non rimbalza.
Gli sprite sono identificati per **nome**, perché gli id dei target cambiano a ogni caricamento.

Debug dalla console del browser: `ScratchLive.status`, `ScratchLive.vm`.

## Limiti attuali (v1)

- Niente OT/CRDT: due modifiche **contemporanee allo stesso blocco** possono finire in ordine diverso sui client.
  Uno snapshot che arriva insieme a un'operazione sui blocchi può annullarla.
- Una modifica strutturale ricarica il progetto per gli altri: gli script in esecuzione si fermano.
- L'esecuzione (bandiera verde) è locale: mentre il progetto gira i movimenti degli sprite non vengono
  trasmessi; allo stop viene inviato lo stato finale. I valori delle variabili non sono sincronizzati.
- Il log cresce: si compatta solo quando c'è uno snapshot.
- Gli asset stanno nel Realtime DB (massimo 10 MB per scrittura): per suoni grandi conviene Firebase Storage.
- Chi ha il link di una stanza può modificarla tutta (come "chiunque abbia il link" di Google Docs).
- Le stanze vecchie non vengono cancellate da sole: si eliminano dalla console Firebase.

## Pubblicazione (GitHub Pages + Firebase gratuito)

Sviluppo (`npm start`) usa sempre gli emulatori; la build di produzione usa il progetto Firebase reale.
Per provare la build di produzione con gli emulatori: aggiungere `?emulator=1` all'URL.

1. Progetto Firebase (piano Spark, gratuito, senza carta): console.firebase.google.com →
   crea progetto → **Realtime Database** (modalità bloccata) → **Authentication** → provider **Anonimo**.
2. Impostazioni progetto → Le tue app → Web → registra l'app → copia il `firebaseConfig` in
   `src/lib/collab/firebase-config.js` (`productionConfig`). Questi valori non sono segreti.
3. Pubblica le regole: `npx firebase login` poi `npx firebase deploy --only database --project <id-progetto>`.
4. Authentication → Impostazioni → Domini autorizzati → aggiungi `<utente>.github.io`.
5. Su GitHub: Settings → Pages → Source: **GitHub Actions**. Ogni push su `main` pubblica il sito.
