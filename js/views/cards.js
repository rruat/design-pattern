/* View Cards (lista em linhas agrupadas): tipo de tela padrão e base das linhas de outras views.
   Registro: NN.views.cards. Também exporta NN.rows.groupedRows para as outras views usarem. */
(function () {
    const NN = window.NN;
    const el = NN.el;

    // Linha selecionável: abre o detalhe no segundo painel
    function makeRow(r) {
        const row = el('article', 'm-row');
        row.setAttribute('role', 'button');
        row.tabIndex = 0;
        row.appendChild(el('span', 'material-symbols-outlined m-row-icon', r.icon || 'description'));
        const text = el('div', 'm-row-text');
        text.appendChild(el('h3', 'm-row-title', r.title));
        text.appendChild(el('p', 'm-row-desc', r.desc));
        row.appendChild(text);
        const actions = el('span', 'm-row-actions');
        ['edit', 'content_copy', 'delete'].forEach(function (a) {
            actions.appendChild(el('span', 'material-symbols-outlined', a));
        });
        row.appendChild(actions);
        NN.itemData.set(row, r);
        return row;
    }

    // Agrupa os registros pelo campo group, na ordem em que aparecem
    function groupedRows(records) {
        const order = [];
        const byGroup = {};
        records.forEach(function (r) {
            const g = r.group || 'Itens';
            if (!byGroup[g]) {
                byGroup[g] = [];
                order.push(g);
            }
            byGroup[g].push(r);
        });
        const frag = document.createDocumentFragment();
        order.forEach(function (g) {
            const wrap = el('section', 'm-group');
            wrap.appendChild(el('h4', 'm-sub-section', g));
            const rows = el('div', 'm-rows');
            byGroup[g].forEach(function (r) { rows.appendChild(makeRow(r)); });
            wrap.appendChild(rows);
            frag.appendChild(wrap);
        });
        return frag;
    }

    function buildCards(cfg) {
        return groupedRows(cfg.records);
    }

    NN.rows = {
        groupedRows: groupedRows
    };
    NN.views.cards = buildCards;
})();
