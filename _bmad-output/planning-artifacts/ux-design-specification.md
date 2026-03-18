---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
inputDocuments:
  - _bmad-output/planning-artifacts/prd.md
  - _bmad-output/planning-artifacts/architecture.md
---

# UX Design Specification pizza-delivery

**Author:** tropa
**Date:** 2026-03-08

---

## Executive Summary

### Project Vision

O **Pizza Delivery** é uma PWA (Progressive Web App) mobile-first para pedidos de pizza online, operando com dois perfis distintos: o **Cliente**, que faz pedidos pelo celular de forma rápida e sem burocracia, e o **Manager**, que opera o negócio em tempo real pelo tablet ou desktop.

O diferencial central do produto é a **transparência total**: cada mudança de status do pedido (Recebido → Em Preparo → Saiu para Entrega → Entregue) gera uma notificação imediata ao cliente, eliminando a principal fonte de ansiedade no delivery online — a incerteza de "meu pedido foi recebido?".

Lema operacional: **"Pediu, chegou!"**

### Target Users

| Persona | Perfil | Contexto de Uso |
|---|---|---|
| **Marcos** (Cliente Guest) | 42 anos, pedreiro, baixa familiaridade com apps | Celular, sexta à noite, quer algo simples e rápido — menos de 3 minutos para finalizar o pedido |
| **Ana** (Cliente Frequente) | 35 anos, cliente recorrente | Celular, acompanha status ativamente, usa tela de rastreamento como canal de confiança |
| **Dona Cida** (Manager) | 55 anos, dona da pizzaria | Tablet atrás do balcão, sábado à noite com 8+ pedidos simultâneos, precisa de clareza e agilidade |
| **Pedro** (Atendente/Cozinha) | 22 anos, trabalha na cozinha | Tela da cozinha, visualiza fila de pedidos em ordem de chegada com detalhes claros |

### Key Design Challenges

1. **Simplicidade radical para usuários com baixa familiaridade tecnológica** — o cliente Guest (Marcos) precisa completar um pedido em menos de 3 minutos sem errar, em qualquer celular Android ou iOS.
2. **Seletor de meio a meio** — escolher dois sabores para uma pizza é uma interação complexa e exclusiva do domínio pizzaria; precisa ser visualmente clara e intuitiva sem treinamento.
3. **Painel do Manager em pico de movimento** — informação densa (8+ pedidos simultâneos) com necessidade de ação rápida, alertas urgentes e status visualmente hierarquizado.
4. **O momento de confiança pós-pedido** — o instante imediato após confirmar o pedido é o mais crítico: o cliente precisa sentir certeza imediata de que o pedido foi recebido (notificação + tela de confirmação).

### Design Opportunities

1. **Cardápio visual como motor de conversão** — fotos apetitosas em destaque, badges (Mais Pedido, Novidade, Promoção) e combos visíveis impulsionam o ticket médio.
2. **Tela de rastreamento como produto, não fallback** — link direto por UUID é o canal principal de acompanhamento; design rico com stepper de status cria experiência premium mesmo sem notificações.
3. **Hierarquia de urgência no painel Manager** — tempo decorrido por pedido como gatilho visual progressivo (ex: card muda de cor conforme o tempo passa) permite priorização instantânea.
4. **Combos com desconto automático visível** — apresentar o desconto aplicado em tempo real incentiva pedidos de maior valor sem configuração manual pelo cliente.

---

## Core User Experience

### Defining Experience

A **ação central do cliente** é: montar e confirmar um pedido em menos de 3 minutos. Todo o design do fluxo do cliente é construído para que esse caminho seja absolutamente sem atrito — sem cadastro, sem etapas desnecessárias, sem dúvidas.

A **ação central do manager** é: visualizar e reagir a novos pedidos em segundos. O painel é construído para ação rápida, não para contemplação — alerta sonoro + visual, aceitar com um toque, status claro de cada pedido.

### Platform Strategy

| Aspecto | Decisão |
|---|---|
| **Plataforma** | PWA — instalável via browser, sem app nativo |
| **Input primário** | Touch (smartphones Android/iOS) para o cliente; Touch + mouse para o manager |
| **Breakpoints** | Mobile < 768px (cliente), Tablet 768–1024px (manager), Desktop > 1024px (relatórios) |
| **Offline** | Tela de rastreamento via URL funciona como fallback; Print Agent com fila local offline |
| **Capacidades nativas** | Push Notifications via Web Push API + FCM; instalação via manifest.webmanifest |

### Effortless Interactions

1. **Navegar e filtrar o cardápio** — scroll natural, filtros visíveis sem busca, fotos grandes e apetitosas
2. **Adicionar item ao carrinho** — um toque no botão de acréscimo; sem modais desnecessários
3. **Preencher o formulário guest** — 3 campos apenas (nome, telefone, endereço), teclado correto por campo, sem validações agressivas mid-input
4. **Receber confirmação pós-pedido** — tela clara e tranquilizadora aparece imediatamente após confirmar; nenhuma dúvida sobre o status
5. **Manager aceitar novo pedido** — alerta sonoro + card visual em destaque, aceitar com um toque

### Critical Success Moments

