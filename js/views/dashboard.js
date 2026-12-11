/* View Dashboard (Início): KPIs, barras de chamados na semana, distribuições e agenda do dia.
   Só leitura: nada aqui abre o 2º painel. Os dados vêm de NN.data.HOME (js/data/home.js).
   Registro: NN.views.dashboard. */
(function () {
    const NN = window.NN;
    const el = NN.el;

    function buildDashboard(cfg) {
        const root = el('div', 'm-dash');

        const kpis = el('div', 'm-kpis m-dash-kpis');
        cfg.kpis.forEach(function (k) {
            const tile = el('div', 'm-kpi');
            tile.appendChild(el('h3', 'm-kpi-label', k.label));
            tile.appendChild(el('p', 'm-kpi-value', k.value));
            tile.appendChild(el('p', 'm-kpi-delta', k.delta));
            kpis.appendChild(tile);
        });
        root.appendChild(kpis);

        const grid = el('div', 'm-dash-grid');

        // Barras verticais: chamados abertos por dia
        const week = el('section', 'm-dash-card m-dash-wide');
        week.appendChild(el('h4', 'm-dash-title', 'Chamados abertos na semana'));
        const bars = el('div', 'm-dash-bars');
        const maxDay = Math.max.apply(null, cfg.week.map(function (d) { return d.value; }));
        cfg.week.forEach(function (d) {
            const bar = el('div', 'm-dash-bar');
            bar.appendChild(el('span', 'm-dash-bar-value', String(d.value)));
            const fill = el('div', 'm-dash-bar-fill');
            fill.style.height = Math.round(d.value / maxDay * 100) + 'px';
            bar.appendChild(fill);
            bar.appendChild(el('span', 'm-dash-bar-label', d.day));
            bars.appendChild(bar);
        });
        week.appendChild(bars);
        grid.appendChild(week);

        // Barras horizontais: distribuição de status e SLA por equipe
        function hbarCard(title, rows, max, suffix) {
            const card = el('section', 'm-dash-card');
            card.appendChild(el('h4', 'm-dash-title', title));
            rows.forEach(function (r) {
                const row = el('div', 'm-dash-hbar');
                row.appendChild(el('span', 'm-dash-hbar-label', r.label));
                const track = el('div', 'm-dash-hbar-track');
                const fill = el('div', 'm-dash-hbar-fill');
                fill.style.width = Math.round(r.value / max * 100) + '%';
                track.appendChild(fill);
                row.appendChild(track);
                row.appendChild(el('span', 'm-dash-hbar-value', r.value + suffix));
                card.appendChild(row);
            });
            return card;
        }
        const maxStatus = Math.max.apply(null, cfg.status.map(function (s) { return s.value; }));
        grid.appendChild(hbarCard('Abertos por status', cfg.status, maxStatus, ''));
        grid.appendChild(hbarCard('SLA por equipe', cfg.sla, 100, '%'));

        // Agenda do dia (somente leitura)
        const agenda = el('section', 'm-dash-card');
        agenda.appendChild(el('h4', 'm-dash-title', 'Agenda de hoje'));
        cfg.agenda.forEach(function (a) {
            const item = el('div', 'm-dash-agenda-item');
            item.appendChild(el('span', 'm-dash-agenda-time', a.time));
            item.appendChild(el('span', 'm-dash-agenda-text', a.text));
            agenda.appendChild(item);
        });
        grid.appendChild(agenda);

        root.appendChild(grid);
        root.appendChild(el('p', 'm-dash-note', 'Dados de exemplo · atualizado às 09:30'));
        return root;
    }

    NN.views.dashboard = buildDashboard;
})();
