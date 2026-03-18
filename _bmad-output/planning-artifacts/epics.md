---
stepsCompleted: [step-01-validate-prerequisites]
inputDocuments:
  - _bmad-output/planning-artifacts/prd.md
  - _bmad-output/planning-artifacts/architecture.md
  - _bmad-output/planning-artifacts/ux-design-specification.md
---

# pizza-delivery - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for pizza-delivery, decomposing the requirements from the PRD, UX Design if it exists, and Architecture requirements into implementable stories.

## Requirements Inventory

### Functional Requirements

FR01: Cliente pode visualizar o cardápio com fotos, nome, ingredientes e preço de cada item

FR02: Cliente pode filtrar o cardápio por categoria (Tradicional, Especial, Premium, Doce)

FR03: Cliente pode filtrar o cardápio por tamanho (Broto, Média, Grande, Família)

FR04: Cliente pode buscar pizzas por nome

FR05: Cliente pode visualizar badges de destaque nos itens (Mais Pedido, Novidade, Promoção)

FR06: Cliente pode visualizar o cardápio de bebidas por categoria com foto e preço

FR07: Cliente pode visualizar e selecionar combos (pizza + bebida com desconto automático)

FR08: Cliente pode adicionar pizzas inteiras ou meio a meio (dois sabores na mesma pizza) ao carrinho

FR09: Cliente pode adicionar bebidas ao carrinho

FR10: Cliente pode adicionar observações por item (ex: "sem cebola nesta pizza")

FR11: Cliente pode alterar quantidade ou remover itens do carrinho

FR12: Cliente pode visualizar resumo do pedido com subtotal por item e total geral

FR13: Cliente pode visualizar estimativa de taxa de entrega com base no endereço informado

FR14: Cliente pode finalizar pedido como guest informando apenas nome, telefone e endereço — sem cadastro obrigatório

FR15: Cliente pode escolher forma de pagamento: Dinheiro, Cartão de Crédito, Cartão de Débito ou Pix

FR16: Cliente pode informar o valor para troco quando a forma de pagamento for Dinheiro

FR18: Cliente pode revisar o pedido completo antes de confirmar

FR19: Sistema gera número único de pedido após a confirmação

FR20: Cliente pode acompanhar o status do pedido em tempo real na tela de rastreamento, acessível por link direto

FR21: Sistema envia notificação push ao cliente a cada mudança de status: Recebido → Em Preparo → Saiu para Entrega → Entregue

FR22: Cliente pode avaliar o pedido com estrelas (1 a 5) e comentário após a entrega

FR23: Cliente pode criar conta com nome, e-mail, telefone e senha

FR24: Cliente cadastrado pode fazer login e acessar histórico de pedidos

FR25: Cliente cadastrado pode salvar e gerenciar endereços de entrega

FR26: Manager pode visualizar todos os pedidos em tempo real em painel organizado por status

FR27: Manager recebe alerta sonoro e visual ao receber novo pedido

FR28: Manager pode aceitar, recusar ou alterar o status de qualquer pedido manualmente

FR29: Manager pode visualizar detalhes completos de cada pedido (itens, meio a meio, observações, endereço, pagamento, opções de entrega)

FR30: Manager pode cancelar um pedido, selecionando um motivo predefinido

FR31: Manager pode visualizar tempo decorrido desde a chegada de cada pedido

FR32: Sistema imprime automaticamente a comanda em 2 vias via Print Agent ao receber novo pedido confirmado

FR33: Manager pode criar, editar e excluir pizzas (com foto, ingredientes, categorias e preços por tamanho)

FR34: Manager pode ativar ou desativar itens do cardápio sem excluí-los

FR35: Manager pode criar, editar e excluir bebidas

FR36: Manager pode criar e gerenciar combos (pizza + bebida com desconto)

FR37: Manager pode configurar taxa de entrega por zona ou bairro

FR39: Manager pode visualizar dashboard em tempo real com total de pedidos do dia e status de cada um

FR40: Manager pode visualizar ranking de pizzas mais pedidas por período

FR41: Manager pode visualizar bairros com maior volume de pedidos por período

FR42: Manager pode visualizar clientes com maior frequência de pedidos

FR43: Manager pode visualizar tempo médio de produção por pizza e identificar pedidos fora do padrão

