/* Cliques e teclado da Lista (primeiro painel), por delegação.
   Delegação: os cards podem ser recriados ao abrir uma tela, então o ouvinte fica no painel. */
(function () {
    const NN = window.NN;
    const pane1Root = document.getElementById('m-pane-1');

    pane1Root.addEventListener('click', function (e) {
        // Linha de card de teste: abre o editor no 2º painel
        const crudRow = e.target.closest('.m-row[data-crud]');
        if (crudRow) {
            NN.crud.open(Number(crudRow.dataset.crud));
            return;
        }
        // Botão Novo card (rodapé da lista)
        if (e.target.closest('.m-crud-new')) {
            NN.crud.open(null);
            return;
        }
        // Linha selecionável: mostra o detalhe no 2º painel
        const card = e.target.closest('.m-row[role="button"]');
        if (card) {
            NN.detail.selectItem(card);
            return;
        }
        // Botão "Ver detalhes" (galeria e kanban)
        const openBtn = e.target.closest('.m-open-detail');
        if (openBtn) NN.detail.openDetailFrom(openBtn.closest('.m-detail-item'));
    });

    pane1Root.addEventListener('keydown', function (e) {
        const crudRow = e.target.closest('.m-row[data-crud]');
        if (crudRow && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            NN.crud.open(Number(crudRow.dataset.crud));
            return;
        }
        const card = e.target.closest('.m-row[role="button"]');
        if (card && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            NN.detail.selectItem(card);
        }
    });
})();