| Momento | Por que é crítico |
|---|---|
| **Tela "Pedido confirmado!"** | Elimina ansiedade; o cliente precisa sentir certeza imediata — é o momento de maior tensão |
| **Primeira notificação push recebida** | Transforma o estado de "não sei o que acontece" para "estou no controle" |
| **Manager recebe primeiro pedido** | Valida a confiança no sistema; deve ser infalível — alerta claro, informação completa |
| **Seleção do meio a meio** | Se for confuso, o cliente abandona — é o maior ponto de atrito único em toda a jornada |
| **Pizza entregue + avaliação** | Fecha o loop; avaliação fácil (estrelas + comentário opcional) aumenta taxa de resposta |

### Experience Principles

1. **"Zero dúvida"** — em cada tela, o usuário sabe exatamente o que aconteceu e o que fazer a seguir
2. **"Menos esforço, mais resultado"** — cada passo desnecessário é eliminado; o caminho principal é sempre o mais curto
3. **"Transparência em tempo real"** — o cliente nunca fica no escuro; o manager nunca age às cegas
4. **"Mobile-first, tablet-ready"** — cliente no celular, manager no tablet — cada superfície otimizada para seu contexto
5. **"Confiança através da velocidade"** — resposta imediata do sistema (confirmações, alertas, atualizações) cria confiança

---

## Desired Emotional Response

### Primary Emotional Goals

**Para o Cliente:**
Sentir **alívio e confiança** instantes após confirmar o pedido, seguido de **satisfação** a cada atualização de status. Ao final: **prazer** e vontade de voltar a pedir.

**Para o Manager:**
Sentir **controle total** do que está acontecendo em tempo real, e **orgulho operacional** ao ver os números do dia crescendo durante o serviço.

### Emotional Journey Mapping

| Momento da Jornada | Emoção Desejada | Emoção a Evitar |
|---|---|---|
| Abertura do cardápio | Apetite, curiosidade, vontade de explorar | Confusão, sobrecarga visual |
| Seleção de itens / meio a meio | Controle, facilidade, pequena diversão | Frustração, dúvida |
| Preenchimento do checkout (guest) | Rapidez, simplicidade | Ansiedade, sensação de invasividade |
| Tela "Pedido confirmado!" | **Alívio imediato**, certeza, tranquilidade | Incerteza, silêncio, dúvida |
| Notificação push recebida | Agradável surpresa, sensação de cuidado | Intrusividade, spam |
| Rastreamento de status | Paciência confortável, controle | Ansiedade, "vai demorar muito?" |
| Avaliação pós-entrega | Gratidão, vontade genuina de dar feedback | Obrigação, formulário pesado |
| Manager recebe novo pedido | **Urgência positiva**, prontidão, controle | Pânico, perda de informação |
| Manager vê dashboard do dia | Satisfação, orgulho, clareza | Sobrecarga, números sem contexto |

### Micro-Emotions

- **Confiança vs. Ceticismo** — cada notificação de status reforça ou destrói a aposta do cliente de que o pedido chegará
- **Controle vs. Ansiedade** — a tela de rastreamento transforma passividade em agência; o cliente sente que pode acompanhar a qualquer momento
- **Rapidez vs. Fricção** — cada segundo extra no checkout cria atrito; cada segundo economizado cria deleite
- **Clareza vs. Sobrecarga** — painel do manager com informação demais é tão ruim quanto informação de menos

### Design Implications

| Emoção | Decisão de UX |
|---|---|
| **Alívio pós-confirmação** | Tela de confirmação com ícone grande ✅, cor quente (laranja/verde), número do pedido em destaque, mensagem acolhedora |
| **Curiosidade no cardápio** | Fotos em alta qualidade, scroll fluido, badges visíveis, combos em card especial com desconto destacado |
| **Controle no rastreamento** | Stepper com etapas claras, tempo estimado visível, último update com timestamp legível |
| **Urgência positiva (Manager)** | Alerta sonoro + card de novo pedido com borda colorida pulsante; tempo decorrido em vermelho após 15 min |
| **Simplicidade no checkout** | Campos mínimos, sem validações agressivas mid-input, botão CTA grande e único |
| **Satisfação na avaliação** | Estrelas grandes com toque direto, comentário opcional (não obrigatório), feedback de "obrigado!" imediato |

### Emotional Design Principles

1. **Tranquilizar antes de informar** — o design responde emocionalmente antes de dar detalhes técnicos
2. **Urgência sem ansiedade** — alertas no painel do manager são fortes mas controlados; nunca parecem alarme de incêndio
3. **Cada transição é uma recompensa** — mudanças de status são celebradas visualmente (animação, cor, ícone), não apenas textuais
4. **Silêncio é inimigo** — jamais deixar o usuário sem feedback após uma ação; loading states e confirmações são obrigatórios

---

## UX Pattern Analysis & Inspiration

### Inspiring Products Analysis

**iFood** — referência primária do mercado brasileiro de food-delivery
- ✅ Cardápio visual com fotos grandes e filtros por categoria — comprovado para usuários de baixa familiaridade tecnológica
- ✅ Tela de rastreamento com stepper de status — cria confiança; nossa versão MVP usa stepper sem mapa
- ✅ Histórico de pedidos com "Pedir de novo" — referência para features pós-MVP
- ⚠️ Login obrigatório antes do cardápio — anti-padrão a evitar; nosso diferencial é o Guest Checkout irrestrito

**WhatsApp** — familiaridade máxima para usuários brasileiros de todas as faixas etárias
- ✅ Status de mensagem com ícones visuais (✓✓ azul) — inspira nosso stepper de status do pedido
- ✅ Notificações claras, não-intrusivas, com conteúdo útil — referência para o tom e conteúdo das push notifications
- ✅ Formulários mínimos, sem fricção — referência para o checkout guest