FR44: Manager pode gerar relatório de pedidos filtrado por período (diário, semanal, mensal, customizado)

FR45: Manager pode visualizar receita total, ticket médio e volume de pedidos no relatório

FR46: Print Agent pode ser instalado como serviço de background na máquina do caixa (Windows)

FR47: Print Agent conecta ao servidor via WebSocket e recebe eventos de novos pedidos em tempo real

FR48: Print Agent envia comandos ESC/POS para impressora térmica local ao receber evento de novo pedido

FR49: Print Agent exibe status de conexão e permite reimpressão manual via ícone no system tray

### NonFunctional Requirements

NFR01: [Performance] Cardápio carrega em menos de 2 segundos em rede 4G

NFR02: [Performance] Checkout completa em menos de 3 segundos em rede 4G

NFR03: [Performance] Painel do manager atualiza em menos de 500ms via WebSocket ao receber novo pedido

NFR04: [Performance] Print Agent imprime a comanda em menos de 3 segundos após evento de confirmação

NFR05: [Scalability] Sistema suporta mínimo de 50 conexões WebSocket simultâneas sem degradação perceptível

NFR06: [Security] Toda comunicação cliente-servidor usa HTTPS/TLS

NFR07: [Security] Dados pessoais armazenados com acesso restrito

NFR08: [Security] Área Manager protegida por autenticação obrigatória

NFR09: [Security] Tokens de sessão expiram após período de inatividade configurável

NFR10: [Security] Logs de auditoria das ações do manager (alterações de status, edições de cardápio)

NFR11: [Reliability] Sistema disponível 99,5% do tempo nos horários de pico

NFR12: [Reliability] Print Agent com fila local persistente

NFR13: [Reliability] Painel do manager reconecta ao WebSocket automaticamente após falha

NFR14: [Usability] Tela de rastreamento por URL direto funciona como fallback independente de notificações push

NFR15: [Accessibility] Contraste de cores mínimo WCAG AA em toda a interface

NFR16: [Accessibility] Todos os campos de formulário com labels descritivos para leitores de tela

NFR17: [Accessibility] Elementos interativos com tamanho mínimo de toque de 44×44px

NFR18: [Accessibility] Fonte mínima de 16px no corpo do texto

NFR19: [Integration] Print Agent integra com impressoras térmicas padrão ESC/POS via USB ou rede local

NFR20: [Integration] WebSocket (Socket.IO) como protocolo de comunicação

NFR22: [Integration] API REST exposta para reimpressão manual e consulta de status pelo Print Agent

### Additional Requirements

- **Starter Template**: Sim - Frontend (Vue3+PWA), Backend (Express+Prisma+Socket.IO), Print Agent (Node.js/Windows Service)
- Inicialização obrigatória do schema Prisma completo antes de features de dados.
- Configuração de Firebase (FCM) necessária para push notifications
- Deploy no Railway com PostgreSQL integrado
- Stack totalmente TypeScript - `any` é proibido
- Autenticação do Manager via JWT em um cookie `httpOnly`
- UX/UI: Tema Claro/Laranja no client, Dark Mode no painel do Manager
- Carga de Formulário de Checkout utiliza WebStorage `localStorage` para reaproveitamento do Telefone, Nome e Endereço no Guest Checkout.
- Opções de Retirada ou Receber no Endereço no fluxo do Carrinho
- Componentes com comportamento dinâmico e feedback "pulsante" via UI.

### FR Coverage Map

FR01: Epic 1 - Visualizar cardápio com fotos e preços

FR02: Epic 1 - Filtrar por categoria

FR03: Epic 1 - Filtrar por tamanho

FR04: Epic 1 - Buscar pizza por nome

FR05: Epic 1 - Badges de destaque

FR06: Epic 1 - Visualizar bebidas

FR07: Epic 1 - Selecionar combos

FR08: Epic 2 - Adicionar pizza inteira/meio a meio

FR09: Epic 2 - Adicionar bebidas ao carrinho

FR10: Epic 2 - Observações por item

FR11: Epic 2 - Alterar qtde/remover itens

FR12: Epic 2 - Resumo subtotal e total

FR13: Epic 2 - Estimativa taxa de entrega

