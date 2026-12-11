# Estrutura do projeto

Este documento explica como o protótipo está separado em arquivos, para que serve cada um e como mudar com segurança. Leia antes de editar.

## Por que está separado assim

Antes, um único `index.html` tinha cerca de 1.300 linhas de CSS e JS misturadas ao HTML. Agora:

- `index.html` tem a estrutura da página e a lista dos arquivos a carregar, na ordem certa.
- Cada arquivo CSS cuida de um assunto: uma parte do layout, um componente ou uma view.
- Cada arquivo JS cuida de um assunto e se pendura no objeto global `NN`.

Um arquivo pequeno, com um assunto só, é mais fácil de achar e de mudar, tanto para uma pessoa quanto para uma IA.

## Como o projeto roda

- Não há build, instalação nem servidor obrigatório. Abra `index.html` no navegador.
- Os arquivos são scripts clássicos. Não há `import` nem `export`.
- Todos os JS compartilham `window.NN`. `js/core/namespace.js` cria esse objeto e precisa carregar primeiro.
- Ícones e fontes vêm do Google Fonts, então precisam de internet.

## Como testar

- Abra `index.html` no navegador (duplo clique) ou sirva a pasta por HTTP, por exemplo com `python -m http.server 8000` dentro da pasta do projeto.
- A prévia embutida no app não executa scripts. Nela, o erro `NN is not defined` não é defeito do código: teste no navegador ou por HTTP.
- Depois de mudar algo, confira que o console não mostra erros novos e que a tela alterada está certa.

## Mapa de arquivos

### CSS (`css/`)

**Base**

| Arquivo | Responsabilidade |
|---|---|
| `css/base/tokens.css` | Variáveis de cor e linha (`:root`). Para trocar uma cor do sistema inteiro, altere aqui. |
| `css/base/base.css` | Página, superfícies, ícones, reset e grade geral. |

**Layout**

| Arquivo | Responsabilidade |
|---|---|
| `css/layout/header.css` | Cabeçalho: ícone, título, busca geral e perfil. |
| `css/layout/footer.css` | Rodapé: versão e atalhos do teclado. |
| `css/layout/panes.css` | Área principal e painéis: grade, divisores e modos 1, 2 e 3. |

**Navegação**

| Arquivo | Responsabilidade |
|---|---|
| `css/nav/nav.css` | Barra de navegação: itens em pílula, modo expandido e compacto. |
| `css/nav/submenu.css` | Submenu (Operações e Relatórios), com animação de abrir e fechar. |

**Componentes**

| Arquivo | Responsabilidade |
|---|---|
| `css/components/buttons.css` | Botão padrão `.m-action`, com hover, botão de uso e botão de fechar nos cabeçalhos. As variantes ficam nos componentes que as usam (ver Convenções). |
| `css/components/list.css` | Lista do primeiro painel: contêiner, cards, linhas e grupos. |
| `css/components/list-children.css` | Os itens da lista não encolhem. **A posição deste arquivo importa** (ver "Cascata de CSS"). |
| `css/components/search-filter.css` | Busca da lista e painel de filtros (segundo painel). |
| `css/components/forms.css` | Campos `.m-field` e rodapé fixo com Salvar ou Novo card. |
| `css/components/modal.css` | Modal "Sair sem salvar?". |
| `css/components/empty.css` | Estado vazio: ícone, título e texto. |
| `css/components/props.css` | Terceiro painel (Propriedades): campos e linha do tempo. |

**Views** (um arquivo por tipo de tela)

| Arquivo | Responsabilidade |
|---|---|
| `css/views/kanban.css` | View Kanban. |
| `css/views/tiles.css` | View Indicadores (KPIs em blocos). Também usada pelo Início. |
| `css/views/dashboard.css` | View Dashboard (Início). |
| `css/views/text.css` | View Documento de texto. |
| `css/views/gallery.css` | View Galeria. |
| `css/views/table.css` | View Tabela. |
| `css/views/calendar.css` | View Calendário do mês. |
| `css/views/explorer.css` | View Explorador (caminho da pasta atual). |

### JS (`js/`)

**Núcleo e dados**

