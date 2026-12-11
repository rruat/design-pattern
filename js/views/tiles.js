/* View Indicadores: blocos de KPI (título = rótulo, desc = valor).
   Registro: NN.views.tiles. */
(function () {
    const NN = window.NN;
    const el = NN.el;

    function buildTiles(cfg) {
        const grid = el('div', 'm-kpis');
        cfg.records.forEach(function (r) {
            const tile = el('div', 'm-kpi');
            tile.appendChild(el('h3', 'm-kpi-label', r.title));
            tile.appendChild(el('p', 'm-kpi-value', r.desc));
            grid.appendChild(tile);
        });
        return grid;
    }

    NN.views.tiles = buildTiles;
})();
