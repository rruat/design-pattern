/* View Formulário: campos preenchidos com dados de exemplo.
   O rodapé com o botão Salvar é montado em js/screens/open-screen.js.
   Registro: NN.views.form. */
(function () {
    const NN = window.NN;
    const el = NN.el;

    function buildForm(cfg) {
        const frag = document.createDocumentFragment();
        cfg.fields.forEach(function (f) {
            const field = el('label', 'm-field');
            field.appendChild(el('span', '', f[0]));
            const input = el('input', '');
            input.defaultValue = f[1]; // valor salvo: se o campo sair daqui, há alterações não salvas
            input.value = f[1];
            field.appendChild(input);
            frag.appendChild(field);
        });
        return frag;
    }

    NN.views.form = buildForm;
})();