**Nubank / Mercado Pago** — referência em confirmação celebratória e feedback imediato
- ✅ Tela de confirmação com animação e cor em destaque — inspira nossa tela "Pedido confirmado!"
- ✅ Feedback imediato obrigatório em cada etapa — inspira os loading states e confirmações

### Transferable UX Patterns

**Navegação:**
- Bottom tab bar no app cliente (Cardápio / Carrinho / Meus Pedidos) — familiar para usuários mobile brasileiros, elimina necessidade de hamburguer menu
- Cards de pedido em lista organizada por status no painel manager — clareza operacional imediata

**Interação:**
- Stepper de status horizontal com ícones por etapa — linear, imediatamente compreensível sem instrução
- Floating cart button que aparece ao adicionar o primeiro item — reduz fricção de navegação ao carrinho
- Seletor de meio a meio em 2 passos sequenciais: (1) escolhe metade 1 → (2) escolhe metade 2 — evita sobrecarga cognitiva
- Time elapsed com cor progressiva (verde → amarelo → vermelho) no painel manager

**Visual:**
- Foto grande como hero do card de produto — apetitosa, mobile-first
- Badge de quantidade no ícone do carrinho — universal e imediatamente reconhecível
- Borda colorida pulsante em cards de novo pedido para o manager — urgência sem alarme

### Anti-Patterns to Avoid

| Anti-Padrão | Por que Evitar |
|---|---|
| Login obrigatório antes de ver o cardápio | Mata conversão; Guest Checkout é o diferencial central |
| Modal de confirmação "Tem certeza?" em ações óbvias | Adiciona fricção desnecessária |
| Checkout em múltiplas páginas | Aumenta abandono; tudo em uma tela scrollável |
| Notificações push sem conteúdo específico ("seu pedido foi atualizado") | Usuário desativa push notifications |
| Painel manager com refresh manual | Destrói a proposta de valor do tempo real |
| Seletor de meio a meio em dropdown único | Confuso; duas etapas visuais distintas é superior |

### Design Inspiration Strategy

**Adotar diretamente:**
- Stepper de status estilo iFood/WhatsApp
- Bottom navigation para o cliente mobile
- Floating cart button com badge de quantidade
- Tela de confirmação celebratória inspirada no Nubank

**Adaptar para o contexto:**
- Cards de pedido do iFood → painel Manager com urgência temporal (cores progressivas por tempo decorrido)

**Criar do zero (diferencial próprio):**
- Seletor de meio a meio — UX proprietária, 2 passos sequenciais com preview visual da pizza
- Painel de cozinha — tela específica não comum nos apps; inspirado em KDS (Kitchen Display Systems)

---

## Design System Foundation

### Design System Choice

**Abordagem:** Themeable System — **PrimeVue 4** como biblioteca de componentes + **CSS puro com variáveis CSS** para estilos customizados.

Esta é a abordagem de balanço ideal entre velocidade de desenvolvimento e controle visual único: componentes ricos e acessíveis prontos para o painel manager, com total liberdade para a identidade visual do produto via design tokens.

### Rationale for Selection

| Fator | PrimeVue 4 + CSS Puro |
|---|---|
| **Velocidade** | ✅ Componentes prontos: DataTable, Calendar, Badge, Toast, Steps, Dialog |
| **Customização** | ✅ Sistema de temas via CSS variables — identidade visual própria sem reescrever componentes |
| **Vue 3 nativo** | ✅ Integração nativa com Composition API + TypeScript |
| **Richness para manager** | ✅ DataTable, Chart, Badge, Steps — exatamente o que o painel precisa |
| **Mobile-first** | ✅ Todos os componentes responsivos por padrão |
| **Acessibilidade** | ✅ WCAG AA compliance nativa |
| **Performance** | ✅ Import seletivo por componente — não carrega a biblioteca inteira |

### Implementation Approach

Camadas de estilo em ordem de cascata:
1. **PrimeVue 4** — base: componentes ricos, acessíveis e responsivos
2. **CSS Variables (design tokens)** — cores, tipografia, espaçamento, bordas
3. **CSS puro por componente** — layouts customizados, animações, ajustes de tela específicos

Sem TailwindCSS — decisão da arquitetura; CSS puro + variáveis para controle total.

### Customization Strategy

**Design Tokens principais (a detalhar no Step 8 — Visual Foundation):**
- Paleta: laranja quente como cor primária (identidade pizza), com tons complementares
- Tipografia: Google Font a escolher — priorizar legibilidade em mobile
- Espaçamento: grid de 8px como unidade base
- Status colors: verde (entregue), laranja (em preparo), vermelho (urgente/cancelado), cinza (recebido)

**Componentes PrimeVue em uso direto:**
`DataTable` · `Badge` · `Toast` · `Dialog` · `Calendar` · `ProgressSpinner` · `Steps` · `Chart`

**Componentes custom a criar:**
`ProductCard` · `HalfAndHalfSelector` · `OrderStatusStepper` · `OrderCard` (manager) · `CartSummary` · `KitchenOrderCard`

---

## Core Interaction — Defining Experience

### Defining Experience

> **pizza-delivery:** _"Montar e confirmar um pedido de pizza em 3 minutos — e saber imediatamente que chegou."_

A experiência definidora é o **momento do "Pedido Confirmado!"** — tudo antes prepara esse momento, tudo depois o confirma. É o instante de alívio que elimina a principal ansiedade do delivery: "meu pedido foi recebido?"

### User Mental Model

