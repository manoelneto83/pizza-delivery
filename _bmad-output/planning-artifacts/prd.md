---
stepsCompleted: [step-01-init, step-02-discovery, step-02b-vision, step-02c-executive-summary, step-03-success, step-04-journeys, step-05-domain, step-06-innovation, step-07-project-type, step-08-scoping, step-09-functional, step-10-nonfunctional, step-11-polish]
inputDocuments:
  - _bmad-output/brainstorming/brainstorming-session-2026-03-01.md
workflowType: 'prd'
classification:
  projectType: web_app
  domain: food-delivery
  complexity: medium
  projectContext: greenfield
---

# Product Requirements Document - pizza-delivery

**Author:** tropa
**Date:** 2026-03-01

---

## Executive Summary

O **Pizza Delivery** é uma plataforma web (PWA) para pedidos online de pizza, com dois perfis de uso: **clientes** que fazem pedidos via smartphone/browser, e **gestores** que operam o negócio. O sistema resolve dois problemas centrais: a **ansiedade do cliente** — que não sabe se seu pedido foi registrado ou quando chegará — e a **opacidade operacional** do gestor — que carece de visibilidade em tempo real sobre produção, desempenho e comportamento dos clientes. O produto é construído para operar com **simplicidade radical**: interfaces diretas e acessíveis para usuários com baixa familiaridade com tecnologia, otimizadas para smartphones.

### What Makes This Special

O diferencial primário é a **transparência total via notificações em tempo real** em cada etapa do pedido: Recebido → Em Preparo → Saiu para Entrega → Entregue. O cliente tem certeza imediata de que seu pedido foi recebido e acompanha cada mudança de status — eliminando o maior ponto de atrito do delivery online: a incerteza. Lema operacional: **"Pediu, chegou!"**

Para o gestor, o diferencial está no **analytics operacional acionável**: ranking de pizzas mais pedidas, horários de pico, bairros mais rentáveis, clientes mais fiéis, avaliações e rastreamento do tempo médio de produção por pedido — dados que permitem decisões rápidas e melhoria contínua. O sistema também funciona como **motor de divulgação** por meio de promoções e combos que geram recorrência e atraem novos clientes.

## Project Classification

- **Tipo de Projeto:** Web App (PWA — Progressive Web App, instalável via browser)
- **Domínio:** Food Delivery / E-commerce
- **Complexidade:** Média — sem regulações especiais, mas com requisitos de tempo real (WebSocket), multi-papel (Cliente / Manager), autenticação, relatórios e notificações push
- **Contexto:** Greenfield — novo produto desenvolvido do zero

---

## Success Criteria

### User Success

- Cliente realiza um pedido completo em menos de **3 minutos**, sem assistência, mesmo com baixa familiaridade com tecnologia
- Cliente recebe **notificação imediata** de confirmação ao finalizar o pedido, eliminando a incerteza de "meu pedido foi recebido?"
- Cliente acompanha cada mudança de status em tempo real: **Recebido → Em Preparo → Saiu para Entrega → Entregue**
- Cliente avalia o pedido com **estrelas (1 a 5)** após a entrega, fornecendo feedback direto ao estabelecimento
- **Guest Checkout** é o caminho principal — cliente informa apenas nome, telefone e endereço, sem necessidade de cadastro
- Interface funciona fluidamente em **smartphones com conexão comum**, sem necessidade de app nativo

### Business Success

**3 meses:**
- Atingir **100 pedidos/dia** processados pela plataforma
- Reduzir o tempo médio entre chegada do pedido e entrega para **≤ 20 minutos**
- Sistema de avaliações com estrelas ativo e coletando feedback

**12 meses:**
- Aumento mensurável de **clientes recorrentes** (pedidos repetidos pelo mesmo cliente)
- Redução contínua do tempo médio de entrega refletindo em crescimento de receita
- Promoções e combos gerando **aumento mínimo de 10%** no volume de pedidos nos dias de campanha

