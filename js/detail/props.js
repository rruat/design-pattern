/* Terceiro painel (Propriedades): mostra os campos do item e, se houver, o histórico em linha do tempo.
   Quem abre e fecha o painel é js/layout/panes.js. */
(function () {
    const NN = window.NN;
    const el = NN.el;

    const propsBody = document.querySelector('#m-pane-3 > main');

    // Campos do item (props) e histórico (history) do item selecionado
    function renderProps(title, props, history) {
        propsBody.textContent = '';
        propsBody.appendChild(el('h3', 'm-props-heading', title));
        const list = el('dl', 'm-props');
        props.forEach(function (p) {
            list.appendChild(el('dt', '', p[0]));
            list.appendChild(el('dd', '', p[1]));
        });
        propsBody.appendChild(list);
        if (history && history.length) {
            propsBody.appendChild(el('h4', 'm-doc-sub', 'Histórico'));
            const timeline = el('ol', 'm-timeline');
            history.forEach(function (h) {
                const li = el('li', 'm-timeline-item');
                li.appendChild(el('span', 'm-timeline-when', h[0]));
                li.appendChild(el('span', 'm-timeline-what', h[1]));
                timeline.appendChild(li);
            });
            propsBody.appendChild(timeline);
        }
    }

    // Estado vazio: nenhum item selecionado
    function renderPropsEmpty() {
        propsBody.textContent = '';
        const empty = el('div', 'm-empty');
        const icon = el('div', 'm-empty-icon');
        icon.appendChild(el('span', 'material-symbols-outlined', 'tune'));
        empty.appendChild(icon);
        empty.appendChild(el('h3', '', 'Propriedades'));
        empty.appendChild(el('p', '', 'Selecione um item na lista.'));
        propsBody.appendChild(empty);
    }

    NN.props = {
        render: renderProps,
        renderEmpty: renderPropsEmpty
    };
})();
