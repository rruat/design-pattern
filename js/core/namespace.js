/* Núcleo: cria o namespace global NN e o estado compartilhado entre os arquivos JS.
   Cada arquivo se pendura em NN (NN.panes, NN.nav, NN.views, NN.detail...).
   Este arquivo tem que ser carregado primeiro (ver a ordem em index.html). */
(function () {
    const NN = window.NN = window.NN || {};

    // Estado compartilhado. Quem altera e quem lê cada campo está comentado nos arquivos que usam.
    NN.state = {
        onDemand: false,       // o 2º painel só abre por "Ver detalhes" e fecha de volta para 1 painel
        currentLayout: '2',    // modo de painéis escolhido na nav (1, 2 ou 3)
        currentMenu: null,     // menu aberto no submenu ('operacoes', 'relatorios') ou null
        pinnedBtn: null,       // item da nav que continua marcado depois de escolher um subitem
        selectedSub: {},       // subitem marcado de cada menu
        crudCfg: null,         // configuração da tela "Cards de teste" aberta
        crudNextId: 100,       // próximo id de card criado
        currentCardId: null    // card aberto no editor (null = novo card ou nenhum aberto)
    };

    // Registro de cada item da lista (card, galeria ou kanban), ligado ao próprio elemento
    NN.itemData = new WeakMap();

    // Valores de cada linha da tabela (usados pelos filtros)
    NN.rowData = new WeakMap();

    // Tipos de tela: cada arquivo de js/views/ registra a sua função aqui (ex.: NN.views.table)
    NN.views = {};

    // Cria um elemento: el('div', 'classe', 'texto')
    NN.el = function (tag, cls, text) {
        const node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text !== undefined) node.textContent = text;
        return node;
    };
})();