### Technical Success

- **Notificações push** funcionando em browsers mobile e desktop para cada mudança de status do pedido
- **Sistema responsivo** e otimizado para smartphones — experiência completa sem app nativo
- **Painel do manager atualizado em tempo real** (sem refresh manual), exibindo pedidos do dia em andamento, total de pedidos realizados e status de cada pedido
- **Alta disponibilidade nos horários de pico** — especialmente sextas, sábados e domingos à noite — SLA mínimo de 99,5% nesses períodos

### Measurable Outcomes

| Métrica | Alvo 3 meses | Alvo 12 meses |
|---------|-------------|---------------|
| Pedidos/dia | 100 | crescimento contínuo |
| Tempo pedido → entrega | ≤ 20 min | ≤ 20 min (estável) |
| Aumento em dias de promoção | +10% | +10% ou mais |
| Taxa de avaliações preenchidas | > 30% dos pedidos | > 50% dos pedidos |
| Uptime fins de semana (noite) | 99,5% | 99,9% |

---

## Product Scope

### MVP — Minimum Viable Product

- Cardápio online com filtros (categoria, tamanho)
- Seleção de pizzas e bebidas com carrinho de compras
- **Meio a meio** — escolha de dois sabores na mesma pizza
- Checkout com fluxo rápido via identificação por Telefone (que auto-preenche o Nome e Endereço através de armazenamento local `localStorage`)
- Checkout com **Opções de Entrega**: "Receber no endereço" (cobra taxa, tempo 30-45 min) e "Retirada" (isenta taxa, tempo 15-20 min)
- Formas de pagamento (Dinheiro / Crédito / Débito / Pix)
- **Guest Checkout** como caminho principal; cadastro e login opcionais
- Rastreamento de pedido em tempo real com notificações por status
- Avaliação do pedido com estrelas (1 a 5)
- **Taxa de entrega configurável por zona/bairro** (somente na modalidade "Receber")
- **Área Manager:** painel de pedidos em tempo real, gerenciar e avançar requisições, **cancelar pedido** (informando o motivo de cancelamento), dashboard de andamento do dia
- **Impressora Térmica** — ao receber novo pedido, o sistema imprime automaticamente a comanda em **2 vias**: 1 via para o atendente (dados completos do pedido + forma de pagamento + endereço) e 1 via para a cozinha (itens, tamanhos, observações por item, meio a meio). Suporta impressoras térmicas padrão conectadas ao computador do caixa
- **Combos** (pizza + bebida com desconto automático)
- **Área Manager:** CRUD de cardápio (pizzas e bebidas — ativar/desativar, preço por tamanho)
- **Área Manager:** Analytics — ranking de pizzas mais pedidas, bairros mais rentáveis, melhores clientes, tempo médio de produção por pizza
- **Área Manager:** Relatório diário e por período (filtro de data)

### Growth Features (Pós-MVP)

- Programa de pontos e fidelidade
- Cupons de desconto e promoções com contagem regressiva
- Histórico de pedidos com "Pedir novamente" *(disponível para usuários cadastrados)*
- Gestão de entregadores com atribuição de pedidos
- Login social (Google)
- Pedido mínimo configurável

### Vision (Futuro)

- Mapa com localização em tempo real do entregador
- Relatório de desempenho por entregador
- Mapa de calor de bairros com mais pedidos
- Comparação de períodos nos relatórios (ex: esta semana vs semana passada)
- Exportação de relatórios em PDF e Excel

---

## User Journeys

### Jornada 1 — Cliente Guest (Caminho Principal)

**Persona:** Marcos, 42 anos, pedreiro, pouca prática com apps. Sexta à noite a família quer pedir pizza.

**Cena inicial:** Acessa o link da pizzaria pelo WhatsApp no celular. Está cansado e quer algo simples.

