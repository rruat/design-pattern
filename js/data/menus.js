/* Menus da nav e os itens de cada submenu (conteúdo fictício).
   Cada item traz:
   - group: título do grupo dentro do submenu
   - label: nome do item (também vira o título do primeiro painel)
   - panels: quantos painéis abrem ao escolher o item (1, 2 ou 3)
   - view: tipo de tela (uma chave de NN.views, ver js/views/)
   - onDemand: o 2º painel só abre pelo botão "Ver detalhes" e fecha de volta para 1 painel
   - demais campos: conteúdo da tela (records, rows, columns, fields, events, body...) */
(function () {
    const NN = window.NN;
    NN.data = NN.data || {};

    NN.data.MENUS = {
        operacoes: {
            title: 'Operações',
            items: [
                // Lista em grupos: clique abre o detalhe no 2º painel; "Abrir propriedades" abre o 3º
                { group: 'Atendimento', label: 'Chamados', panels: 2, view: 'cards', records: [
                    { group: 'Em aberto', icon: 'support_agent', title: 'CH-1042 · Falha no acesso', desc: 'Padaria Sol · prioridade alta',
                        props: [['Status', 'Em andamento'], ['Prioridade', 'Alta'], ['Responsável', 'Ana Lima'], ['Cliente', 'Padaria Sol'], ['Prazo (SLA)', '4 h restantes']],
                        history: [['Hoje, 09:12', 'Chamado atribuído a Ana Lima'], ['Ontem, 17:40', 'Cliente confirmou o acesso remoto'], ['27/11, 10:05', 'Chamado aberto pelo portal']] },
                    { group: 'Em aberto', icon: 'support_agent', title: 'CH-1047 · Troca de equipamento', desc: 'Mercado Norte · agendado',
                        props: [['Status', 'Agendado'], ['Prioridade', 'Média'], ['Responsável', 'Bruno Alves'], ['Cliente', 'Mercado Norte'], ['Visita', 'Sexta, 11/12, 10:00']],
                        history: [['Ontem, 15:20', 'Equipamento reservado no estoque'], ['Ontem, 09:00', 'Troca solicitada pelo cliente']] },
                    { group: 'Resolvidos', icon: 'task_alt', title: 'CH-1031 · Atualização de firmware', desc: 'Concluído em 03/12 · Ana Lima',
                        props: [['Status', 'Concluído'], ['Prioridade', 'Baixa'], ['Responsável', 'Ana Lima'], ['Cliente', 'Oficina Central'], ['Concluído em', '03/12']],
                        history: [['03/12, 16:30', 'Firmware atualizado com sucesso'], ['03/12, 14:10', 'Atualização iniciada']] },
                    { group: 'Resolvidos', icon: 'task_alt', title: 'CH-1028 · Dúvida de faturamento', desc: 'Concluído em 27/11 · Bruno Alves',
                        props: [['Status', 'Concluído'], ['Prioridade', 'Média'], ['Responsável', 'Bruno Alves'], ['Cliente', 'Farmácia Vida'], ['Concluído em', '27/11']],
                        history: [['27/11, 11:45', 'Fatura reemitida ao cliente']] }
                ] },
                // Tabela: um painel só, sem detalhes
                { group: 'Atendimento', label: 'Clientes', panels: 1, view: 'table', selectable: true, columns: ['Cliente', 'Cidade', 'Contato', 'Plano', 'Status'], icons: ['business', 'location_on', 'person', 'workspace_premium', 'flag'],
                    filters: [
                        { label: 'Cidade', column: 'Cidade', options: ['Apucarana', 'Cascavel', 'Curitiba', 'Londrina', 'Maringá', 'Ponta Grossa'] },
                        { label: 'Plano', column: 'Plano', options: ['Básico', 'Empresarial', 'Premium'] },
                        { label: 'Status', column: 'Status', options: ['Ativo', 'Pendente', 'Inativo'] }
                    ], rows: [
                        ['Padaria Sol', 'Curitiba', 'Ana Lima', 'Premium', 'Ativo'],
                        ['Mercado Norte', 'Londrina', 'Carlos Souza', 'Empresarial', 'Ativo'],
                        ['Oficina Central', 'Maringá', 'Juliana Reis', 'Básico', 'Pendente'],
                        ['Farmácia Vida', 'Ponta Grossa', 'Marcos Alves', 'Básico', 'Inativo'],
                        ['Restaurante Bela Vista', 'Curitiba', 'Patrícia Lopes', 'Premium', 'Ativo'],
                        ['Auto Peças Rápido', 'Cascavel', 'Rafael Dias', 'Empresarial', 'Ativo'],
                        ['Lanchonete Estrela', 'Londrina', 'Fernanda Melo', 'Básico', 'Ativo'],
                        ['Mercearia do Bairro', 'Apucarana', 'Lucas Ferreira', 'Básico', 'Pendente'],
                        ['Clínica Saúde+', 'Maringá', 'Beatriz Nunes', 'Premium', 'Ativo'],
                        ['Papelaria Mundo', 'Ponta Grossa', 'Thiago Rocha', 'Básico', 'Inativo'],
                        ['Construtora Alfa', 'Cascavel', 'Helena Costa', 'Empresarial', 'Ativo'],
                        ['Pet Shop Amigo', 'Curitiba', 'Gustavo Pinto', 'Básico', 'Ativo']
                    ] },
                // Kanban: 1 painel; o detalhe abre só pelo botão "Ver detalhes" de cada card
                { group: 'Tarefas', label: 'Quadro de tarefas', panels: 1, onDemand: true, view: 'kanban', columns: [
                    { name: 'A fazer', cards: [
                        { title: 'Revisar proposta', desc: 'Mercado Norte · vence sexta', props: [['Responsável', 'Ana Lima'], ['Prazo', 'Sexta, 11/12'], ['Cliente', 'Mercado Norte'], ['Prioridade', 'Alta']] },
                        { title: 'Cadastrar fornecedor', desc: 'Compras · urgente', props: [['Responsável', 'Compras'], ['Prazo', '15/12'], ['Prioridade', 'Urgente']] }
                    ] },
                    { name: 'Em andamento', cards: [
                        { title: 'Instalação no depósito', desc: 'Equipe 2 · 60%', props: [['Responsável', 'Equipe 2'], ['Progresso', '60%'], ['Prazo', '20/12']] },
                        { title: 'Treinamento da equipe', desc: 'RH · agendado', props: [['Responsável', 'RH'], ['Data', '18/12, 14:00'], ['Participantes', '8']] }
                    ] },
                    { name: 'Concluído', cards: [
                        { title: 'Inventário de março', desc: 'Estoque · finalizado', props: [['Responsável', 'Estoque'], ['Concluído em', '31/03/2026'], ['Itens contados', '1.204']] }
                    ] }
                ] },
                // Explorador: pastas como grupos; arquivos abrem o detalhe no 2º painel
                { group: 'Tarefas', label: 'Arquivos da equipe', panels: 2, view: 'explorer', path: 'Arquivos da equipe', records: [
                    { group: 'Contratos', icon: 'description', title: 'Contrato Padaria Sol.pdf', desc: 'PDF · 2,1 MB · Ana Lima',
                        props: [['Tipo', 'PDF'], ['Tamanho', '2,1 MB'], ['Criado por', 'Ana Lima'], ['Modificado', '02/12/2026']] },
                    { group: 'Contratos', icon: 'description', title: 'Aditivo Mercado Norte.pdf', desc: 'PDF · 480 KB · Bruno Alves',
                        props: [['Tipo', 'PDF'], ['Tamanho', '480 KB'], ['Criado por', 'Bruno Alves'], ['Modificado', '05/12/2026']] },
                    { group: 'Notas fiscais', icon: 'receipt_long', title: 'NF-e 000812.xml', desc: 'XML · 36 KB · Sistema',
                        props: [['Tipo', 'XML'], ['Tamanho', '36 KB'], ['Origem', 'Sistema'], ['Emissão', '01/12/2026']] },
                    { group: 'Notas fiscais', icon: 'receipt_long', title: 'NF-e 000813.xml', desc: 'XML · 35 KB · Sistema',
                        props: [['Tipo', 'XML'], ['Tamanho', '35 KB'], ['Origem', 'Sistema'], ['Emissão', '02/12/2026']] }
                ] },
                // Agenda: cada evento abre o detalhe no 2º painel
                { group: 'Agenda', label: 'Visitas técnicas', panels: 2, view: 'calendar', month: [2026, 12], place: 'Clientes da região Norte', events: ['Visita · Padaria Sol', 'Reunião com fornecedor'] },
                { group: 'Agenda', label: 'Entregas', panels: 2, view: 'calendar', month: [2027, 1], place: 'Centro de distribuição', events: ['Entrega · Mercado Norte', 'Conferência de estoque'] },
                { group: 'Agenda', label: 'Manutenções', panels: 2, view: 'calendar', month: [2027, 2], place: 'Campo', events: ['Manutenção preventiva', 'Troca de bateria'] },
                // Galeria: 1 painel; o 2º abre só em "Ver detalhes"
                { group: 'Catálogo', label: 'Catálogo de produtos', panels: 1, onDemand: true, view: 'gallery', records: [
                    { title: 'Kit sensor A1', desc: 'Estoque: 42 · R$ 189,90', props: [['Categoria', 'Sensores'], ['Estoque', '42 un.'], ['Preço', 'R$ 189,90'], ['Fornecedor', 'Solar Brasil']] },
                    { title: 'Painel solar 400 W', desc: 'Estoque: 8 · R$ 1.240,00', props: [['Categoria', 'Geração'], ['Estoque', '8 un.'], ['Preço', 'R$ 1.240,00'], ['Fornecedor', 'Solar Brasil']] },
                    { title: 'Controlador PWM 20 A', desc: 'Estoque: 15 · R$ 265,00', props: [['Categoria', 'Controle'], ['Estoque', '15 un.'], ['Preço', 'R$ 265,00'], ['Fornecedor', 'Eletro Sul']] },
                    { title: 'Bateria LiFePO4 100 Ah', desc: 'Estoque: 4 · R$ 2.030,00', props: [['Categoria', 'Armazenamento'], ['Estoque', '4 un.'], ['Preço', 'R$ 2.030,00'], ['Fornecedor', 'Eletro Sul']] },
                    { title: 'Cabo solar 6 mm', desc: 'Estoque: 120 m · R$ 9,80/m', props: [['Categoria', 'Cabos'], ['Estoque', '120 m'], ['Preço', 'R$ 9,80/m'], ['Fornecedor', 'Solar Brasil']] },
                    { title: 'Suporte para telhado', desc: 'Estoque: 27 · R$ 84,50', props: [['Categoria', 'Fixação'], ['Estoque', '27 un.'], ['Preço', 'R$ 84,50'], ['Fornecedor', 'Metal Forte']] }
                ] },
                // Cards de teste: lista com busca; criar e editar no 2º painel
                { group: 'Testes', label: 'Cards de teste', panels: 2, view: 'crud', records: [
                    { id: 1, group: 'Em aberto', icon: 'storefront', title: 'Padaria Sol Ltda', owner: 'Ana Lima', status: 'Em aberto', notes: 'Cliente novo, aguardando contrato.' },
                    { id: 2, group: 'Em aberto', icon: 'store', title: 'Mercado Norte', owner: 'Bruno Alves', status: 'Em aberto', notes: 'Visita técnica agendada.' },
                    { id: 3, group: 'Concluído', icon: 'build', title: 'Oficina Central', owner: 'Carla Dias', status: 'Concluído', notes: 'Cadastro completo.' },
                    { id: 4, group: 'Concluído', icon: 'local_hospital', title: 'Clínica Vida', owner: 'Diego Souza', status: 'Concluído', notes: 'Dados validados.' },
                    { id: 5, group: 'Em aberto', icon: 'shopping_bag', title: 'Loja Estrela', owner: 'Elisa Prado', status: 'Em aberto', notes: 'Falta documento de CNPJ.' }
                ].map(function (r) { r.desc = r.owner + ' · ' + r.status; return r; }) },
                // Formulário: um painel só, com valores de exemplo
                { group: 'Cadastros', label: 'Novo cliente', panels: 1, view: 'form', fields: [
                    ['Razão social', 'Padaria Sol Ltda'],
                    ['CNPJ', '00.000.000/0001-00'],
                    ['Responsável', 'Ana Lima'],
                    ['E-mail', 'contato@exemplo.com'],
                    ['Segmento', 'Alimentação']
                ] }
            ]
        },
        relatorios: {
            title: 'Relatórios',
            items: [
                // KPIs em blocos
                { group: 'Indicadores', label: 'Painel de KPIs', panels: 1, view: 'tiles', records: [
                    { title: 'Receita do mês', desc: 'R$ 184.200' },
                    { title: 'Chamados abertos', desc: '37' },
                    { title: 'Tempo médio de resposta', desc: '2h 14min' },
                    { title: 'Satisfação', desc: '4,7 / 5' }
                ] },
                // Documento de texto
                { group: 'Documentos', label: 'Relatório mensal', panels: 1, view: 'text', title: 'Relatório de novembro', body: [
                    { heading: 'Resumo', text: 'Novembro fechou com 37 chamados atendidos e receita 8% acima de outubro.' },
                    { heading: 'Destaques', text: 'A linha de baterias LiFePO4 teve a maior saída do trimestre.' },
                    { heading: 'Próximos passos', text: 'Revisar os contratos com vencimento em janeiro e ampliar a equipe de instalação.' }
                ] },
                // Tabela de desempenho: um painel, sem detalhes
                { group: 'Equipes', label: 'Desempenho por equipe', panels: 1, view: 'table', columns: ['Equipe', 'Chamados', 'Tempo médio', 'Satisfação'], icons: ['groups', 'confirmation_number', 'schedule', 'sentiment_satisfied'], rows: [
                    ['Equipe 1', '12', '1h 40min', '4,8'],
                    ['Equipe 2', '15', '2h 05min', '4,6'],
                    ['Equipe 3', '10', '2h 50min', '4,4']
                ] }
            ]
        }
    };
})();
