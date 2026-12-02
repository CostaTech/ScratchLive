/**
 * Configurazione Firebase per il collab live di ScratchLive.
 *
 * - `npm start` (sviluppo): usa gli emulatori locali (`npm run collab:emulator`),
 *   nessun account necessario.
 * - `npm run build` (produzione, es. GitHub Pages): usa il progetto Firebase reale
 *   descritto in `firebaseConfig` qui sotto.
 *
 * Per forzare la scelta da URL: ?emulator=1 oppure ?emulator=0
 *
 * Nota: questi valori NON sono segreti. Ogni app web Firebase li espone nel browser;
 * la protezione dei dati la fanno l'autenticazione e le regole in database.rules.json.
 */

const host = (typeof window !== 'undefined' && window.location.hostname) || '127.0.0.1';

const emulatorParam = typeof window !== 'undefined' &&
    window.location.search.match(/[?&]emulator=([01])/);

export const USE_EMULATOR = emulatorParam ?
    emulatorParam[1] === '1' :
    process.env.NODE_ENV !== 'production';

export const EMULATOR_HOST = host;
export const DATABASE_EMULATOR_PORT = 9000;
export const AUTH_EMULATOR_PORT = 9099;

const emulatorConfig = {
    apiKey: 'demo-api-key',
    authDomain: 'demo-scratchlive.firebaseapp.com',
    projectId: 'demo-scratchlive',
    databaseURL: `http://${host}:${DATABASE_EMULATOR_PORT}?ns=demo-scratchlive-default-rtdb`
};

// >>> Incolla qui il firebaseConfig della tua Web App (console Firebase → Impostazioni progetto) <<<
const productionConfig = {
    apiKey: 'DA_COMPILARE',
    authDomain: 'DA_COMPILARE.firebaseapp.com',
    projectId: 'DA_COMPILARE',
    databaseURL: 'https://DA_COMPILARE-default-rtdb.europe-west1.firebasedatabase.app',
    appId: 'DA_COMPILARE'
};

export const firebaseConfig = USE_EMULATOR ? emulatorConfig : productionConfig;

export const isConfigured = USE_EMULATOR || productionConfig.apiKey !== 'DA_COMPILARE';
