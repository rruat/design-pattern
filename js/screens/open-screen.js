/* Abre uma tela no primeiro painel (lista, tabela, formulário, kanban...).
   O tipo da tela é cfg.view; o conteúdo vem de NN.views[cfg.view] (ver js/views/).
   Para um tipo novo, veja docs/ESTRUTURA.md. Registro: NN.screens.open(cfg). */
(function () {
    const NN = window.NN;
    const el = NN.el;

    const pane1El = document.getElementById('m-pane-1');

    // Conjunto de atalhos do rodapé de cada tipo de tela (quando o item não define cfg.shortcut)
    const SHORTCUT_BY_VIEW = { calendar: 'calendar', gallery: 'gallery', form: 'form', kanban: 'kanban' };

    // Rodapé fixo no fim do primeiro painel: Salvar (formulário) ou Novo card (cards de teste)
    function buildFooter(view) {
        const footer = el('div', 'm-form-footer');
        if (view === 'form') {
            const save = el('button', 'm-action m-action-primary', 'Salvar');
            save.type = 'button';
            save.addEventListener('click', function () {
                // Salvo: o valor atual vira o valor de referência, sem aviso ao sair
                pane1El.querySelectorAll('.m-field input').forEach(function (i) { i.defaultValue = i.value; });
            });
            footer.appendChild(save);
        } else {
            // Cards de teste: o botão Novo card fica no rodapé da lista
            const newBtn = el('button', 'm-action m-action-primary m-crud-new', 'Novo card');
            newBtn.type = 'button';
            footer.appendChild(newBtn);
        }
        return footer;
    }

    function openScreen(cfg) {
        const lista = document.querySelector('#m-pane-1 > main');
        document.querySelector('#m-pane-1 .m-title').textContent = cfg.label;
        lista.textContent = '';
        pane1El.querySelectorAll(':scope > .m-form-footer').forEach(function (n) { n.remove(); });
        NN.state.onDemand = !!cfg.onDemand;
        const shortcutKey = SHORTCUT_BY_VIEW[cfg.view] || 'cards';
        NN.shortcuts.render(cfg.shortcut || shortcutKey);
        // Tipo de tela desconhecido cai na lista de cards
        const build = NN.views[cfg.view] || NN.views.cards;
        lista.appendChild(build(cfg));
        if (cfg.view === 'form' || cfg.view === 'crud') {
            pane1El.appendChild(buildFooter(cfg.view));
        }
        NN.detail.clearSelection();
        NN.filters.configure(cfg.filters);
    }

    NN.screens = {
        open: openScreen
    };
})();