**Como o cliente resolve hoje:**
- Liga para a pizzaria → espera na fila → não sabe se anotou certo → fica na dúvida
- Ou usa iFood/Rappi → cadastro longo → taxa alta → sem personalização da pizzaria local

**Expectativa com o pizza-delivery:**
> _"É igual ligar, mas sem precisar ligar — e eu sei o que tá acontecendo."_

**Pontos de confusão em apps similares a evitar:**
- Login obrigatório antes de ver o cardápio
- Processo de meio a meio não intuitivo
- Silêncio após confirmar — sem feedback claro do recebimento

### Success Criteria

| Critério | Meta |
|---|---|
| Tempo cardápio → confirmação | < 3 minutos |
| Campos no formulário guest | Máximo 4 (nome, telefone, endereço, complemento) |
| Feedback após confirmar | < 2s para tela de confirmação aparecer |
| Taxa de avaliações preenchidas | > 30% dos pedidos (meta 3 meses) |

### Novel UX Patterns

| Interação | Tipo | Abordagem |
|---|---|---|
| Cardápio, carrinho, checkout | **Estabelecido** | Adotar padrão iFood — sem curva de aprendizado |
| Stepper de rastreamento | **Estabelecido** | Padrão iFood/WhatsApp — linear, visual, claro |
| Tela de confirmação celebratória | **Estabelecido** | Inspirado Nubank/Mercado Pago |
| **Seletor de meio a meio** | **Novel** | 2 passos sequenciais com preview visual da pizza |
| **Painel de Cozinha (KDS)** | **Novel** | Lista de pedidos em fila com observações em destaque |

### Experience Mechanics

**1. Iniciação — Abertura do Cardápio**
- Usuário abre link direto (WhatsApp/redes); vê cardápio com fotos grandes imediatamente — sem login ou boas-vindas

**2. Interação — Montagem do Pedido**
- Toca no produto → modal com foto, ingredientes e botão "Adicionar"
- Pizza meio a meio: Passo 1 (escolhe sabor A) → Passo 2 (escolhe sabor B) → Preview visual da pizza dividida + confirmação
- Floating cart button aparece ao adicionar o primeiro item com badge de quantidade

**3. Checkout — Uma Tela, Sem Fricção**
- Dados do cliente: nome, telefone (teclado numérico automático), endereço, complemento
- Forma de pagamento: Dinheiro / Crédito / Débito / Pix
- Campo troco aparece apenas quando Dinheiro é selecionado
- Botão CTA único e grande: "Confirmar Pedido"

**4. Momento Crítico — Confirmação**
- Tela de confirmação: ícone ✅ animado, cor laranja quente, "Pedido #1042 recebido!", link para rastreamento
- Push notification em < 10s (se permitida): "🍕 Seu pedido foi recebido e está sendo preparado!"

**5. Acompanhamento — Loop Fechado**
- Stepper horizontal: Recebido → Em Preparo → Saiu para Entrega → Entregue
- Notificação push a cada mudança de etapa
- Após entrega: prompt de avaliação com estrelas (não bloqueante, pode ignorar)

---

## Visual Design Foundation

### Color System

Paleta baseada em **laranja-vermelho quente** como cor central — evoca pizza, calor e apetite. Estratégia dual: interface do cliente em tema claro/quente (apetitoso); painel do manager em fundo escuro (foco operacional).

| Token CSS | Valor | Uso |
|---|---|---|
| `--color-primary` | `#E8410A` | CTAs, destaques, botão "Confirmar Pedido" |
| `--color-primary-dark` | `#BF3508` | Hover, pressed states |
| `--color-primary-light` | `#FFF0EB` | Backgrounds dos cards de produto |
| `--color-secondary` | `#FFC107` | Badges de destaque, estrelas de avaliação |
| `--color-surface` | `#FAFAFA` | Background das telas do cliente |
| `--color-surface-dark` | `#1A1A2E` | Background do painel manager |
| `--color-success` | `#22C55E` | Status "Entregue", confirmação |
| `--color-warning` | `#F59E0B` | Status "Em Preparo", pedidos 10–20min |
| `--color-danger` | `#EF4444` | Status urgente (> 20min), cancelado |
| `--color-text` | `#111827` | Texto principal |
| `--color-muted` | `#6B7280` | Textos secundários, placeholders |
| `--color-border` | `#E5E7EB` | Divisores, bordas de card |

### Typography System

**Fonte:** Inter (Google Fonts) — moderna, legível, otimizada para mobile

| Token CSS | Valor | Uso |
|---|---|---|
| `--font-size-xs` | `12px` | Labels, timestamps |
| `--font-size-sm` | `14px` | Textos secundários, badges |
| `--font-size-base` | `16px` | Corpo do texto (mínimo WCAG) |
| `--font-size-lg` | `18px` | Títulos de seção |
| `--font-size-xl` | `24px` | Títulos de tela |
| `--font-size-2xl` | `32px` | Número do pedido na confirmação |
| `--font-weight-regular` | `400` | Corpo do texto |
| `--font-weight-medium` | `500` | Destaques inline |
| `--font-weight-bold` | `700` | Títulos, CTAs, preços |
| `--line-height-base` | `1.5` | Corpo do texto |

### Spacing & Layout Foundation

**Grid base:** 8px. Layout: coluna única mobile-first → 2 colunas tablet → painel completo desktop.

