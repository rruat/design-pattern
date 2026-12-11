/* Filtros da Lista (view tabela): o botão Filtros do header da Lista abre o painel de filtros no 2º painel.
   Só as telas com cfg.filters mostram o botão.
   Registro: NN.filters.configure(filters) e NN.filters.hide(). */
(function () {
    const NN = window.NN;
    const el = NN.el;

    const filterBtn = document.getElementById('m-filter-btn');
    const filterPanel = document.getElementById('m-filter-panel');
    const docEmpty = document.getElementById('m-doc-empty');
    const docContent = document.getElementById('m-doc-content');
    const doc2Icon = document.querySelector('#m-pane-2 > header .m-header-icon');
    const doc2Title = document.querySelector('#m-pane-2 > header .m-title');

    // Esconde o painel de filtros e volta o cabeçalho do 2º painel para "Documento"
    function hideFilters() {
        filterPanel.hidden = true;
        doc2Title.textContent = 'Documento';
        doc2Icon.textContent = 'description';
    }

    // Um select por filtro ("Todos" não filtra), e os botões Aplicar e Limpar
    function buildFilterPanel(filters) {
        filterPanel.textContent = '';
        filters.forEach(function (f) {
            const field = el('label', 'm-field');
            field.appendChild(el('span', '', f.label));
            const sel = el('select', 'm-select');
            sel.dataset.column = f.column;
            const all = el('option', '', 'Todos');
            all.value = '';
            sel.appendChild(all);
            f.options.forEach(function (o) {
                const opt = el('option', '', o);
                opt.value = o;
                sel.appendChild(opt);
            });
            field.appendChild(sel);
            filterPanel.appendChild(field);
        });
        const actions = el('div', 'm-filter-actions');
        const apply = el('button', 'm-action', 'Aplicar');
        apply.type = 'button';
        apply.addEventListener('click', applyFilters);
        const clear = el('button', 'm-action', 'Limpar');
        clear.type = 'button';
        clear.addEventListener('click', function () {
            filterPanel.querySelectorAll('select').forEach(function (s) { s.value = ''; });
            applyFilters();
        });
        actions.appendChild(apply);
        actions.appendChild(clear);
        filterPanel.appendChild(actions);
    }

    // Esconde as linhas da tabela que não batem com os filtros escolhidos
    function applyFilters() {
        const table = document.querySelector('#m-pane-1 .m-table');
        if (!table) return;
        const wanted = Array.from(filterPanel.querySelectorAll('select'))
            .map(function (s) { return { col: s.dataset.column, val: s.value }; })
            .filter(function (f) { return f.val !== ''; });
        table.querySelectorAll('tr').forEach(function (row) {
            const d = NN.rowData.get(row);
            if (!d) return;
            row.hidden = !wanted.every(function (f) {
                return d.values[d.names.indexOf(f.col)] === f.val;
            });
        });
    }

    // Abre o painel de filtros no 2º painel (se a Lista estiver em 1 painel, abre 2)
    function openFilters() {
        if (NN.panes.layout() === '1') NN.panes.applyPanels(2);
        NN.state.onDemand = true; // o "Fechar" do 2º painel volta para 1 painel
        docEmpty.hidden = true;
        docContent.hidden = true;
        NN.detail.setDocEmpty(false);
        filterPanel.hidden = false;
        doc2Title.textContent = 'Filtros';
        doc2Icon.textContent = 'filter_list';
    }
    filterBtn.addEventListener('click', openFilters);

    // Ao abrir uma tela: mostra o botão Filtros só se a tela tiver filtros
    function configureFilters(filters) {
        filterBtn.hidden = !filters;
        if (filters) buildFilterPanel(filters);
    }

    NN.filters = {
        configure: configureFilters,
        hide: hideFilters
    };
})();