| Arquivo | Responsabilidade |
|---|---|
| `js/core/namespace.js` | Cria `window.NN`, o estado compartilhado (`NN.state`), `NN.views`, `NN.el` e os WeakMaps de dados. Carrega primeiro. |
| `js/data/menus.js` | Menus da nav e itens de cada submenu (conteúdo fictício). |
| `js/data/home.js` | Dados do Início (`NN.data.HOME`). |

**Layout**

| Arquivo | Responsabilidade |
|---|---|
| `js/layout/panes.js` | Modos 1, 2 e 3, larguras (mínimo de 120 px por painel), arraste dos divisores e abertura do 3º painel (`NN.panes`). |
| `js/layout/search.js` | Busca da lista (`NN.search`). |
| `js/layout/shortcuts.js` | Atalhos do rodapé por tipo de tela (`NN.shortcuts`). |

**Lista, detalhe e filtros**

| Arquivo | Responsabilidade |
|---|---|
| `js/detail/list-events.js` | Cliques e teclado da lista, por delegação. |
| `js/detail/detail.js` | Segundo painel: seleção e detalhe (`NN.detail`). |
| `js/detail/props.js` | Terceiro painel: campos e histórico (`NN.props`). |
| `js/filters/filters.js` | Painel de filtros do segundo painel (`NN.filters`). |

**Views** (cada uma registra `NN.views.<tipo>`)

| Arquivo | Responsabilidade |
|---|---|
| `js/views/cards.js` | View `cards`: lista agrupada, tipo padrão. Exporta `NN.rows.groupedRows`. |
| `js/views/table.js` | View `table`. |
| `js/views/form.js` | View `form`. |
| `js/views/text.js` | View `text`. |
| `js/views/tiles.js` | View `tiles`. |
| `js/views/dashboard.js` | View `dashboard` (Início). |
| `js/views/kanban.js` | View `kanban`. |
| `js/views/gallery.js` | View `gallery`. |
| `js/views/calendar.js` | View `calendar`. |
| `js/views/explorer.js` | View `explorer`. |
| `js/views/crud.js` | View `crud` (Cards de teste) e o editor (`NN.crud`). |

**Telas e navegação**

| Arquivo | Responsabilidade |
|---|---|
| `js/screens/open-screen.js` | Abre uma tela no primeiro painel (`NN.screens.open`) e monta o rodapé. |
| `js/nav/submenu.js` | Submenu: abre e fecha, monta os itens, ícones por tipo de tela (`NN.nav`). |
| `js/nav/nav-buttons.js` | Recolher a nav, trocar o modo de painéis (1, 2, 3) e o botão Início. |
| `js/leave/leave-guard.js` | Pede confirmação antes de sair de um cadastro com alterações não salvas. |

**Inicialização**

| Arquivo | Responsabilidade |
|---|---|
| `js/main.js` | Estado inicial: Início aberto, com 1 painel. **Carrega por último.** |

## Ordem de carregamento

A ordem é a de `index.html`, de cima para baixo. Ela não é arbitrária.

### CSS

1. Base: `tokens.css`, `base.css`.
2. Layout: `header.css`, `footer.css`, `panes.css`.
3. Navegação: `nav.css`, `submenu.css`.
4. Componentes: `buttons`, `list`, `search-filter`, `forms`, `modal`, `empty`, `props`.
5. Views: `kanban`, `tiles`, `dashboard`, `text`, `gallery`, `table`.
6. `list-children.css`, de propósito depois das views (ver "Cascata de CSS").
7. Views: `calendar.css`, `explorer.css`.

### JS

1. Núcleo: `namespace.js` (cria `NN`).
2. Dados: `menus.js`, `home.js`.
3. Layout: `panes.js`, `search.js`, `shortcuts.js`.
4. Detalhe: `props.js`, `detail.js`, `list-events.js`.
5. Views: `cards.js`, `explorer.js`, `table.js`, `form.js`, `text.js`, `tiles.js`, `dashboard.js`, `kanban.js`, `gallery.js`, `calendar.js`, `crud.js`.
6. Filtros, telas e navegação: `filters.js`, `open-screen.js`, `submenu.js`, `nav-buttons.js`, `leave-guard.js`.
7. `main.js`, que inicia o app.