| Token CSS | Valor | Uso |
|---|---|---|
| `--spacing-1` | `8px` | Espaçamento mínimo |
| `--spacing-2` | `16px` | Padding interno de cards |
| `--spacing-3` | `24px` | Margem entre seções |
| `--spacing-4` | `32px` | Padding de telas |
| `--border-radius-sm` | `8px` | Inputs, badges |
| `--border-radius-md` | `12px` | Cards de produto |
| `--border-radius-lg` | `16px` | Modais, bottom sheets |
| `--shadow-card` | `0 2px 8px rgba(0,0,0,0.08)` | Cards flutuantes |
| `--shadow-float` | `0 4px 16px rgba(0,0,0,0.16)` | Cart button, Toast |

### Accessibility Considerations

- Contraste mínimo WCAG AA: `#E8410A` sobre branco = ratio **4.6:1** ✅
- Fonte mínima 16px no corpo do texto ✅
- Touch targets mínimos 44×44px em todos os elementos interativos ✅
- Focus states visíveis (outline) em todos os elementos interativos ✅
- Labels descritivos em todos os campos de formulário ✅

---

## Domain Rules — UX Decisions (Validated by Stakeholder)

Regras definidas e validadas pelo stakeholder durante o Step 9:

### Regras de Sabores por Tamanho de Pizza

| Tamanho | Sabores | Tipo de Seleção |
|---|---|---|
| **Grande** | **2 sabores** | Meio a Meio (2 passos sequenciais) |
| **Média** | **1 sabor** | Seleção única (lista simples) |
| **Pequena** | **1 sabor** | Seleção única (lista simples) |

### Regra de Preço — Meio a Meio

O preço cobrado é o **maior valor** entre os dois sabores. Ex: Calabresa (R$ 42,90) + 4 Queijos (R$ 48,90) → cobrado **R$ 48,90**.

### Fluxo de Pedido (Sequência Validada)

```
Cardápio
  → [Para cada item:]
      → Se Grande: Passo 1 (sabor A) → Passo 2 (sabor B) + Campo Obs
      → Se Média/Pequena: Seleção única + Campo Obs
      → Tela de Acompanhamentos (bebidas/extras) — pode pular
  → Carrinho → Checkout → Confirmação → Rastreamento → Avaliação
```

### Tela de Acompanhamentos

- Aparece após a seleção de sabores de cada item com acompanhamentos configurados
- Permite escolher até **N itens por grupo** (bebidas, bordas, extras — configurável pelo manager)
- Sempre tem botão **"Pular"** — nunca bloqueia o fluxo
- Em combos com refri incluso: apresenta apenas a seleção de **qual** refrigerante

### Campo de Observação

- Campo de texto livre, **opcional**, por item do pedido
- Exemplos: "sem cebola", "bem passada", "borda recheada"
- Exibido em destaque no card do Manager, detalhe do pedido e impressão do comprovante (Print Agent)

### Fluxo de Combo com Múltiplas Pizzas

Percorre **sequencialmente** cada componente do combo:
1. Sabor(es) da Pizza Grande (meio a meio, 2 passos) + Obs
2. Acompanhamento da Pizza Grande (opcional)
3. Sabor da Pizza Média (1 sabor) + Obs
4. Seleção do refrigerante incluso no combo
5. Carrinho com resumo completo de todos os componentes

### Checkout e Identificação de Cliente

- O campo principal de identificação do cliente é o **Telefone**. Ele figura como primeiro campo de dados.
- Ao digitar o telefone, o sistema busca localmente (via `localStorage` do navegador do cliente) se já existe histórico de pedido.
- Caso encontrado, o **Nome** e os dados de **Endereço** são preenchidos automaticamente, acelerando o fluxo de "one-click checkout" para usuários recorrentes não autenticados no servidor.

### Opções de Entrega e Taxas

O usuário pode alternar entre duas opções no checkout:
- **Receber no endereço**:
  - Exibe os campos de cadastro de endereço (rua, número, complemento).
  - Soma a Taxa de Entrega padrão ao pedido.
  - Exibe um Tempo Médio de Espera estimado de **30 a 45 minutos**.
- **Retirada**:
  - Oculta os campos de endereço de entrega.
  - Oculta/Isenta a Taxa de Entrega do total do pedido.
  - Exibe um Tempo Médio de Espera menor, estimado em **15 a 20 minutos**.

### Cancelamento de Pedido pelo Manager

- O atendente (Manager) pode cancelar pedidos `NOVOS` ou `EM PREPARO`, para lidar com solicitações pós-compra do cliente (ex: demora) ou indisponibilidade de insumos.
- O cancelamento abre um modal que obriga a seleção ou inserção de um **Motivo do Cancelamento**.
- Os motivos auxiliam em métricas posteriores. Opções propostas na interface:
  - "Demora na entrega"
  - "Sabor diferente do que foi pedido"
  - "Pizza queimada"
  - "Outro motivo..." (permite detalhamento em texto livre)

---

## Design Direction Decision

### Direções Exploradas

Foram geradas e exploradas 7 direções visuais interativas no arquivo `ux-design-directions.html`:

| ID | Tela | Tipo |
|---|---|---|
| A | Cardápio — fotos grandes, filtros por chips, floating cart | Padrão estabelecido |
| B | Checkout Guest — uma tela, campos mínimos, CTA único | Padrão estabelecido |
| C | Painel Manager — dark mode operacional, kanban, tempo com cor | Dark mode operacional |
| D | Rastreamento — stepper + tela de avaliação pós-entrega | Padrão estabelecido |
| E | Meio a Meio — 2 passos sequenciais, preview visual, campo obs | **UX proprietária** |
| F | Acompanhamentos — checkboxes visuais, grupos, botão Pular | **UX proprietária** |
| G | Fluxo Combo — diagrama de 7 passos sequenciais por componente | **UX proprietária** |

