/* Submenu da nav (Operações e Relatórios): abre ao passar o mouse, fecha ao sair,
   monta os itens de cada menu e abre a tela escolhida. Os menus e seus itens estão em js/data/menus.js. */
(function () {
    const NN = window.NN;

    const subMenu = document.getElementById('m-submenu');
    const mainEl = document.getElementById('m-main');
    const subHeading = subMenu.querySelector('.m-sub-heading');
    const menuToggles = document.querySelectorAll('#m-nav [data-menu]');

    // Ícone de cada tipo de tela (mesmo estilo dos ícones da nav)
    const VIEW_ICON = {
        cards: 'view_agenda',
        table: 'table_chart',
        gallery: 'grid_view',
        calendar: 'calendar_month',
        kanban: 'view_kanban',
        explorer: 'folder_open',
        form: 'edit_note',
        text: 'article',
        tiles: 'dashboard'
    };

    let closeTimer = null;
    let hoverTimer = null;
    // Regra do triângulo (ver inSafeTriangle): caminho do mouse até o submenu que não troca o menu
    let safe = null; // { ax, ay, until }
    let pointer = { x: -1, y: -1 };

    // Só um item da nav fica marcado por vez
    function setNavActive(btn) {
        document.querySelectorAll('#m-nav button').forEach(function (b) {
            b.setAttribute('aria-pressed', String(b === btn));
        });
    }

    function closeSub() {
        mainEl.dataset.sub = 'closed';
        document.body.dataset.sub = 'closed';
    }

    // Item sem submenu ativo (Início ou modo de painel): nenhum subitem fica marcado
    function clearSubSelection() {
        subMenu.querySelectorAll('.m-sub-item.is-selected').forEach(function (i) {
            i.classList.remove('is-selected');
        });
        Object.keys(NN.state.selectedSub).forEach(function (k) {
            delete NN.state.selectedSub[k];
        });
    }

    // Monta os itens do menu (id = 'operacoes' ou 'relatorios') dentro do submenu
    function renderMenu(id) {
        const cfg = NN.data.MENUS[id];
        subHeading.textContent = cfg.title;
        subMenu.querySelectorAll('.m-sub-item, .m-sub-section').forEach(function (n) {
            n.remove();
        });
        let lastGroup = null;
        cfg.items.forEach(function (item, index) {
            if (item.group && item.group !== lastGroup) {
                const title = document.createElement('div');
                title.className = 'm-sub-section';
                title.textContent = item.group;
                subMenu.appendChild(title);
                lastGroup = item.group;
            }
            const row = document.createElement('button');
            row.type = 'button';
            row.className = 'm-sub-item';
            row.dataset.panels = String(item.panels);
            row.dataset.view = item.view;
            row.dataset.label = item.label;
            if (NN.state.selectedSub[id] === item.label) row.classList.add('is-selected');
            row.dataset.index = String(index);
            const pill = document.createElement('span');
            pill.className = 'm-nav-pill';
            const icon = document.createElement('span');
            icon.className = 'material-symbols-outlined';
            icon.textContent = VIEW_ICON[item.view] || 'view_agenda';
            pill.appendChild(icon);
            const label = document.createElement('span');
            label.className = 'm-nav-label';
            label.textContent = item.label;
            row.appendChild(pill);
            row.appendChild(label);
            subMenu.appendChild(row);
        });
        NN.state.currentMenu = id;
    }

    // Abre o submenu do botão (se já for o menu atual, só garante que está aberto)
    function openSub(btn) {
        clearTimeout(closeTimer);
        if (btn.dataset.menu !== NN.state.currentMenu) renderMenu(btn.dataset.menu);
        mainEl.dataset.sub = 'open';
        document.body.dataset.sub = 'open';
    }

    function sign(p1, p2, p3) {
        return (p1.x - p3.x) * (p2.y - p3.y) - (p2.x - p3.x) * (p1.y - p3.y);
    }

    // Regra do triângulo: ao sair de um menu em direção ao submenu, o caminho do mouse
    // (triângulo entre o ponto de saída e as bordas do submenu) não troca o submenu.
    function inSafeTriangle(p) {
        if (!safe || mainEl.dataset.sub !== 'open') return false;
        const r = subMenu.getBoundingClientRect();
        const a = { x: safe.ax, y: safe.ay };
        const b = { x: r.left, y: r.top };
        const c = { x: r.left, y: r.bottom };
        const d1 = sign(p, a, b);
        const d2 = sign(p, b, c);
        const d3 = sign(p, c, a);
        const hasNeg = d1 < 0 || d2 < 0 || d3 < 0;
        const hasPos = d1 > 0 || d2 > 0 || d3 > 0;
        return !(hasNeg && hasPos);
    }

    function scheduleClose() {
        clearTimeout(closeTimer);
        const delay = safe ? Math.max(150, safe.until - Date.now()) : 150;
        closeTimer = setTimeout(function () {
            safe = null;
            closeSub();
            setNavActive(NN.state.pinnedBtn || document.querySelector('#m-nav button[data-layout="' + NN.state.currentLayout + '"]'));
        }, delay);
    }

    // Cancela o fechamento pendente do submenu (usado pelo botão Início)
    function cancelClose() {
        clearTimeout(closeTimer);
        safe = null;
    }

    document.addEventListener('mousemove', function (e) {
        pointer = { x: e.clientX, y: e.clientY };
        if (safe && Date.now() > safe.until) safe = null;
        const over = e.target.closest ? e.target.closest('#m-nav [data-menu]') : null;
        if (!over || over.dataset.menu === NN.state.currentMenu || mainEl.dataset.sub !== 'open') return;
        // Sobre outro menu: só ignora enquanto o mouse estiver no caminho até o submenu
        if (safe && inSafeTriangle(pointer)) return;
        safe = null;
        openSub(over);
    });

    menuToggles.forEach(function (btn) {
        btn.addEventListener('mouseenter', function (e) {
            const p = { x: e.clientX, y: e.clientY };
            if (btn.dataset.menu !== NN.state.currentMenu && inSafeTriangle(p)) return;
            // Com um submenu já aberto, a troca é imediata
            if (mainEl.dataset.sub === 'open') {
                openSub(btn);
                return;
            }
            // Fechado: só abre se o mouse ficar sobre o item; passar rápido não abre
            clearTimeout(hoverTimer);
            hoverTimer = setTimeout(function () { openSub(btn); }, 250);
        });
        btn.addEventListener('mouseleave', function (e) {
            clearTimeout(hoverTimer);
            if (mainEl.dataset.sub === 'open') {
                safe = { ax: e.clientX, ay: e.clientY, until: Date.now() + 1000 };
            }
            scheduleClose();
        });
        btn.addEventListener('click', function () {
            openSub(btn);
        });
    });

    subMenu.addEventListener('mouseenter', function () {
        safe = null;
        clearTimeout(closeTimer);
    });
    subMenu.addEventListener('mouseleave', scheduleClose);

    // Recalcula as larguras só depois que a coluna do submenu termina de animar
    mainEl.addEventListener('transitionend', function (e) {
        if (e.target === mainEl && e.propertyName === 'grid-template-columns') NN.panes.reclamp();
    });

    // Clique em um subitem: marca o subitem, fixa o menu na nav, ajusta os painéis e abre a tela
    subMenu.addEventListener('click', function (e) {
        const item = e.target.closest('.m-sub-item');
        if (!item) return;
        subMenu.querySelectorAll('.m-sub-item').forEach(function (i) {
            i.classList.toggle('is-selected', i === item);
        });
        NN.state.selectedSub[NN.state.currentMenu] = item.dataset.label;
        NN.state.pinnedBtn = document.querySelector('#m-nav [data-menu="' + NN.state.currentMenu + '"]');
        setNavActive(NN.state.pinnedBtn);
        NN.panes.applyPanels(Number(item.dataset.panels));
        NN.screens.open(NN.data.MENUS[NN.state.currentMenu].items[Number(item.dataset.index)]);
    });

    NN.nav = {
        setActive: setNavActive,
        closeSub: closeSub,
        clearSubSelection: clearSubSelection,
        cancelClose: cancelClose
    };
})();