**Ação:** Vê o cardápio com fotos e filtros por categoria. Escolhe pizza meio a meio (calabresa + frango com catupiry), adiciona um refri e um combo com desconto. Clica em "Finalizar Pedido".

**Momento crítico:** O sistema pede apenas nome, telefone e endereço — sem cadastro. Em menos de 3 minutos o pedido está feito. Recebe notificação imediata: *"🍕 Pedido #1042 recebido!"*

**Resolução:** A cada etapa (Em Preparo → Saiu para Entrega) Marcos recebe notificação. Pizza chega no prazo estimado. Avalia com 5 estrelas. *"Foi rápido e fácil — vou pedir de novo."*

**Requisitos revelados:** Guest checkout, cardápio com fotos, meio a meio, combos, notificações push por status, avaliação pós-entrega.

---

### Jornada 2 — Cliente com Pedido Problemático (Edge Case)

**Persona:** Ana, 35 anos, cliente frequente. Pediu às 19h; são 20h30 e o status ainda está "Em Preparo".

**Ação:** Abre a tela de rastreamento pelo link do pedido. Status travado há 1h. Aciona suporte via botão WhatsApp flutuante.

**Momento crítico:** O atendente verifica o pedido no painel do manager, identifica o gargalo e atualiza o status manualmente.

**Resolução:** Ana recebe notificação "Saiu para Entrega". Avalia com 3 estrelas e deixa comentário. A pizzaria usa o feedback para identificar o gargalo.

**Requisitos revelados:** Tela de rastreamento acessível por link direto, botão WhatsApp flutuante, edição manual de status pelo manager, comentário na avaliação.

---

### Jornada 3 — O Gestor (Manager) no Pico do Sábado

**Persona:** Dona Cida, 55 anos, dona da pizzaria. Sábado às 20h, máximo movimento.

**Cena inicial:** Abre o painel do manager no tablet. Dashboard mostra: 47 pedidos no dia, 8 em andamento.

**Ação:** Novo pedido entra com alerta sonoro. Aceita, muda status para "Em Preparo". Dois pedidos ultrapassam 25 min — identifica pelo painel que é a pizza especial grande.

**Momento crítico:** Ao final da noite acessa o relatório do dia: receita total, pizzas mais pedidas, ticket médio, bairros com mais pedidos.

**Resolução:** Nota que o bairro X teve 18 pedidos. Planeja uma promoção direcionada para a semana seguinte.

**Requisitos revelados:** Dashboard em tempo real com total do dia, alertas de novo pedido, tempo decorrido por pedido, analytics por bairro/pizza/cliente, relatório diário.

---

### Jornada 4 — Atendente / Cozinha

**Persona:** Pedro, 22 anos, trabalha na cozinha. Visualiza pedidos na tela da cozinha.

**Ação:** Vê fila de pedidos em ordem de chegada. Cada pedido exibe itens, tamanho, observações ("sem cebola"), e configuração do meio a meio com ingredientes de cada metade claramente separados.

**Resolução:** Marca pedido como pronto. Status muda automaticamente. Próximo pedido entra na fila.

**Requisitos revelados:** Visão de cozinha com detalhes completos, observações por item, meio a meio claramente exibido, fluxo de status operacional.

---

### Journey Requirements Summary

| Capacidade | Revelada por |
|------------|-------------|
| Guest Checkout sem cadastro | Jornada 1 |
| Cardápio com fotos, filtros e combos | Jornada 1 |
| Meio a meio com observações por item | Jornadas 1 e 4 |
| Notificações push por status | Jornadas 1 e 2 |
| Avaliação com estrelas e comentário | Jornadas 1 e 2 |
| Tela de rastreamento + botão WhatsApp | Jornada 2 |
| Edição manual de status (manager) | Jornada 2 |
| Dashboard em tempo real com total do dia | Jornada 3 |
| Alertas sonoros de novo pedido | Jornada 3 |
| Analytics por bairro / pizza / cliente | Jornada 3 |
| Relatório diário e por período | Jornada 3 |
| Visão de cozinha com obs. por item | Jornada 4 |

