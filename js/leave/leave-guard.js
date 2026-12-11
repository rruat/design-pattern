/* Proteção de saída: um cadastro com alterações não salvas pede confirmação ("Sair sem salvar?")
   antes de trocar de tela. Os cliques que trocam de tela são interceptados na fase de captura.
   Para um novo ponto de troca de tela, inclua o seletor em CLICKS_THAT_LEAVE. */
(function () {
    const NN = window.NN;

    const leaveModal = document.getElementById('m-leave');
    const leaveStay = document.getElementById('m-leave-stay');
    const leaveGo = document.getElementById('m-leave-go');
    let pendingLeave = null;  // ação que o usuário escolheu e que será executada se ele sair
    let bypassLeave = false;  // true enquanto a ação já confirmada é reexecutada

    // Cliques que trocam de tela: Início, modos de painel, itens do submenu, fechar documento, cards de teste
    const CLICKS_THAT_LEAVE = '#m-home, #m-nav button[data-layout], .m-sub-item, #m-close-doc, .m-row[data-crud], .m-crud-new';

    // Há algum campo de cadastro com valor diferente do valor salvo?
    function formHasChanges() {
        return Array.from(document.querySelectorAll('#m-section .m-field input'))
            .some(function (i) { return i.value !== i.defaultValue; });
    }

    function closeLeave() {
        leaveModal.hidden = true;
        pendingLeave = null;
    }

    function askLeave(action) {
        pendingLeave = action;
        leaveModal.hidden = false;
        leaveStay.focus();
    }

    leaveStay.addEventListener('click', closeLeave); // continuar editando
    leaveGo.addEventListener('click', function () {  // sair sem salvar: executa o destino escolhido
        const action = pendingLeave;
        closeLeave();
        if (action) action();
    });
    leaveModal.addEventListener('click', function (e) {
        if (e.target === leaveModal) closeLeave();
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !leaveModal.hidden) closeLeave();
    });

    // Fase de captura: bloqueia a troca de tela enquanto houver alterações não salvas
    document.addEventListener('click', function (e) {
        if (bypassLeave) return;
        const target = e.target.closest(CLICKS_THAT_LEAVE);
        if (!target || !formHasChanges()) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        askLeave(function () {
            bypassLeave = true;
            target.click();
            bypassLeave = false;
        });
    }, true);
})();
