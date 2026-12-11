/* View Tabela: um painel, sem detalhes. cfg.selectable adiciona uma coluna de marcação por linha
   (o cabeçalho dessa coluna fica em branco). Os valores de cada linha ficam em NN.rowData para os filtros.
   Registro: NN.views.table. */
(function () {
    const NN = window.NN;
    const el = NN.el;

    function buildTable(cfg) {
        const wrap = el('div', 'm-table-wrap');
        const table = el('table', 'm-table');
        const head = el('tr');
        if (cfg.selectable) head.appendChild(el('th', 'm-table-check'));
        cfg.columns.forEach(function (c, i) {
            const th = el('th', '');
            if (cfg.icons && cfg.icons[i]) th.appendChild(el('span', 'material-symbols-outlined m-th-icon', cfg.icons[i]));
            th.appendChild(el('span', 'm-th-text', c));
            head.appendChild(th);
        });
        table.appendChild(head);
        cfg.rows.forEach(function (cols) {
            const row = el('tr');
            if (cfg.selectable) {
                const td = el('td', 'm-table-check');
                const mark = el('button', 'm-check material-symbols-outlined', 'check_box_outline_blank');
                mark.type = 'button';
                mark.setAttribute('aria-pressed', 'false');
                mark.setAttribute('aria-label', 'Selecionar ' + cols[0]);
                mark.addEventListener('click', function () {
                    const on = mark.getAttribute('aria-pressed') !== 'true';
                    mark.setAttribute('aria-pressed', String(on));
                    mark.textContent = on ? 'check_box' : 'check_box_outline_blank';
                });
                td.appendChild(mark);
                row.appendChild(td);
            }
            cols.forEach(function (v) { row.appendChild(el('td', '', v)); });
            NN.rowData.set(row, { values: cols, names: cfg.columns });
            table.appendChild(row);
        });
        wrap.appendChild(table);
        return wrap;
    }

    NN.views.table = buildTable;
})();