---

## Domain-Specific Requirements

### Technical Constraints

- **Integração com Impressora Térmica:** ao receber um novo pedido confirmado, o sistema deve disparar automaticamente a impressão de **2 vias** em impressora térmica padrão (ESC/POS) conectada ao computador do caixa via USB ou rede local:
  - **Via 1 — Atendente:** número do pedido, data/hora, dados do cliente (nome, telefone, endereço, complemento), forma de pagamento, valor total, troco (se aplicável), itens com quantidades e observações gerais
  - **Via 2 — Cozinha:** número do pedido, itens detalhados (nome, tamanho, metade 1 / metade 2 para pizzas meio a meio, observações por item em destaque), sem dados de pagamento ou endereço
- A impressão deve ocorrer no momento do recebimento do pedido pelo manager (ao aceitar ou automaticamente)
- Deve ser possível reimprimir qualquer via manualmente pelo painel do manager

### Compliance & Privacidade

- **LGPD básica:** dados pessoais do cliente (nome, telefone, endereço) coletados com finalidade explícita de entrega — sem venda ou compartilhamento com terceiros
- Política de privacidade acessível no rodapé do sistema
- Dados de pedidos retidos conforme necessidade operacional do estabelecimento

### Integração de Pagamentos

- Processamento de pagamento ocorre **fora do sistema** (dinheiro/cartão/Pix na entrega ou presencial) — sem gateway de pagamento online no MVP
- Campo "Troco para quanto?" quando forma de pagamento = Dinheiro
- QR Code Pix exibido no checkout para o cliente copiar/escanear (chave Pix configurada pelo manager)

---

## Innovation & Novel Patterns

### Detected Innovation Areas

**1. Print Agent Local — Impressão Silenciosa via Serviço de Background**

A impressão de comandas em web apps de food delivery é tipicamente um ponto de fricção — navegadores não têm acesso nativo a impressoras térmicas ESC/POS. A solução é um **Print Agent local**: um pequeno executável instalado na máquina do caixa, rodando como serviço de background Windows, que conecta ao servidor via WebSocket e, ao receber o evento de novo pedido confirmado, dispara automaticamente a impressão em 2 vias na impressora térmica local — sem nenhuma interação do atendente.

Características técnicas:
- Serviço Windows com auto-start — inicia com o sistema operacional
- Conexão WebSocket em tempo real com o servidor da aplicação
- Comandos ESC/POS compatíveis com impressoras térmicas padrão (USB ou rede local)
- Print queue local — resiliente a quedas momentâneas de conexão ou impressora
- Ícone no system tray com status de conexão e botão de reimpressão
- Instalação única; sem manutenção recorrente

**2. Notificações Push como Produto Central**

Em vez de tratar notificações como feature adicional, o sistema é arquitetado com **transparência de status como experiência central**. Notificações push via browser PWA eliminam a principal fonte de ansiedade no delivery (incerteza sobre o pedido) sem exigir instalação de app nativo.

### Validation Approach

- **Print Agent:** teste de impressão automática ao instalar o serviço; logs de erro acessíveis ao manager; botão de reimpressão manual no painel
- **Notificações push:** validação em Chrome e Safari (iOS/Android) via PWA; tela de rastreamento por URL funciona como fallback independente de notificações

### Risk Mitigation

- Print Agent offline: pedidos ficam na fila local e imprimem quando a conexão/impressora for restabelecida
- Notificações bloqueadas pelo sistema do usuário: tela de rastreamento acessível por link direto funciona como canal alternativo
- Impressora sem papel/offline: alerta visual no painel do manager + reimpressão manual disponível

---

## Web App Specific Requirements

### Project-Type Overview

O Pizza Delivery é uma **Single Page Application (SPA)** com capacidades PWA (Progressive Web App). Toda a experiência do cliente e do manager roda no browser sem reload de página, com instalação opcional no smartphone via "Adicionar à tela inicial". Acesso exclusivo via link direto (WhatsApp, redes sociais) — sem necessidade de SEO ou indexação por buscadores.

