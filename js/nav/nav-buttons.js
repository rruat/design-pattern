/* Botões da nav que não são menus: recolher/expandir a barra, trocar o modo de painéis (1, 2 ou 3) e o Início. */
(function () {
    const NN = window.NN;

    // Hamburger: alterna a nav entre expandida (ícone + rótulo ao lado) e compacta (rótulo abaixo)
    const nav = document.getElementById('m-nav');
    const navToggle = document.getElementById('m-nav-toggle');
    const navToggleIcon = document.getElementById('m-nav-toggle-icon');
    navToggle.addEventListener('click', function () {
        const compact = nav.dataset.compact !== 'true';
        nav.dataset.compact = String(compact);
        document.body.dataset.nav = compact ? 'compact' : 'expanded';
        navToggle.setAttribute('aria-expanded', String(!compact));
        navToggle.title = compact ? 'Expandir barra' : 'Recolher barra';
        navToggleIcon.textContent = compact ? 'menu' : 'menu_open';
    });

    // Botões 1, 2 e 3 painéis: trocam o modo e fecham o submenu
    document.querySelectorAll('#m-nav button[data-layout]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            NN.panes.applyPanels(Number(btn.dataset.layout)); // volta às proporções padrão
            NN.state.currentLayout = btn.dataset.layout;
            NN.state.pinnedBtn = null;
            NN.nav.closeSub();
            NN.nav.clearSubSelection();
            NN.nav.setActive(btn);
        });
    });

    // Início: dashboard com 1 painel; nenhum subitem fica marcado
    const homeBtn = document.getElementById('m-home');
    homeBtn.addEventListener('click', function () {
        NN.nav.cancelClose();
        NN.nav.closeSub();
        NN.nav.clearSubSelection();
        NN.state.currentMenu = null;
        NN.state.pinnedBtn = homeBtn;
        NN.nav.setActive(homeBtn);
        NN.panes.applyPanels(NN.data.HOME.panels);
        NN.screens.open(NN.data.HOME);
    });
})();
