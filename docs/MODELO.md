# Modelo: o sistema se baseia no que já existe

Esta é a regra que vale para qualquer mudança neste projeto. Ela mantém o sistema coerente e deixa cada mudança pequena.

## A regra

O que já existe no projeto é o modelo. Toda mudança parte dele.

Antes de criar algo novo (arquivo, função, classe CSS, botão, cor, tipo de tela, item de menu, painel), faça nesta ordem:

1. Procure algo parecido no projeto, com Grep, pelo nome da classe, da função ou da variável.
2. Se existe, reutilize ou copie o padrão existente e mude só o que precisa.
3. Se não existe, crie o mínimo necessário, seguindo a estrutura de [ESTRUTURA.md](ESTRUTURA.md), e diga na resposta que criou um padrão novo.
4. Não espalhe um padrão novo por vários arquivos sem combinar com o usuário.

## Onde já existe um padrão

| Quero... | Use o que já existe |
|---|---|
| Um botão | `.m-action` (`css/components/buttons.css`). Variantes que já existem: `.m-action-primary` só no rodapé de formulário (`css/components/forms.css`) e `.m-action-danger` só no modal (`css/components/modal.css`). |
| Uma cor | Variável de `css/base/tokens.css`, por exemplo `var(--bg-primary)` |
| Uma linha de lista | `.m-row`, com `role="button"` se for selecionável (`css/components/list.css`) |
| Um campo de cadastro | `.m-field` com `input` (`css/components/forms.css`) e a proteção de saída (`js/leave/leave-guard.js`) |
| Um estado vazio | `.m-empty` (`css/components/empty.css`) |
| Um ícone | `<span class="material-symbols-outlined">nome</span>` |
| Um tipo de tela novo | Copie uma view parecida de `js/views/` (ver ESTRUTURA) |
| Um item de menu | Uma entrada no array `items` de `js/data/menus.js` |
| Criar um elemento no JS | `NN.el(tag, classe, texto)` |
| Abrir uma tela no primeiro painel | `NN.screens.open(cfg)` |
| Mostrar detalhe no segundo painel | `NN.detail.selectItem` (linha) ou `NN.detail.openDetailFrom` (botão Ver detalhes) |
| Mostrar propriedades no terceiro painel | `NN.props.render` |
| Trocar o modo de painéis | `NN.panes.applyPanels(n)` |

## Como mudar algo que já existe

- Mude no lugar onde ele está. Não crie uma cópia ao lado com outro nome.
- Se duas partes fazem quase a mesma coisa, unifique a partir de uma delas, em vez de criar uma terceira.
- O modo de painel (`data-layout` e `data-third`) só muda dentro de `js/layout/panes.js`. Os outros arquivos chamam `NN.panes.applyPanels`.

## Antes de terminar

- [ ] Procurei um padrão existente e reutilizei.
- [ ] Não deixei código duplicado.
- [ ] Testei no navegador e o console não mostra erros novos.
- [ ] Se criei, movi ou renomeei arquivos, atualizei `index.html` e ESTRUTURA.md.
- [ ] Na resposta, disse o que reutilizei e o que foi criado de novo.
