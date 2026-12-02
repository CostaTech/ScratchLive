/**
 * ScratchLive: scratch-storage arriva già compilato con `__webpack_require__.p = "/"`,
 * quindi cerca il suo web worker in `/chunks/fetch-worker.*.js` dalla RADICE del dominio.
 * Su GitHub Pages il sito sta in una sottocartella (utente.github.io/repo/) e il worker
 * darebbe 404: la libreria di sprite/costumi/suoni smetterebbe di funzionare.
 * Con un percorso vuoto il worker viene risolto rispetto alla pagina (document.baseURI),
 * che funziona sia in locale sia in una sottocartella.
 * @param {string} source - il codice del modulo
 * @returns {string} il codice con il percorso pubblico relativo
 */
module.exports = function (source) {
    const fixed = source.replace('__webpack_require__.p = "/";', '__webpack_require__.p = "";');
    if (fixed === source) {
        this.emitWarning(new Error('relative-public-path-loader: pattern not found, scratch-storage may have changed'));
    }
    return fixed;
};
