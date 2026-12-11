/* Início: indicadores do dia (conteúdo fictício). Não tem lista e nada aqui abre o 2º painel.
   Dashboard (view 'dashboard'): ver js/views/dashboard.js. */
(function () {
    const NN = window.NN;
    NN.data = NN.data || {};

    NN.data.HOME = {
        label: 'Início',
        view: 'dashboard',
        panels: 1,
        shortcut: 'default',
        kpis: [
            { label: 'Chamados abertos', value: '37', delta: '+6 desde segunda' },
            { label: 'Dentro do SLA', value: '91%', delta: '1 pt acima da meta' },
            { label: 'Visitas hoje', value: '5', delta: '2 concluídas' },
            { label: 'Entregas na semana', value: '12', delta: '1 atrasada' }
        ],
        week: [
            { day: 'Seg', value: 9 }, { day: 'Ter', value: 7 }, { day: 'Qua', value: 11 },
            { day: 'Qui', value: 6 }, { day: 'Sex', value: 4 }
        ],
        status: [
            { label: 'Novos', value: 9 }, { label: 'Em andamento', value: 19 }, { label: 'Aguardando cliente', value: 9 }
        ],
        sla: [
            { label: 'Equipe 1', value: 94 }, { label: 'Equipe 2', value: 88 }, { label: 'Equipe 3', value: 91 }
        ],
        agenda: [
            { time: '09:00', text: 'Reunião de equipe' },
            { time: '14:00', text: 'Visita técnica · Mercado Norte' },
            { time: '16:30', text: 'Retorno ao cliente · CH-1042' }
        ]
    };
})();
