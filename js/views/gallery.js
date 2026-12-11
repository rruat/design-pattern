/* View Galeria: grade de itens com imagem. "Ver detalhes" abre o 2º painel (sob demanda).
   Registro: NN.views.gallery. */
(function () {
    const NN = window.NN;
    const el = NN.el;

    function buildGallery(cfg) {
        const frag = document.createDocumentFragment();
        const grid = el('div', 'm-gallery');
        cfg.records.forEach(function (r) {
            const item = el('article', 'm-gallery-item m-detail-item');
            NN.itemData.set(item, r);
            const media = el('div', 'm-gallery-media');
            media.appendChild(el('span', 'material-symbols-outlined m-gallery-icon', 'image'));
            item.appendChild(media);
            const body = el('div', 'm-gallery-body');
            body.appendChild(el('h3', 'm-gallery-title', r.title));
            body.appendChild(el('p', 'm-gallery-desc', r.desc));
            const btn = el('button', 'm-action m-open-detail', 'Ver detalhes');
            btn.type = 'button';
            body.appendChild(btn);
            item.appendChild(body);
            grid.appendChild(item);
        });
        frag.appendChild(grid);
        return frag;
    }

    NN.views.gallery = buildGallery;
})();