**Regra:** cada arquivo roda assim que carrega. Se ele usa algo de outro arquivo logo ao carregar, esse outro arquivo precisa vir antes. Registrar uma view (`NN.views.x = ...`) também acontece ao carregar; por isso todas as views vêm antes de `main.js`.

## Namespace `NN`

| Item | Para que serve |
|---|---|
| `NN.state` | Estado compartilhado: `onDemand`, `currentLayout`, `currentMenu`, `pinnedBtn`, `selectedSub`, `crudCfg`, `crudNextId`, `currentCardId`. Cada campo está comentado em `namespace.js`. |
| `NN.itemData` | WeakMap com os dados de cada item da lista. |
| `NN.rowData` | WeakMap com os valores de cada linha de tabela (usados pelos filtros). |
| `NN.views` | Tipos de tela. Cada uma é uma função `build(cfg)` que devolve um elemento. |
| `NN.el(tag, classe, texto)` | Cria um elemento. |
| `NN.data.MENUS`, `NN.data.HOME` | Conteúdo fictício dos menus e do Início. |
| `NN.panes` | `layout()`, `reclamp()`, `applyPanels(n)`. Larguras em `--pane-1-w` e `--pane-3-w`. |
| `NN.screens` | `open(cfg)`: abre uma tela no primeiro painel. |
| `NN.detail` | `selectItem(card)`, `openDetailFrom(item)`, `showDetail`, `clearSelection`, `setDocEmpty`. |
| `NN.props` | `render`, `renderEmpty`: terceiro painel. |
| `NN.filters` | `configure(filters)`, `hide()`. |
| `NN.search` | `filterList`. |
| `NN.shortcuts` | `render(chave)`: atalhos do rodapé. |
| `NN.nav` | `setActive(btn)`, `closeSub()`, `clearSubSelection()`, `cancelClose()`. |
| `NN.rows` | `groupedRows`: linhas agrupadas, usadas por outras views. |
| `NN.crud` | `open(id)` (`null` abre um card novo), `hideEditor()`. |

## Como adicionar uma tela (view)

1. Copie uma view parecida como ponto de partida: `js/views/text.js` para texto simples, `js/views/table.js` para tabela, `js/views/cards.js` para lista. Não comece do zero.
2. Crie `js/views/<nome>.js` no padrão do projeto:

   ```js
   /* View <Nome>: o que ela mostra. Registro: NN.views.<nome>. */
   (function () {
       const NN = window.NN;
       const el = NN.el;

       function build<Nome>(cfg) {
           // cfg vem do item de js/data/menus.js
           return el('div', 'm-<nome>');
       }

       NN.views.<nome> = build<Nome>;
   })();
   ```

3. Se a view tiver estilo próprio, crie `css/views/<nome>.css` e adicione o `<link>` no bloco de views de `index.html`.
4. Adicione `<script src="js/views/<nome>.js">` no bloco de views de `index.html`, antes de `js/screens/open-screen.js`.
5. Adicione o item em `js/data/menus.js`, no menu certo, com `group`, `label`, `panels` (1, 2 ou 3), `view: '<nome>'` e o conteúdo que a view lê de `cfg`.
6. Ícone no submenu: adicione `<nome>: '<ícone do Material Symbols>'` em `VIEW_ICON`, em `js/nav/submenu.js`. Sem entrada, o ícone é `view_agenda`.
7. Atalhos do rodapé: a tela usa o conjunto `cards` por padrão. Para outro conjunto, defina `shortcut: '<chave>'` no item, ou mapeie o tipo em `SHORTCUT_BY_VIEW`, em `js/screens/open-screen.js`.
8. Se a tela tiver um clique que troca de tela e deve pedir confirmação com alterações pendentes, inclua o seletor em `CLICKS_THAT_LEAVE`, em `js/leave/leave-guard.js`.

## Como adicionar um item de menu

