/* View Cards de teste: lista com busca e editor no 2º painel, para testar criar, editar e a proteção de saída.
   Os dados ficam em memória (somem ao recarregar a página).
   Registro: NN.views.crud. NN.crud.open(id) abre o editor (id = null abre um card novo). */
(function () {
    const NN = window.NN;
    const el = NN.el;

    const cardEditor = document.getElementById('m-card-editor');
    const cardFooter = document.getElementById('m-card-footer');
    const cardSave = document.getElementById('m-card-save');
    const docEmpty = document.getElementById('m-doc-empty');
    const docContent = document.getElementById('m-doc-content');
    const filterPanel = document.getElementById('m-filter-panel');
    const doc2Icon = document.querySelector('#m-pane-2 > header .m-header-icon');
    const doc2Title = document.querySelector('#m-pane-2 > header .m-title');

    // Campos do editor: rótulo e chave do registro
    const CARD_FIELDS = [['Título', 'title'], ['Responsável', 'owner'], ['Status', 'status'], ['Observações', 'notes']];

    // Lista de cards: cada linha guarda o id do registro em data-crud
    function buildCrud(cfg) {
        const frag = document.createDocumentFragment();
        const rows = NN.rows.groupedRows(cfg.records);
        rows.querySelectorAll('.m-row').forEach(function (row) {
            row.dataset.crud = String(NN.itemData.get(row).id);
        });
        frag.appendChild(rows);
        return frag;
    }

    // Redesenha a lista mantendo a busca e o card aberto destacado
    function renderCrudList() {
        const lista = document.querySelector('#m-pane-1 > main');
        lista.textContent = '';
        lista.appendChild(buildCrud(NN.state.crudCfg));
        NN.search.filterList();
        document.querySelectorAll('#m-pane-1 .m-row').forEach(function (r) {
            r.classList.toggle('is-selected', NN.state.currentCardId !== null && r.dataset.crud === String(NN.state.currentCardId));
        });
    }

    // Fecha o editor (sem card aberto)
    function hideEditor() {
        NN.state.currentCardId = null;
        cardEditor.hidden = true;
        cardFooter.hidden = true;
        cardEditor.textContent = '';
    }

    // id = null abre um card novo; senão abre o card salvo para edição
    function openEditor(id) {
        const record = id === null ? null : NN.state.crudCfg.records.find(function (r) { return r.id === id; });
        if (id !== null && !record) return;
        if (NN.panes.layout() === '1') NN.panes.applyPanels(2);
        NN.state.currentCardId = id;
        docEmpty.hidden = true;
        docContent.hidden = true;
        filterPanel.hidden = true;
        NN.detail.setDocEmpty(false);
        doc2Icon.textContent = 'edit_note';
        doc2Title.textContent = record ? record.title : 'Novo card';
        cardEditor.textContent = '';
        CARD_FIELDS.forEach(function (f) {
            const field = el('label', 'm-field');
            field.appendChild(el('span', '', f[0]));
            const input = el('input', '');
            input.dataset.key = f[1];
            const v = record ? String(record[f[1]] || '') : '';
            input.defaultValue = v; // valor salvo: alterar e sair dispara o aviso
            input.value = v;
            field.appendChild(input);
            cardEditor.appendChild(field);
        });
        cardEditor.hidden = false;
        cardFooter.hidden = false;
        renderCrudList();
    }

    // Salvar: cria o card (id novo) ou atualiza o aberto; depois redesenha a lista
    cardSave.addEventListener('click', function () {
        const values = {};
        cardEditor.querySelectorAll('input').forEach(function (i) {
            values[i.dataset.key] = i.value.trim();
            i.defaultValue = i.value; // salvo: não há mais alteração pendente
        });
        const data = {
            title: values.title || 'Sem título',
            owner: values.owner,
            status: values.status || 'Sem status',
            notes: values.notes
        };
        let rec;
        if (NN.state.currentCardId === null) {
            rec = Object.assign({ id: NN.state.crudNextId++, icon: 'description' }, data);
            NN.state.crudCfg.records.push(rec);
            NN.state.currentCardId = rec.id;
        } else {
            rec = NN.state.crudCfg.records.find(function (r) { return r.id === NN.state.currentCardId; });
            Object.assign(rec, data);
        }
        rec.group = rec.status;
        rec.desc = [rec.owner, rec.status].filter(Boolean).join(' · ');
        doc2Title.textContent = rec.title;
        renderCrudList();
    });

    // Ao abrir a tela, guarda a configuração (os cards e a lista usam NN.state.crudCfg)
    NN.views.crud = function (cfg) {
        NN.state.crudCfg = cfg;
        return buildCrud(cfg);
    };

    NN.crud = {
        open: openEditor,
        hideEditor: hideEditor
    };
})();