### Browser Matrix

| Browser | Plataforma | Suporte |
|---------|-----------|--------|
| Chrome 90+ | Android, Windows, Desktop | ✅ Prioritário |
| Safari 14+ | iOS (iPhone/iPad), macOS | ✅ Prioritário |
| Chrome 90+ | iOS | ✅ Suportado |
| Edge / Firefox modernos | Desktop | ✅ Suportado |
| Browsers legados / IE | Qualquer | ❌ Fora do escopo |

### Responsive Design

- **Mobile-first:** layout projetado para smartphones (320px–430px) como ponto de partida
- **Tablet:** painel do manager otimizado para tablets (768px+) — uso comum atrás do balcão
- **Desktop:** painel do manager e área de relatórios totalmente funcionais em desktop
- Breakpoints: mobile (< 768px), tablet (768px–1024px), desktop (> 1024px)

### Performance Targets

| Métrica | Alvo |
|---------|------|
| First Contentful Paint (cardápio) | < 2s em 4G |
| Time to Interactive (checkout) | < 3s em 4G |
| Atualização do painel do manager | < 500ms via WebSocket |
| Impressão via Print Agent | < 3s após confirmação do pedido |

### SEO Strategy

- **Sem SEO no MVP** — acesso exclusivo via link direto
- Sem necessidade de SSR (Server-Side Rendering) — SPA com Client-Side Rendering é suficiente
- Meta tags básicas (título, descrição, Open Graph) para compartilhamento visual nos links

### Accessibility Level

- Contraste mínimo de cores: WCAG AA
- Labels descritivos em todos os campos de formulário
- Botões com tamanho mínimo de toque de 44×44px (padrão mobile)
- Fonte mínima de 16px no corpo do texto

### Implementation Considerations

- **SPA Framework:** a escolher na fase de arquitetura técnica (sugestão: React ou Vue)
- **PWA:** `manifest.json` + service worker para instalação no smartphone e notificações push
- **State Management:** estado global para carrinho e status de pedido em tempo real
- **WebSocket:** conexão persistente para painel do manager e disparo de notificações
- **Print Agent:** comunicação via WebSocket; API REST como fallback para reimpressão manual

---

## Project Scoping & Phased Development

### MVP Strategy & Philosophy

**MVP Approach:** Experience MVP — entregar a experiência completa do pedido para o cliente e visibilidade operacional mínima para o manager, provando o valor central ("Pediu, chegou!") antes de escalar funcionalidades.

**Resource Requirements:** 1 desenvolvedor full-stack + 1 desenvolvedor para o Print Agent local.

### MVP Feature Set (Fase 1)

**Core User Journeys Supported:** Cliente Guest (pedido do início ao fim) + Manager (receber, gerenciar e imprimir pedidos em tempo real)

**Must-Have Capabilities:**
- Cardápio com filtros, meio a meio e combos
- Guest Checkout (nome, telefone, endereço) — sem cadastro obrigatório
- Rastreamento em tempo real + notificações push por status
- Avaliação com estrelas e comentário
- Taxa de entrega por zona
- Print Agent: impressão automática em 2 vias (atendente + cozinha)
- Painel Manager: pedidos em tempo real + dashboard total do dia
- CRUD de cardápio + analytics básico (rankings, bairros, clientes, tempo médio)
- Relatório diário e por período

### Post-MVP Features

**Fase 2 — Growth:**
Programa de pontos, cupons de desconto, histórico de pedidos com "Pedir novamente", login social (Google), gestão de entregadores, pedido mínimo configurável.

**Fase 3 — Vision:**
Mapa em tempo real do entregador, relatório por entregador, mapa de calor de bairros, comparação de períodos, exportação PDF/Excel.

### Risk Mitigation Strategy