FR14: Epic 2 - Guest Checkout auto-fill

FR15: Epic 2 - Forma de pagamento

FR16: Epic 2 - Troco para Dinheiro

FR18: Epic 2 - Revisão do pedido

FR19: Epic 2 - Número único após confirmação

FR20: Epic 3 - Rastreamento tempo real

FR21: Epic 3 - Notificação push por status

FR22: Epic 3 - Avaliação com estrelas

FR23: Epic 3 - Criar conta

FR24: Epic 3 - Login e histórico

FR25: Epic 3 - Endereços salvos

FR26: Epic 4 - Manager Visualizar Pedidos (Kanban)

FR27: Epic 4 - Manager Alertas novo pedido

FR28: Epic 4 - Manager Aceitar/Recusar/Status

FR29: Epic 4 - Manager Detalhes do pedido (receber/retirar)

FR30: Epic 4 - Manager Cancelamento

FR31: Epic 4 - Manager Tempo decorrido

FR32: Epic 5 - Print Agent: Impressão automática

FR33: Epic 6 - CRUD de Pizzas

FR34: Epic 6 - Ativar/Desativar itens

FR35: Epic 6 - CRUD Bebidas

FR36: Epic 6 - CRUD Combos

FR37: Epic 6 - Config. taxa entrega

FR39: Epic 7 - Dashboard total do dia

FR40: Epic 7 - Ranking pizzas

FR41: Epic 7 - Ranking bairros

FR42: Epic 7 - Ranking clientes

FR43: Epic 7 - Tempo médio produção

FR44: Epic 7 - Relatório por período

FR45: Epic 7 - Relatório financeiro e volume

FR46: Epic 5 - Instalar Print Agent Windows

FR47: Epic 5 - Conectar via WebSocket

FR48: Epic 5 - Comandos ESC/POS

FR49: Epic 5 - Ícone Tray e Reimpressão

## Epic List

### Epic 1: Exploração e Descoberta do Cardápio
Clientes podem visualizar, filtrar e explorar o cardápio digital (pizzas, bebidas, combos) de forma intuitiva, rápida e acessível.
**FRs covered:** FR01, FR02, FR03, FR04, FR05, FR06, FR07

#### US1.1 - Visualização e Busca no Cardápio
**Como** cliente
**Eu quero** visualizar o cardápio com detalhes (fotos, ingredientes, preço) e buscar produtos por nome
**Para que** eu possa encontrar rapidamente o que desejo pedir.

**Critérios de Aceite (BDD):**
- **Cenário 1: Visualização padrão do cardápio**
  - **Dado** que acesso a tela principal do aplicativo
  - **Quando** o cardápio é carregado
  - **Então** devo ver a lista de pizzas e bebidas com fotos, descrição dos ingredientes e preço
  - **E** devo ver marcações visuais (badges) para itens em "Promoção", "Novidade" ou "Mais Pedido".
- **Cenário 2: Busca por nome**
  - **Dado** que estou visualizando o cardápio
  - **Quando** digito "Calabresa" na barra de busca
  - **Então** a lista deve ser filtrada para exibir apenas os itens que contenham "Calabresa" no nome ou ingredientes.

#### US1.2 - Filtros de Categoria e Tamanho
**Como** cliente
**Eu quero** filtrar o cardápio por categorias (Tradicional, Especial, etc.) e tamanhos
**Para que** eu possa refinar minhas opções de escolha.

**Critérios de Aceite (BDD):**
- **Cenário 1: Filtrar por categoria**
  - **Dado** que estou visualizando o cardápio
  - **Quando** seleciono a categoria "Tradicional"
  - **Então** o cardápio deve exibir apenas pizzas dessa respectiva categoria.
- **Cenário 2: Filtrar combo e bebida**
  - **Dado** que estou explorando o cardápio
  - **Quando** seleciono a aba de "Combos" ou "Bebidas"
  - **Então** devo visualizar as opções correspondentes com preço e foto (e foto de combos com desconto calculado).


### Epic 2: Montagem do Pedido e Guest Checkout Rápido
Clientes montam seus pedidos (incluindo "Meio a Meio"), configuram entrega/retirada, e fazem checkout ultra-rápido via auto-preenchimento de telefone (localStorage), escolhendo pagamento.
**FRs covered:** FR08, FR09, FR10, FR11, FR12, FR13, FR14, FR15, FR16, FR18, FR19

