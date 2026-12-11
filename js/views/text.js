/* View Documento de texto: título e seções (cada seção tem heading e text).
   Registro: NN.views.text. */
(function () {
    const NN = window.NN;
    const el = NN.el;

    function buildText(cfg) {
        const doc = el('article', 'm-doc');
        doc.appendChild(el('h3', 'm-doc-heading', cfg.title));
        cfg.body.forEach(function (sec) {
            doc.appendChild(el('h4', 'm-doc-sub', sec.heading));
            doc.appendChild(el('p', 'm-doc-text', sec.text));
        });
        return doc;
    }

    NN.views.text = buildText;
})();