### Direção Escolhida

**Todas as 7 direções foram aprovadas** — cada uma cobre uma tela específica do produto sem sobreposição.

### Design Rationale

- **Cliente usa tema claro/quente** (laranja `#E8410A` sobre fundo `#FAFAFA`) — evoca pizza e apetite
- **Manager usa dark mode** (fundo `#1A1A2E`) — foco operacional, leitura rápida no balcão
- **Inovação nas telas proprietárias** (E, F, G) — onde não há padrão de mercado consolidado
- **Familiaridade nas telas estabelecidas** (A, B, D) — reduz curva de aprendizado, aumenta conversão

### Implementation Approach

- **Componentes PrimeVue 4**: base para inputs, buttons, dropdowns, modals no checkout e manager
- **CSS Variables puras**: aplicação dos tokens de design (cores, tipografia, spacing)
- **Componentes custom Vue 3**: `ProductCard`, `HalfAndHalfSelector`, `AccompanimentPicker`, `OrderStatusStepper`, `OrderCard` (manager), `KitchenOrderCard`

---

## User Journey Flows

### Jornada 1 — Cliente Faz Pedido Simples (Guest)

Fluxo mais crítico — representa a "defining experience" do produto. Meta: < 3 minutos do cardápio à confirmação.

```mermaid
flowchart TD
    A([Abre link da pizzaria]) --> B[Cardápio — scroll e filtros]
    B --> C{Tamanho da pizza?}
    C -- Grande --> D[Passo 1: escolhe sabor A]
    D --> E[Passo 2: escolhe sabor B + Campo Obs]
    C -- Média ou Pequena --> F[Seleciona 1 sabor + Campo Obs]
    E --> G{Tem acompanhamento?}
    F --> G
    G -- Sim --> H[Tela de Acompanhamentos — pode pular]
    G -- Não --> I{Quer mais itens?}
    H --> I
    I -- Sim --> B
    I -- Não --> J[Carrinho — resumo]
    J --> K[Checkout: nome + tel + endereço + pagamento]
    K --> L[Confirmar Pedido]
    L --> M[✅ Pedido Confirmado! – tela celebratória]
    M --> N[Push notification enviada em menos de 10s]
    N --> O[Rastreamento de status]
    O --> P{Status muda?}
    P -- Sim --> Q[Nova notificação push]
    Q --> O
    P -- Entregue --> R[Tela de Avaliação por estrelas]
    R --> S([Fim — pedido concluído])
```

### Jornada 2 — Cliente Faz Pedido de Combo com Múltiplas Pizzas

```mermaid
flowchart TD
    A([Cardápio]) --> B[Seleciona Combo Família]
    B --> C[Modal: itens incluídos + preço]
    C --> D[Montar Combo]
    D --> E[Pizza Grande — Passo 1: sabor A]
    E --> F[Pizza Grande — Passo 2: sabor B + Obs]
    F --> G[Acompanhamentos da Pizza Grande]
    G --> H[Pizza Média — 1 sabor + Obs]
    H --> I[Seleciona refrigerante incluso no combo]
    I --> J[Carrinho — resumo completo com todos os componentes]
    J --> K[Checkout]
    K --> L([Confirmação → Rastreamento])
```

### Jornada 3 — Manager Opera Pedidos em Tempo Real

```mermaid
flowchart TD
    A([Painel Manager aberto]) --> B{Novo pedido chega?}
    B -- Sim --> C[Alerta sonoro + card pulsante borda laranja]
    C --> D[Manager lê itens e observações em destaque]
    D --> E[Aceitar pedido]
    E --> F[Status muda para Em Preparo]
    F --> G[Notificação push enviada ao cliente]
    G --> H{Pedido pronto?}
    H -- Sim --> I[Avançar para Saiu para Entrega]
    I --> J[Notificação push enviada ao cliente]
    J --> K{Confirmação de entrega?}
    K -- Sim --> L[Marcar como Entregue]
    L --> M([Pedido arquivado - visível no Histórico])
    B -- Timer maior que 20min sem aceitar --> N[Card muda para vermelho urgente]
    N --> D
```

### Journey Patterns

| Padrão | Onde Aparece | Regra de UX |
|---|---|---|
| **Seleção condicional por tamanho** | Cardápio ao clicar em pizza | Grande → meio a meio (2 passos); Média/Pequena → seleção única |
| **Acompanhamento opcional** | Após cada item com extras configurados | Sempre pode pular — nunca bloqueia o fluxo |
| **Observação por item** | Tela de confirmação do sabor | Campo livre, exibido em destaque no Manager |
| **Push como feedback loop** | A cada mudança de status do pedido | Cliente informado sem precisar abrir o app |
| **Urgência temporal progressiva** | Painel Manager | Verde (0-10min) → Amarelo (10-20min) → Vermelho (>20min) |

### Flow Optimization Principles

- **Acesso zero-click ao cardápio**: sem splash, sem login, sem onboarding — direto ao produto
- **Confirmações inline**: campo de obs + resumo do item antes de ir ao carrinho eliminam erros
- **Botão Pular sempre visível** em acompanhamentos: reduz fricção sem sacrificar o cross-sell
- **CTA único e grande** no checkout: foco total na ação principal
- **Loop fechado na rastreamento**: push ativa automaticamente, fallback por reload manual da tela

