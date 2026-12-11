/* View Calendário do mês (sub tela da Agenda). Cada evento abre os detalhes no 2º painel.
   Registro: NN.views.calendar (usa cfg.month = [ano, mês 1-12], cfg.events = [títulos], cfg.place). */
(function () {
    const NN = window.NN;
    const el = NN.el;

    const MONTHS = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
        'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

    function buildCalendar(year, monthIndex, titles, place) {
        const wrap = el('div', 'm-cal');
        wrap.appendChild(el('h3', 'm-cal-title', MONTHS[monthIndex] + ' ' + year));
        const grid = el('div', 'm-cal-grid');
        ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].forEach(function (d) {
            grid.appendChild(el('div', 'm-cal-wd', d));
        });
        const offset = new Date(year, monthIndex, 1).getDay();
        const days = new Date(year, monthIndex + 1, 0).getDate();
        const prevDays = new Date(year, monthIndex, 0).getDate();
        // Dias do mês anterior (apagados) preenchem o início da grade
        for (let i = offset - 1; i >= 0; i--) {
            const out = el('div', 'm-cal-day m-cal-out');
            out.appendChild(el('span', 'm-cal-num', String(prevDays - i)));
            grid.appendChild(out);
        }
        for (let d = 1; d <= days; d++) {
            const cell = el('div', 'm-cal-day');
            cell.appendChild(el('span', 'm-cal-num', String(d)));
            const events = [];
            if (d % 4 === 1) events.push({ title: titles[0], time: '09:00' });
            if (d % 6 === 0) events.push({ title: titles[1], time: '14:00' });
            events.forEach(function (ev) {
                const chip = el('button', 'm-cal-event', ev.title);
                chip.type = 'button';
                chip.addEventListener('click', function () {
                    wrap.querySelectorAll('.m-cal-event').forEach(function (c) {
                        c.classList.toggle('is-selected', c === chip);
                    });
                    const date = d + ' de ' + MONTHS[monthIndex] + ' de ' + year;
                    NN.detail.showDetail(ev.title, date + ', às ' + ev.time + '. Detalhes do evento.', [['Data', date], ['Horário', ev.time], ['Local', place || 'A definir'], ['Responsável', 'Equipe 2']]);
                });
                cell.appendChild(chip);
            });
            grid.appendChild(cell);
        }
        // Dias do mês seguinte completam as 6 semanas (42 células), ocupando toda a seção
        let next = 1;
        while (grid.children.length < 49) {
            const out = el('div', 'm-cal-day m-cal-out');
            out.appendChild(el('span', 'm-cal-num', String(next++)));
            grid.appendChild(out);
        }
        wrap.appendChild(grid);
        return wrap;
    }

    NN.views.calendar = function (cfg) {
        return buildCalendar(cfg.month[0], cfg.month[1] - 1, cfg.events, cfg.place);
    };
})();