#### US2.1 - Montagem do Pedido (Adição e Meio a Meio)
**Como** cliente
**Eu quero** adicionar itens ao carrinho, incluindo a opção de montar pizzas meio a meio e adicionar observações
**Para que** o pedido seja feito exatamente com as minhas preferências.

**Critérios de Aceite (BDD):**
- **Cenário 1: Adicionar pizza meio a meio**
  - **Dado** que selecionei uma pizza e escolhi o tamanho "Grande"
  - **Quando** seleciono a opção "Meio a Meio" e escolho a segunda metade (ex: "Marguerita")
  - **Então** o sistema deve calcular o valor da pizza conforme a regra de negócio (maior valor ou média) e exibi-la no resumo.
- **Cenário 2: Adicionar observação**
  - **Dado** que estou customizando meu item
  - **Quando** escrevo "Sem cebola" no campo de observação e clico em "Adicionar ao Carrinho"
  - **Então** o item deve ser adicionado ao carrinho junto com esta especificação.

#### US2.2 - Gestão do Carrinho e Carrinho de Compras
**Como** cliente
**Eu quero** revisar os itens adicionados, alterar as quantidades e ver o subtotal/total
**Para que** eu tenha clareza do custo antes de prosseguir com o pagamento.

**Critérios de Aceite (BDD):**
- **Cenário 1: Alterar quantidade no carrinho**
  - **Dado** que possuo um refrigerante no carrinho
  - **Quando** clico em "+" para aumentar para 2 unidades
  - **Então** o sistema deve atualizar instantaneamente o subtotal do item e o valor total do pedido.

#### US2.3 - Guest Checkout e Opções de Entrega
**Como** cliente
**Eu quero** fechar o pedido informando meus dados básicos (sem precisar criar conta) e selecionando o método de entrega
**Para que** a finalização seja rápida e sem fricção.

**Critérios de Aceite (BDD):**
- **Cenário 1: Calcular taxa de entrega**
  - **Dado** que estou na tela de checkout no modelo Guest
  - **Quando** preencho meu endereço e CEP
  - **Então** o sistema deve exibir automaticamente a estimativa da taxa de entrega calculada somando ao valor total.
- **Cenário 2: Auto-preenchimento de dados**
  - **Dado** que já fiz um pedido anteriormente neste mesmo navegador
  - **Quando** abro a tela de checkout
  - **Então** meus dados (Nome, Telefone, Endereço local) devem estar pré-preenchidos.

#### US2.4 - Pagamento e Confirmação
**Como** cliente
**Eu quero** selecionar a forma de pagamento (com opção de troco ou Pix) e confirmar meu pedido
**Para que** a operação da loja saiba como irei pagar.

**Critérios de Aceite (BDD):**
- **Cenário 1: Pagamento em Dinheiro com troco**
  - **Dado** que estou finalizando meu pedido no valor de R$ 45,00
  - **Quando** escolho a forma de pagamento "Dinheiro" e informo que preciso de troco para R$ 50,00
  - **Então** o sistema deve registrar a necessidade de R$ 5,00 de troco no pedido.
- **Cenário 2: Pagamento via Pix**
  - **Dado** que escolho a forma de pagamento "Pix"
  - **Quando** confirmo a seleção na tela de checkout permitindo a revisão do pedido (FR18)
  - **Então** o sistema deve registrar a intenção de pagamento como Pix. E após a confirmação total, gerar um número único do pedido (FR19).


### Epic 3: Transparência em Tempo Real (Rastreamento e Conta Opcional)
Clientes acompanham cada etapa do seu pedido via WebSocket e Notificações Push, diminuindo a ansiedade do delivery, avaliando o serviço ao fim. Podem criar conta para ver histórico.
**FRs covered:** FR20, FR21, FR22, FR23, FR24, FR25

#### US3.1 - Rastreamento e Notificações (Push e Tempo Real)
**Como** cliente aguardando o pedido
**Eu quero** acompanhar o status do meu pedido em tempo real e receber notificações
**Para que** eu saiba exatamente quando minha pizza vai chegar.