---

## Component Strategy

### Design System Components (PrimeVue 4 — sem customização pesada)

| Componente PrimeVue | Usado em |
|---|---|
| `Button` | CTAs, botões de ação no manager |
| `InputText` / `Textarea` | Campos do checkout, busca, campo de observação |
| `InputMask` | Campo de telefone (formatação automática) |
| `InputNumber` | Campo de troco |
| `RadioButton` / `Checkbox` | Seleção de pagamento, acompanhamentos |
| `Dialog` / `Drawer` | Modal de produto, carrinho lateral mobile |
| `Toast` | Notificações de feedback (item adicionado, erro) |
| `Badge` | Quantidade no cart button, badges de categoria |
| `Tag` | Badges de status nos cards do manager |
| `DataTable` | Histórico de pedidos, relatórios |

### Custom Components (Vue 3 — não cobertos pelo PrimeVue)

#### `ProductCard`
- **Propósito:** Exibir produto no cardápio com foto, nome, ingredientes e preço
- **Estados:** default · hover (elevação) · loading (skeleton) · indisponível (overlay cinza)
- **Variantes:** grid 2 colunas (mobile) · lista full-width (tablet+)
- **Slots:** `#badge` (Mais Pedido, Novidade) · `#price`

#### `HalfAndHalfSelector`
- **Propósito:** Seleção sequencial de 2 sabores com preview visual da pizza dividida
- **Estados:** passo-1 → passo-2 + obs → resumo (card de confirmação)
- **Lógica:** apenas exibido para Pizza Grande; preço = maior dos dois sabores
- **Emite:** `@selected({ flavorA, flavorB, notes, price })`

#### `AccompanimentPicker`
- **Propósito:** Lista de checkboxes visuais (bebidas, bordas, extras) com "Escolha até N"
- **Estados:** item desmarcado · item marcado (laranja) · máximo atingido (demais desabilitam)
- **Props:** `maxSelections` · `groups[]` · `canSkip`
- **Emite:** `@selected([ ...itens ])`

#### `ComboBuilder`
- **Propósito:** Orquestra fluxo sequencial de montagem de combo (pizza por pizza)
- **Filhos:** `HalfAndHalfSelector` ou `SingleFlavorSelector` + `AccompanimentPicker` por item

#### `CartSummary`
- **Propósito:** Floating button + bottom sheet/modal do carrinho
- **Estados:** collapsed (badge count + total) · expanded (lista de itens com qty e obs)
- **Ações:** editar item · remover item · ir ao checkout

#### `OrderStatusStepper`
- **Propósito:** Stepper horizontal de 4 etapas de rastreamento
- **Estados:** done (laranja ✓) · active (laranja com glow pulsante) · pending (cinza)
- **Props:** `currentStatus: 'received' | 'preparing' | 'delivery' | 'delivered'`

#### `OrderCard` (Manager)
- **Propósito:** Card de pedido no kanban com itens, obs em destaque e ações de avanço
- **Estados:** novo (borda pulsante laranja) · em-preparo (borda amarela) · urgente (borda vermelha)
- **Conteúdo destacado:** observações em cor de alerta, instrução de troco, timer progressivo

#### `KitchenOrderCard`
- **Propósito:** Variante do `OrderCard` para cozinha/KDS — foco em itens e obs, sem ações de gestão
- **Layout:** otimizado para leitura rápida a distância (fonte maior, menos densidade)

### Component Implementation Strategy

- Todos os componentes custom usam **CSS Variables** do design system como única fonte de tokens
- Componentes custom seguem convenção de nomes **PascalCase** e API de props/emits do Vue 3
- **Acessibilidade**: ARIA labels, `role`, `aria-live` em todos os componentes interativos
- **Testes**: cada componente custom terá testes unitários com Vitest + Vue Test Utils

### Implementation Roadmap

**Fase 1 — Core MVP** (crítico para o fluxo de pedido funcionar):
`ProductCard` · `HalfAndHalfSelector` · `CartSummary` · `OrderStatusStepper` · `OrderCard`

**Fase 2 — Experiência Completa**:
`AccompanimentPicker` · `ComboBuilder` · `KitchenOrderCard`

**Fase 3 — Enhancement pós-MVP**:
Componentes de relatório · Dashboard de vendas · Gráficos de performance

---

## UX Consistency Patterns

### Hierarquia de Botões

| Nível | Aparência | Usado em |
|---|---|---|
| **Primary** | Fundo `#E8410A`, texto branco, shadow | "Confirmar Pedido", "Aceitar", "Próximo" |
| **Secondary** | Borda `#E8410A`, texto laranja, sem fundo | "Editar", "Ver detalhes" |
| **Ghost** | Sem borda, sem fundo, texto `#6B7280` | "Pular", "Cancelar" |
| **Danger** | Fundo `#EF4444`, texto branco | "Cancelar Pedido" |

**Regra:** Nunca dois botões Primary na mesma tela. CTA primário sempre na parte inferior em mobile.

### Feedback Patterns

| Tipo | Componente | Duração | Exemplo |
|---|---|---|---|
| **Sucesso** | Toast verde (topo) | 3s | "Item adicionado ao carrinho!" |
| **Erro inline** | Texto vermelho abaixo do campo | Persiste até corrigir | "Telefone inválido" |
| **Erro global** | Toast vermelho | 5s + fechar manualmente | "Falha ao enviar pedido. Tente novamente." |
| **Info** | Toast azul | 3s | "Cardápio atualizado" |
| **Loading** | Skeleton / Spinner no botão | Até resposta da API | Botão desabilitado durante envio |

