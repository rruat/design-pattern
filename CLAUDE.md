# Instruções para a IA neste projeto

Este projeto é um protótipo estático: HTML, CSS e JavaScript puros, sem build, sem npm e sem frameworks. `index.html` é a página. O resto está separado em `css/` e `js/`.

## Antes de editar qualquer arquivo

Leia estes dois documentos antes de mexer em qualquer coisa:

1. [docs/ESTRUTURA.md](docs/ESTRUTURA.md): como o código está separado, o que cada arquivo faz, a ordem de carregamento e como adicionar telas e itens de menu.
2. [docs/MODELO.md](docs/MODELO.md): o sistema deve sempre se basear no que já existe. Antes de criar algo novo, procure o padrão existente e reutilize.

## Regras

- Não use `import`/`export`, bundlers, npm nem frameworks. Os arquivos são scripts clássicos carregados por `<script src>` e `<link>` em `index.html`.
- A ordem dos `<link>` e dos `<script>` em `index.html` importa. Não reordene sem ler "Ordem de carregamento" e "Cascata de CSS" em docs/ESTRUTURA.md.
- Cada arquivo JS fica dentro de uma IIFE e se pendura no objeto global `NN` (`window.NN`).
- Classes e ids começam com `m-` e usam hífen. Esse é o padrão do projeto, não a metodologia BEM.
- Textos da interface e comentários em português.
- Se criar, mover ou renomear um arquivo, ou mudar a ordem de carregamento, atualize `index.html` e docs/ESTRUTURA.md no mesmo passo.
- Testes, capturas e rascunhos ficam fora desta pasta.
- Não faça commit nem push sem pedido explícito do usuário.

## Antes de encerrar uma tarefa

- [ ] Procurei um padrão existente e reutilizei (docs/MODELO.md).
- [ ] Testei a tela alterada no navegador e o console não mostra erros novos.
- [ ] Atualizei docs/ESTRUTURA.md se a estrutura mudou.
- [ ] Na resposta, disse o que reutilizei e o que foi criado de novo.