**Critérios de Aceite (BDD):**
- **Cenário 1: Atualização em tempo real (WebSocket/Direct Link)**
  - **Dado** que acessei o link de rastreamento exclusivo do meu pedido
  - **Quando** o manager alterar o status de "Recebido" para "Em Preparo"
  - **Então** a tela de rastreamento deve atualizar quase instantaneamente, mostrando o novo status.
- **Cenário 2: Notificação Push**
  - **Dado** que permiti notificações push em meu dispositivo
  - **Quando** o pedido mudar para "Saiu para Entrega"
  - **Então** devo receber uma notificação push informando que o entregador está a caminho.

#### US3.2 - Gerenciamento de Conta Opcional e Histórico
**Como** cliente recorrente
**Eu quero** criar uma conta, salvar meus endereços e ver o histórico de pedidos
**Para que** eu faça pedidos mais rapidamente no futuro e lembre o que costumo pedir.

**Critérios de Aceite (BDD):**
- **Cenário 1: Visualizar Histórico**
  - **Dado** que efetuei login com meu e-mail e senha
  - **Quando** acesso "Meus Pedidos"
  - **Então** vejo meus pedidos anteriores e posso iniciar um novo pedido a partir do histórico (com possibilidade de avaliar o serviço opcionalmente - FR22).


### Epic 4: Operação de Base e Painel de Pedidos (Manager Kanban)
O Gestor recebe e manipula pedidos em tempo real no balcão (aceita, avança, cancela por motivo), gerenciando o fluxo visual de tempo de preparo.
**FRs covered:** FR26, FR27, FR28, FR29, FR30, FR31

#### US4.1 - Kanban de Pedidos e Alertas em Tempo Real
**Como** manager (gestor) da loja
**Eu quero** visualizar novos pedidos num painel estilo Kanban e receber alertas sonoros/visuais
**Para que** eu não perca nenhuma nova venda e mantenha a esteira organizada.

**Critérios de Aceite (BDD):**
- **Cenário 1: Recebimento de novo pedido**
  - **Dado** que o Manager está logado no painel com o dashboard aberto
  - **Quando** um cliente confirma um pedido
  - **Então** um card deve aparecer na coluna "Recebidos" imediatamente e um alerta sonoro/visual deve disparar.
- **Cenário 2: Monitoramento de tempo**
  - **Dado** que o pedido está aguardando no painel
  - **Quando** observo o card do pedido
  - **Então** devo ver um contador visual do tempo decorrido para eu priorizar adequadamente (FR31).

#### US4.2 - Gerenciamento do Fluxo e Detalhamento
**Como** manager
**Eu quero** visualizar detalhes do pedido, aceitar, alterar status, ou cancelar pedido
**Para que** eu tenha controle manual total da produção.

**Critérios de Aceite (BDD):**
- **Cenário 1: Aceite para produção**
  - **Dado** que acesso os detalhes do pedido e confiro as informações (meio a meio, entrega, troco)
  - **Quando** clico em "Aceitar Pedido"
  - **Então** o status dele avança para "Em Preparo" e a notificação é logada para o cliente.
- **Cenário 2: Cancelamento com motivo**
  - **Dado** que decido não prosseguir com um pedido recebido
  - **Quando** clico em cancelar
  - **Então** o sistema deve me obrigar a selecionar um motivo justificado (ex: "Falta de Ingrediente", "Área de Risco") e alterar o status para "Cancelado".


### Epic 5: Print Agent Local (Comandas Automáticas)
O sistema imprime silenciosa e instantaneamente as vias da cozinha e do entregador sempre que um pedido entra ou avança de status, sem ação manual, via integração Windows ESC/POS.
**FRs covered:** FR32, FR46, FR47, FR48, FR49

#### US5.1 - Impressão Automática Via Print Agent
**Como** operador do caixa ou cozinha
**Eu quero** que comandas sejam impressas em formato de 2 vias de forma automatizada
**Para que** eu inicie a montagem da pizza sem tocar em dispositivos ou botões no balcão.

**Critérios de Aceite (BDD):**
- **Cenário 1: Nova comanda entrando**
  - **Dado** que o Print Agent (serviço de fundo rodando no Windows) está operante e conectado ao WebSocket
  - **Quando** o Manager aceita ou o sistema confirma on-line um novo pedido
  - **Então** comandos ESC/POS instantâneos devem ser enviados à impressora térmica e a comanda impressa em 2 vias (< 3s).
