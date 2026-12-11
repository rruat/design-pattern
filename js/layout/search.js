/* Busca da Lista (primeiro painel): abre/fecha a barra e filtra as linhas pelo texto.
   A barra fica inline quando o painel é largo, senão a lupa expande o header. */
(function () {
    const NN = window.NN;

    const pane1El = document.getElementById('m-pane-1');
    const searchToggle = document.getElementById('m-search-toggle');
    const searchInput = document.getElementById('m-search-input');
    const searchIcon = document.getElementById('m-search-icon');

    // Esconde as linhas que não batem com o texto; grupos sem nenhum item visível também somem
    function filterList() {
        const q = searchInput.value.trim().toLowerCase();
        document.querySelectorAll('#m-pane-1 .m-row').forEach(function (card) {
            const text = card.textContent.toLowerCase();
            card.hidden = q !== '' && !text.includes(q);
        });
        // Esconde o grupo inteiro quando nenhum item dele sobrou na busca
        document.querySelectorAll('#m-pane-1 .m-group').forEach(function (g) {
            g.hidden = q !== '' && !g.querySelector('.m-row:not([hidden])');
        });
    }

    searchToggle.addEventListener('click', function () {
        const open = pane1El.dataset.search !== 'open';
        pane1El.dataset.search = open ? 'open' : 'closed';
        searchToggle.setAttribute('aria-expanded', String(open));
        searchIcon.textContent = open ? 'close' : 'search';
        if (open) {
            searchInput.focus();
        } else {
            searchInput.value = '';
            filterList();
        }
    });

    searchInput.addEventListener('input', filterList);

    // Busca inline quando o painel 1 é largo o bastante; senão a lupa expande o header (padrão)
    const SEARCH_INLINE_MIN = 340;
    function fitSearch() {
        const inline = pane1El.clientWidth >= SEARCH_INLINE_MIN;
        if (inline && pane1El.dataset.search === 'open') {
            pane1El.dataset.search = 'closed';
            searchToggle.setAttribute('aria-expanded', 'false');
            searchIcon.textContent = 'search';
        }
        pane1El.dataset.inline = String(inline);
    }
    new ResizeObserver(fitSearch).observe(pane1El);
    fitSearch();

    NN.search = {
        filterList: filterList
    };
})();