### Form Patterns

- **Validação**: apenas ao sair do campo (blur) + ao submeter — nunca mid-input
- **Campos obrigatórios**: marcados pelo contexto, mensagem clara se enviado vazio
- **Teclados adaptativos**: `tel` para telefone, `number` para troco, `text` para nome/endereço
- **Campo com máscara**: telefone `(99) 99999-9999` via PrimeVue `InputMask`
- **Textarea de obs**: placeholder específico, resize desabilitado, altura fixa (56px)

### Navigation Patterns

| Contexto | Padrão | Regra |
|---|---|---|
| **Cliente mobile** | Sem bottom tab bar | Navegação linear; botão voltar "‹" no header |
| **Cliente desktop** | Header fixo | Logo + carrinho sempre visível |
| **Manager** | Sidebar colapsável | Links para Pedidos, Cardápio, Relatórios |
| **Fluxo de pedido** | Back via "‹" | Nunca perde dados ao voltar (estado persistido) |

### Modal e Overlay Patterns

- **Modal de produto**: `Dialog` centralizado em desktop; bottom sheet 90% em mobile
- **Carrinho**: `Drawer` lateral em desktop, bottom sheet em mobile
- **Confirmações destrutivas**: `Dialog` com título claro, botão vermelho, texto de impacto
- **Backdrop**: sempre presente e clicável para fechar (exceto confirmações destrutivas)

### Empty States e Loading

| Situação | Visual |
|---|---|
| Cardápio carregando | Grid de 4 cards skeleton (2 colunas) |
| Sem resultado na busca | Ícone 🔍 + "Nenhum sabor encontrado" + sugestão de limpar filtro |
| Manager sem pedidos | "Nenhum pedido no momento ☕ Aproveite a calmaria!" |
| Rastreamento sem push | Instrução discreta: "Acesse este link para ver atualizações" |

---

## Responsive Design & Accessibility

### Responsive Strategy

Abordagem **mobile-first** — layouts expandem progressivamente com `min-width`.

| Breakpoint | Faixa | Estratégia |
|---|---|---|
| **Mobile** | 320px–767px | Coluna única, full-screen, touch-first, bottom sheets |
| **Tablet** | 768px–1023px | 2 colunas no cardápio, sidebar de carrinho, manager 2 colunas |
| **Desktop** | 1024px+ | Manager 3 colunas (kanban), sidebar fixa, cardápio + carrinho lado a lado |

### Breakpoint Strategy

```css
--bp-tablet: 768px;   /* Layout 2 colunas */
--bp-desktop: 1024px; /* Manager 3 colunas */
--bp-wide: 1280px;    /* Container max 1200px */
```

| Componente | Mobile | Tablet | Desktop |
|---|---|---|---|
| `ProductCard` | Grid 2 colunas | Grid 3 colunas | Grid 4 colunas |
| `HalfAndHalfSelector` | Full-width bottom sheet | Modal centralizado | Modal centralizado |
| Painel Manager | 1 coluna com tabs | 2 colunas | 3 colunas (kanban completo) |
| Carrinho | Bottom sheet | Drawer lateral | Painel fixo à direita |
| Checkout | Full-width scroll | 600px max centralizado | 600px max centralizado |

### Accessibility Strategy — WCAG 2.1 AA

**Meta:** Conformidade WCAG 2.1 Nível AA — padrão da indústria.

| Critério WCAG | Implementação |
|---|---|
| Contraste (1.4.3) | `#E8410A` sobre branco = 4.6:1 ✅; texto `#111827` = 16.8:1 ✅ |
| Tamanho do alvo (2.5.5) | Todos os elements interativos ≥ 44×44px ✅ |
| Foco visível (2.4.7) | Outline 2px laranja em todos os focusable elements |
| Rótulos (1.3.1) | `aria-label` e `for`/`id` em todos os inputs |
| Mensagens de status (4.1.3) | `aria-live="polite"` nos Toasts e updates de status |
| Teclado (2.1.1) | Navegação completa Tab/Enter/Escape em modais e menus |
| Textos alternativos (1.1.1) | `alt` descritivo em todas as fotos de produto |

### Testing Strategy

**Responsive:**
- Chrome DevTools Device Mode (iPhone 12, Pixel 5, iPad)
- Teste real em Android + iOS com dispositivos da equipe
- BrowserStack para cross-browser (Chrome, Firefox, Safari, Edge)

**Acessibilidade:**
- **Automatizado:** axe DevTools no CI/CD — bloqueia PRs com violações WCAG A/AA
- **Manual:** navegação por teclado (Tab, Shift+Tab, Enter, Escape)
- **Screen reader:** NVDA + Chrome (Windows) · VoiceOver + Safari (iOS)
- **Simulação:** filtros de daltonismo no Chrome DevTools

### Implementation Guidelines

- Usar unidades relativas (`rem`, `%`, `vw`) sobre pixels fixos para espaçamento
- `loading="lazy"` + `srcset` em todas as imagens de produto
- Skip link `<a href="#main-content">Pular para o conteúdo</a>` no topo de cada página
- Focus trap implementado em Modals e Drawers
- `aria-describedby` para hints extras nos campos de formulário
- `@media (prefers-contrast: more)` para atender modo de alto contraste do sistema
- `@media (prefers-reduced-motion: reduce)` para desabilitar animações nos cards pulsantes