1. Em `js/data/menus.js`, adicione um objeto ao array `items` do menu (`operacoes` ou `relatorios`): `{ group, label, panels, view, ... }`.
2. Se o tipo de tela já existe, basta isso. Se não existe, siga "Como adicionar uma tela".
3. Para um menu novo, além da entrada em `NN.data.MENUS`, crie um botão com `data-menu="<chave>"` dentro de `#m-nav` em `index.html`. Os dois menus atuais são o modelo.

## Seleção, detalhe, cadastro e filtros

- **Linha selecionável:** elemento `.m-row` com `role="button"`. Clique, Enter ou Espaço chama `NN.detail.selectItem`, que mostra o detalhe no segundo painel (`js/detail/list-events.js`).
- **Botão Ver detalhes:** `.m-open-detail` dentro de um elemento `.m-detail-item`. Chama `NN.detail.openDetailFrom`.
- **Cards de teste:** linha com `data-crud="<id>"` abre o editor; `.m-crud-new` cria um card novo.
- **Cadastro com campos:** os campos ficam em `.m-field` com `input`. A proteção de saída compara o valor atual com `defaultValue`. O botão Salvar do rodapé grava o valor atual em `defaultValue`. Um formulário novo precisa seguir isso para a proteção funcionar.
- **Filtros:** a tela declara `filters` no item (`label`, `column`, `options`). Os valores de cada linha ficam em `NN.rowData`, como em `js/views/table.js`.

## Cascata de CSS: por que a ordem importa

Quando duas regras têm o mesmo peso, vale a que vem por último no `index.html`. Exemplo real:

- `.m-list > * { flex-shrink: 0; }` mantém os itens da lista sem encolher. Está em `css/components/list-children.css`.
- `.m-empty`, em `css/components/empty.css`, define `flex: 1` e tem o mesmo peso. Por isso `list-children.css` vem depois de `empty.css`.
- Se essa regra voltar para `list.css`, o estado vazio (`#m-doc-empty` e o `.m-empty` do Propriedades) passa a encolher. Foi exatamente o defeito encontrado nos testes da refatoração.

Antes de mover um CSS, abra no navegador as telas que ele afeta.

## Convenções de nomes e estado

- **Nomes:** classes e ids começam com `m-` e usam hífen (`m-pane-1`, `m-section`, `m-open-detail`). Não é BEM.
- **Modificadores:** uma classe extra no mesmo elemento (`m-action m-action-primary`). Cada variante fica no componente que a usa: `.m-form-footer .m-action-primary` em `forms.css` e `.m-modal .m-action-danger` em `modal.css`.
- **Seleção visual:** classe `is-selected` (subitens do submenu, linhas e itens da lista, eventos do calendário, cards de teste).
- **Botões de estado:** `aria-pressed` (botões da nav e marcação de cada linha da tabela) e `aria-expanded` (busca e recolher a nav).
- **Estado de layout:** atributos `data-*` no contêiner:
  - `#m-section`: `data-layout` (1, 2 ou 3) e `data-third` (open ou closed). Só `js/layout/panes.js` altera.
  - `#m-main` e `body`: `data-sub` (open ou closed), em `js/nav/submenu.js`.
  - `#m-nav`: `data-compact`, em `js/nav/nav-buttons.js`.
  - `#m-pane-1`: `data-search` e `data-inline`, em `js/layout/search.js`.
- **Cores:** use as variáveis de `css/base/tokens.css` (`var(--bg-primary)`, `var(--line-color)`...). Não crie cor solta.

## Pendências conhecidas (não corrigidas)

- **Cores fixas:** cerca de 60 linhas de CSS fora de `tokens.css` usam cor em hexadecimal, como as cores de texto `#1f1f1f` e `#5f6368`. Ao mexer em uma delas, use ou crie uma variável em `tokens.css`.
- **Idioma:** `<html lang="en">` foi mantido como estava no original, embora a página seja em português.
- **Largura ao abrir Propriedades:** o 1º painel abre com larguras que variam entre 649 e 749 px em testes repetidos. O original apresenta a mesma variação. Ainda não foi investigado; não "corrija" sem medir antes.
- **Dados:** são fictícios, e os "Cards de teste" existem só na memória (somem ao recarregar a página).