- **Técnico — Print Agent:** desenvolver em paralelo com a web app; fallback de reimpressão manual antes do go-live
- **Técnico — WebSocket em pico:** usar biblioteca battle-tested (Socket.IO); testar múltiplas conexões simultâneas
- **Adoção — Guest Checkout:** formulário com mínimo de campos; testes de usabilidade antes do lançamento público
- **Scope creep:** MVP freeze — qualquer nova funcionalidade entra na Fase 2 após validação

---

## Functional Requirements

### Cardápio e Descoberta de Produtos

- **FR01:** Cliente pode visualizar o cardápio com fotos, nome, ingredientes e preço de cada item
- **FR02:** Cliente pode filtrar o cardápio por categoria (Tradicional, Especial, Premium, Doce)
- **FR03:** Cliente pode filtrar o cardápio por tamanho (Broto, Média, Grande, Família)
- **FR04:** Cliente pode buscar pizzas por nome
- **FR05:** Cliente pode visualizar badges de destaque nos itens (Mais Pedido, Novidade, Promoção)
- **FR06:** Cliente pode visualizar o cardápio de bebidas por categoria com foto e preço
- **FR07:** Cliente pode visualizar e selecionar combos (pizza + bebida com desconto automático)

### Montagem do Pedido e Carrinho

- **FR08:** Cliente pode adicionar pizzas inteiras ou meio a meio (dois sabores na mesma pizza) ao carrinho
- **FR09:** Cliente pode adicionar bebidas ao carrinho
- **FR10:** Cliente pode adicionar observações por item (ex: "sem cebola nesta pizza")
- **FR11:** Cliente pode alterar quantidade ou remover itens do carrinho
- **FR12:** Cliente pode visualizar resumo do pedido com subtotal por item e total geral
- **FR13:** Cliente pode visualizar estimativa de taxa de entrega com base no endereço informado

### Checkout e Finalização

- **FR14:** Cliente pode finalizar pedido como guest informando apenas nome, telefone e endereço — sem cadastro obrigatório
- **FR15:** Cliente pode escolher forma de pagamento: Dinheiro, Cartão de Crédito, Cartão de Débito ou Pix
- **FR16:** Cliente pode informar o valor para troco quando a forma de pagamento for Dinheiro
- **FR18:** Cliente pode revisar o pedido completo antes de confirmar
- **FR19:** Sistema gera número único de pedido após a confirmação

### Rastreamento e Notificações

- **FR20:** Cliente pode acompanhar o status do pedido em tempo real na tela de rastreamento, acessível por link direto
- **FR21:** Sistema envia notificação push ao cliente a cada mudança de status: Recebido → Em Preparo → Saiu para Entrega → Entregue
- **FR21:** Cliente pode acompanhar o status do pedido em tempo real na tela de rastreamento, acessível por link direto
- **FR22:** Sistema envia notificação push ao cliente a cada mudança de status: Recebido → Em Preparo → Saiu para Entrega → Entregue
- **FR23:** Cliente pode avaliar o pedido com estrelas (1 a 5) e comentário após a entrega

### Conta do Cliente (Opcional)

- **FR24:** Cliente pode criar conta com nome, e-mail, telefone e senha
- **FR25:** Cliente cadastrado pode fazer login e acessar histórico de pedidos
- **FR26:** Cliente cadastrado pode salvar e gerenciar endereços de entrega

### Manager — Gestão de Pedidos

- **FR27:** Manager pode visualizar todos os pedidos em tempo real em painel organizado por status
- **FR28:** Manager recebe alerta sonoro e visual ao receber novo pedido
- **FR29:** Manager pode aceitar, recusar ou alterar o status de qualquer pedido manualmente
- **FR30:** Manager pode cancelar um pedido, selecionando um motivo predefinido (ex: "Cliente cancelou", "Problema na cozinha", "Endereço inválido").
- **FR31:** Manager pode visualizar detalhes completos de cada pedido (itens, meio a meio, observações, endereço, pagamento, tipo de entrega)
- **FR32:** Manager pode visualizar tempo decorrido desde a chegada de cada pedido
- **FR33:** Sistema imprime automaticamente a comanda em 2 vias via Print Agent ao receber novo pedido confirmado
- **FR34:** Manager pode reimprimir qualquer via manualmente pelo painel

