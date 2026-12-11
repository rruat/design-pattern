/* Inicialização: roda por último (depois de todos os outros arquivos JS).
   Estado inicial: Início aberto, com 1 painel. */
(function () {
    const NN = window.NN;

    NN.shortcuts.render('default');

    const homeBtn = document.getElementById('m-home');
    NN.state.pinnedBtn = homeBtn;
    NN.nav.setActive(homeBtn);
    NN.panes.applyPanels(NN.data.HOME.panels);
    NN.screens.open(NN.data.HOME);
})();
