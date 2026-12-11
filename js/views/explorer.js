/* View Explorador: caminho no topo e pastas como grupos de linhas (arquivos abrem o detalhe).
   Registro: NN.views.explorer. */
(function () {
    const NN = window.NN;
    const el = NN.el;

    function buildExplorer(cfg) {
        const frag = document.createDocumentFragment();
        frag.appendChild(el('div', 'm-crumb', 'Raiz › ' + cfg.path));
        frag.appendChild(NN.rows.groupedRows(cfg.records));
        return frag;
    }

    NN.views.explorer = buildExplorer;
})();
