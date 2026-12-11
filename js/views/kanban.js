/* View Kanban: colunas com cards. Cada card não seleciona sozinho: só o botão "Ver detalhes" abre o 2º painel.
   Registro: NN.views.kanban. */
(function () {
    const NN = window.NN;
    const el = NN.el;

    function buildKanban(cfg) {
        const board = el('div', 'm-kanban');
        cfg.columns.forEach(function (col) {
            const column = el('section', 'm-kanban-col');
            column.appendChild(el('h4', 'm-kanban-head', col.name + ' · ' + col.cards.length));
            const cards = el('div', 'm-kanban-list');
            col.cards.forEach(function (k) {
                // Card sem seleção direta: só o botão "Ver detalhes" abre o 2º painel
                const card = el('article', 'm-kanban-card m-detail-item');
                NN.itemData.set(card, k);
                card.appendChild(el('h3', 'm-kanban-title', k.title));
                card.appendChild(el('p', 'm-row-desc', k.desc));
                const btn = el('button', 'm-action m-open-detail', 'Ver detalhes');
                btn.type = 'button';
                card.appendChild(btn);
                cards.appendChild(card);
            });
            column.appendChild(cards);
            board.appendChild(column);
        });
        return board;
    }

    NN.views.kanban = buildKanban;
})();