- **Cenário 2: Reimpressão em falha**
  - **Dado** que o papel térmico acabou
  - **Quando** troco a bobina e clico no ícone de "Reimprimir" via tray icon do Windows
  - **Então** o sistema deve forçar a reimpressão manual (API) com sucesso.


### Epic 6: Gestão de Catálogo e Configurações (Admin)
O Gestor possui total autonomia para fazer CRUD do cardápio em tempo real, gerenciar zonas de entrega, soft-delete de produtos e chaves de pagamento.
**FRs covered:** FR33, FR34, FR35, FR36, FR37

#### US6.1 - Gestão do Cardápio (CRUD Pizzas e Bebidas)
**Como** gestor
**Eu quero** cadastrar, editar, excluir ou pausar itens do meu cardápio
**Para que** os clientes sempre vejam a oferta atualizada, sem precisarem me ligar para confirmar.

**Critérios de Aceite (BDD):**
- **Cenário 1: Desativar item temporariamente (Soft Pause)**
  - **Dado** que a massa de pizza grande acabou
  - **Quando** clico no toggle "Status" do item para "Inativo" no painel
  - **Então** os clientes não visualizarão mais a opção "Grande" no Front-end instantaneamente (sem excluir do BD).
- **Cenário 2: Criando Combos**
  - **Dado** que quero impulsionar vendas às terças-feiras
  - **Quando** eu crio um combo combinando "Pizza Família + Refrigerante 2L" com desconto
  - **Então** o sistema deve cadastrar e listar para os clientes o desconto final como um novo produto de catálogo.

#### US6.2 - Configurações Gerais do Estabelecimento
**Como** gestor
**Eu quero** definir taxas de entrega por zona/bairro
**Para que** os valores cobrados e o recebimento fiquem sempre corretos.

**Critérios de Aceite (BDD):**
- **Cenário 1: Alteração de taxa de perímetro de entrega**
  - **Dado** que configuro preço por área via CEP ou Bairro (ex: "Centro") e salvo
  - **Quando** o cliente preencher esse endereço no guest checkout
  - **Então** a taxa definida deverá incidir perfeitamente no subtotal do usuário.


### Epic 7: Inteligência Operacional e Analytics
O Gestor acessa dashboards ao vivo do dia atual e relatórios históricos de vendas refinados, identificando produtos e clientes mais rentáveis.
**FRs covered:** FR39, FR40, FR41, FR42, FR43, FR44, FR45

#### US7.1 - Dashboard em Tempo Real e Desempenho
**Como** gestor focado em eficiência
**Eu quero** ter uma visão executiva do volume de vendas, faturamento diário e tempos de produção
**Para que** eu saiba se a operação está superávit e performática em volume.

**Critérios de Aceite (BDD):**
- **Cenário 1: Monitoramento de Dashboard no tempo real**
  - **Dado** que acesso "Dashboard Realtime"
  - **Quando** avalio os indicadores
  - **Então** identifico sem dar "Refresh" a quantidade de entregas diárias e os rendimentos acumulados.
- **Cenário 2: Análise de velocidade (SLA de Pedido)**
  - **Dado** que desejo ver a performance da cozinha
  - **Quando** abro a métrica "Tempo Médio de Produção"
  - **Então** noto eventuais desvios de tempo de atendimento em formato consolidado (ex: quantificação de pedidos atrasados nas métricas).

#### US7.2 - Relatórios Avançados e Rankings (Vendas e Clientes)
**Como** gestor tático
**Eu quero** gerar relatórios por recortes de período customizado, visualizando os rankings de produtos
**Para que** eu planeje campanhas de marketing dirigidas e abastecimento de insumos inteligente.

**Critérios de Aceite (BDD):**
- **Cenário 1: Identificar produtos mais saídos do fim de semana**
  - **Dado** que requero as informações consolidadas
  - **Quando** filtro as vendas sob o período "Sexta a Domingo"
  - **Então** visualizo as listagens cruzadas priorizando: Pizzas Mais Pedidas, Bairros e Clientes VIPs com métricas financeiras integradas e ticket médio.