### Manager — Gestão do Cardápio e Configurações

- **FR33:** Manager pode criar, editar e excluir pizzas (com foto, ingredientes, categorias e preços por tamanho)
- **FR34:** Manager pode ativar ou desativar itens do cardápio sem excluí-los
- **FR35:** Manager pode criar, editar e excluir bebidas
- **FR36:** Manager pode criar e gerenciar combos (pizza + bebida com desconto)
- **FR37:** Manager pode configurar taxa de entrega por zona ou bairro

### Manager — Dashboard, Analytics e Relatórios

- **FR39:** Manager pode visualizar dashboard em tempo real com total de pedidos do dia e status de cada um
- **FR40:** Manager pode visualizar ranking de pizzas mais pedidas por período
- **FR41:** Manager pode visualizar bairros com maior volume de pedidos por período
- **FR42:** Manager pode visualizar clientes com maior frequência de pedidos
- **FR43:** Manager pode visualizar tempo médio de produção por pizza e identificar pedidos fora do padrão
- **FR44:** Manager pode gerar relatório de pedidos filtrado por período (diário, semanal, mensal, customizado)
- **FR45:** Manager pode visualizar receita total, ticket médio e volume de pedidos no relatório

### Print Agent (Serviço Local)

- **FR46:** Print Agent pode ser instalado como serviço de background na máquina do caixa (Windows)
- **FR47:** Print Agent conecta ao servidor via WebSocket e recebe eventos de novos pedidos em tempo real
- **FR48:** Print Agent envia comandos ESC/POS para impressora térmica local ao receber evento de novo pedido
- **FR49:** Print Agent exibe status de conexão e permite reimpressão manual via ícone no system tray

---

## Non-Functional Requirements

### Performance

- Cardápio carrega em menos de **2 segundos** em rede 4G
- Checkout completa em menos de **3 segundos** em rede 4G
- Painel do manager atualiza em menos de **500ms** via WebSocket ao receber novo pedido
- Print Agent imprime a comanda em menos de **3 segundos** após evento de confirmação
- Sistema suporta mínimo de **50 conexões WebSocket simultâneas** sem degradação perceptível

### Security

- Toda comunicação cliente-servidor usa **HTTPS/TLS**
- Dados pessoais do cliente (nome, telefone, endereço) armazenados com acesso restrito
- Área Manager protegida por autenticação obrigatória — sem acesso sem login válido
- Tokens de sessão expiram após período de inatividade configurável
- Logs de auditoria das ações do manager (alterações de status, edições de cardápio)

### Reliability

- Sistema disponível **99,5% do tempo nos horários de pico** (sextas, sábados e domingos, 18h–23h)
- Print Agent com **fila local persistente** — pedidos são impressos quando a conexão for restaurada, sem perda
- Painel do manager reconecta ao WebSocket automaticamente após falha, sem intervenção do usuário
- Tela de rastreamento por URL direto funciona como fallback independente de notificações push

### Accessibility

- Contraste de cores mínimo **WCAG AA** em toda a interface
- Todos os campos de formulário com **labels descritivos** para leitores de tela
- Elementos interativos com tamanho mínimo de toque de **44×44px** (padrão mobile)
- Fonte mínima de **16px** no corpo do texto

### Integration

- Print Agent integra com impressoras térmicas padrão **ESC/POS** via USB ou rede local
- **WebSocket (Socket.IO)** como protocolo de comunicação em tempo real entre Print Agent e servidor
- API REST exposta para reimpressão manual e consulta de status de pedidos pelo Print Agent

