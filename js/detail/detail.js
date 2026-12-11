/* Segundo painel (Documento): mostra o detalhe do item escolhido e limpa a seleção.
   As propriedades vão para o 3º painel (js/detail/props.js). */
(function () {
    const NN = window.NN;

    const docEmpty = document.getElementById('m-doc-empty');
    const docContent = document.getElementById('m-doc-content');
    const docTitle = document.getElementById('m-doc-title');
    const docText = document.getElementById('m-doc-text');
    const doc2Pane = document.getElementById('m-pane-2');

    // Painel de detalhes: sem header quando vazio, com header quando há item selecionado
    function setDocEmpty(isEmpty) {
        doc2Pane.dataset.empty = String(isEmpty);
    }

    // Mostra o detalhe no segundo painel; sem props, usa um resumo com o texto
    function showDetail(title, text, props, history) {
        NN.filters.hide();
        setDocEmpty(false);
        docEmpty.hidden = true;
        docContent.hidden = false;
        docTitle.textContent = title;
        docText.textContent = text;
        NN.props.render(title, props || [['Resumo', text]], history);
    }

    // Estado "nada aberto": limpa a seleção e volta ao texto inicial
    function clearSelection() {
        document.querySelectorAll('#m-pane-1 .m-row, #m-pane-1 .m-detail-item').forEach(function (c) {
            c.classList.remove('is-selected');
        });
        docContent.hidden = true;
        docEmpty.hidden = false;
        setDocEmpty(true);
        NN.props.renderEmpty();
        NN.filters.hide();
        NN.crud.hideEditor();
    }

    // Clique em uma linha (role="button"): abre o detalhe no 2º painel (se estiver fechado, abre 2 painéis)
    function selectItem(card) {
        document.querySelectorAll('#m-pane-1 .m-row').forEach(function (c) {
            c.classList.toggle('is-selected', c === card);
        });
        const r = NN.itemData.get(card) || {};
        if (NN.panes.layout() === '1') NN.panes.applyPanels(2);
        showDetail(r.title || card.querySelector('h3').textContent, r.desc || card.querySelector('p').textContent, r.props, r.history);
    }

    // Botão "Ver detalhes" (galeria e kanban): só ele abre o 2º painel
    function openDetailFrom(item) {
        const r = NN.itemData.get(item) || {};
        document.querySelectorAll('#m-pane-1 .m-detail-item').forEach(function (g) {
            g.classList.toggle('is-selected', g === item);
        });
        if (NN.panes.layout() === '1') NN.panes.applyPanels(2);
        showDetail(r.title, r.desc, r.props, r.history);
    }

    // Fechar o documento: limpa a seleção; itens "sob demanda" (galeria, kanban) voltam para 1 painel
    document.getElementById('m-close-doc').addEventListener('click', function () {
        clearSelection();
        if (NN.state.onDemand) NN.panes.applyPanels(1);
    });

    NN.detail = {
        setDocEmpty: setDocEmpty,
        showDetail: showDetail,
        clearSelection: clearSelection,
        selectItem: selectItem,
        openDetailFrom: openDetailFrom
    };
})();
