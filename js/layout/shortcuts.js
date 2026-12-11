/* Atalhos do rodapé: a lista muda conforme a tela aberta.
   Para uma tela nova, adicione um conjunto aqui ou use cfg.shortcut no item do menu. */
(function () {
    const NN = window.NN;
    const el = NN.el;

    const SHORTCUTS = {
        default: [
            { key: 'Ctrl+N', label: 'Novo' },
            { key: 'Ctrl+F', label: 'Filtrar' },
            { key: 'Ctrl+E', label: 'Exportar' }
        ],
        cards: [
            { key: 'Ctrl+N', label: 'Novo card' },
            { key: 'Ctrl+O', label: 'Ordenar' },
            { key: 'Ctrl+A', label: 'Selecionar tudo' }
        ],
        form: [
            { key: 'Ctrl+S', label: 'Salvar' },
            { key: 'Ctrl+Z', label: 'Desfazer' }
        ],
        kanban: [
            { key: 'Ctrl+N', label: 'Nova tarefa' },
            { key: 'Ctrl+M', label: 'Mover' }
        ],
        gallery: [
            { key: 'Ctrl+N', label: 'Novo item' },
            { key: 'Ctrl+G', label: 'Grade' }
        ],
        calendar: [
            { key: 'Ctrl+T', label: 'Hoje' },
            { key: 'Ctrl+←', label: 'Mês anterior' },
            { key: 'Ctrl+→', label: 'Próximo mês' },
            { key: 'Ctrl+E', label: 'Novo evento' }
        ]
    };

    // Monta os atalhos do rodapé para um conjunto (chave de SHORTCUTS)
    function renderShortcuts(view) {
        const box = document.getElementById('m-shortcuts');
        box.textContent = '';
        SHORTCUTS[view].forEach(function (s) {
            const item = el('span', 'm-shortcut');
            s.key.split('+').forEach(function (k) {
                item.appendChild(el('kbd', '', k));
            });
            item.appendChild(el('span', '', s.label));
            box.appendChild(item);
        });
    }

    NN.shortcuts = {
        render: renderShortcuts
    };
})();
