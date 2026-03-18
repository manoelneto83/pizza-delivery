---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
inputDocuments: ['planning-artifacts/prd.md']
workflowType: 'architecture'
lastStep: 8
status: 'complete'
completedAt: '2026-03-08'
project_name: 'pizza-delivery'
user_name: 'tropa'
date: '2026-03-08'
---

# Architecture Decision Document

_Este documento é construído colaborativamente através de descoberta passo a passo. As seções são adicionadas conforme trabalhamos juntos em cada decisão arquitetural._

---

## Análise de Contexto do Projeto

### Visão Geral dos Requisitos

**Requisitos Funcionais — 49 FRs distribuídos em 8 grupos:**

| Grupo | FRs | Componente Arquitetural |
|---|---|---|
| Cardápio & Descoberta | FR01–FR07 | Leitura de dados / Cache |
| Montagem & Carrinho | FR08–FR13 | Estado client-side |
| Checkout & Finalização | FR14–FR19 | Form + Persistência |
| Rastreamento & Notificações | FR20–FR22 | WebSocket + Push API |
| Conta do Cliente (opcional) | FR23–FR25 | Auth / JWT |
| Manager — Pedidos | FR26–FR32 | WebSocket + Print Agent |
| Manager — Cardápio & Config | FR33–FR38 | CRUD Admin |
| Manager — Analytics & Relatórios | FR39–FR45 | Queries Agregadas / Reports |
| Print Agent | FR46–FR49 | Serviço Windows + ESC/POS |

**Requisitos Não-Funcionais Críticos:**

| NFR | Impacto Arquitetural |
|---|---|
| FCP < 2s em 4G | PWA + Code Splitting + Asset optimization |
| Painel < 500ms via WebSocket | Infra WebSocket dedicada (Socket.IO) |
| Print Agent < 3s | Fila local persistente + evento assíncrono |
| 50 conexões WS simultâneas | Servidor stateful ou PubSub |
| 99,5% uptime fins de semana | Deploy robusto + auto-restart |
| HTTPS/TLS + Auth Manager | JWT + RBAC mínimo |
| LGPD básica | Dados pessoais isolados + política de privacidade |

### Aspectos Arquiteturais-Chave

- **Tempo real como eixo central** — WebSocket permeia toda a solução (manager, notificações push, Print Agent)
- **Dupla persona com superfícies distintas** — SPA Client-facing (mobile-first) vs. painel Manager (tablet/desktop)
- **Print Agent** — componente externo em Windows, desacoplado, comunicado via WebSocket/ESC/POS — maior inovação técnica do projeto
- **Guest Checkout** como caminho principal — sem sessão obrigatória, impacta design de identidade e rastreamento
- **PWA** — service worker, manifest, notificações push — requisito de plataforma, não funcionalidade adicional

### Escala & Complexidade do Projeto

- **Complexidade:** Média-Alta
- **Domínio primário:** Full-Stack Web (PWA + API + Serviço Local)
- **Componentes arquiteturais estimados:** 5–6 (Frontend SPA, Backend API, WebSocket Server, DB, Print Agent, Infra/Deploy)
- **Cross-cutting concerns:** Autenticação, WebSocket, Notificações Push, Auditoria, Responsividade

### Restrições Técnicas & Dependências

- Impressora Térmica ESC/POS via USB/rede local — requer Print Agent como serviço Windows
- Sem gateway de pagamento no MVP — processamento externo (Dinheiro/Cartão/Pix na entrega)
- Compatibilidade: Chrome 90+, Safari 14+, Edge/Firefox modernos — sem suporte a IE
- SPA com Client-Side Rendering — sem necessidade de SSR/SEO
- Acesso exclusivo via link direto (WhatsApp/redes sociais)

### Preocupações Transversais Identificadas

- **Autenticação & Autorização** — Manager protegido por auth obrigatória; cliente opera majoritariamente sem sessão
- **Comunicação em Tempo Real** — WebSocket/Socket.IO como canal primário para eventos: novo pedido, mudança de status, impressão
- **Notificações Push** — Web Push API via service worker como canal de transparência para o cliente
- **Auditoria** — Logs de ações do manager (alterações de status, edições de cardápio)
- **Responsividade** — Mobile-first para cliente; tablet/desktop para manager

---

## Avaliação de Starter Template

### Domínio Tecnológico Primário

Full-Stack Web — SPA PWA (Vue 3 + Vite) + API REST/WebSocket (Node.js + Express) + Serviço Local Windows (Print Agent)

### Starters Considerados

| Opção | Descrição | Resultado |
|---|---|---|
| `create-vue@latest` | Starter oficial Vue.js + Vite | ✅ Selecionado para Frontend |
| Express + TypeScript (manual) | Setup direto, sem boilerplate complexo | ✅ Selecionado para Backend |
| Alternativas (React, Next.js, Nuxt) | Descartadas — Vue 3 preferência do usuário | ❌ |

### Starter Selecionado: Frontend — `npm create vue@latest`

**Justificativa:** Starter oficial mantido pela equipe core do Vue.js, powered by Vite. Menor curva de aprendizado para Vue 3, integra TypeScript, Pinia e Vue Router nativamente, amplamente documentado e com forte ecossistema.

**Comando de inicialização:**

```bash
npm create vue@latest ./frontend
# Opções: TypeScript ✅ | Vue Router ✅ | Pinia ✅ | ESLint ✅ | Prettier ✅

# Após scaffold:
npm install -D vite-plugin-pwa
npm install socket.io-client
```

**Decisões arquiteturais providas pelo starter:**

- **Linguagem & Runtime:** TypeScript + Node.js
- **Build Tool:** Vite (HMR instantâneo, bundling moderno)
- **Framework:** Vue 3 com Composition API
- **State Management:** Pinia (oficial, tipado, simples)
- **Roteamento:** Vue Router 4
- **Testes:** Vitest (unitários)
- **Linting/Formatação:** ESLint + Prettier
- **PWA:** `vite-plugin-pwa` com estratégia `injectManifest` (necessário para push notifications customizadas)

### Starter Selecionado: Backend — Express + TypeScript (Setup Direto)

**Justificativa:** Menor curva de aprendizado. Setup manual direto evita camadas de abstração desnecessárias, mantém a arquitetura transparente e fácil de entender para o desenvolvedor.

**Comando de inicialização:**

```bash
mkdir backend && cd backend
npm init -y
npm install express socket.io @prisma/client jsonwebtoken zod cors helmet morgan
npm install -D typescript tsx @types/express @types/node @types/jsonwebtoken prisma
npx prisma init --datasource-provider postgresql
```

**Decisões arquiteturais providas:**

- **Runtime:** Node.js LTS (v22+)
- **Framework API:** Express 5
- **Linguagem:** TypeScript (transpilação via `tsx` em dev)
- **ORM:** Prisma 6 (migrations, type-safe queries, DX excelente)
- **Banco de Dados:** PostgreSQL
- **WebSocket:** Socket.IO 4
- **Validação:** Zod
- **Segurança base:** Helmet + CORS

### Estrutura de Repositório

```
pizza-delivery/
├── frontend/       # Vue 3 + Vite PWA (npm create vue@latest)
├── backend/        # Express + TypeScript + Prisma + Socket.IO
└── print-agent/    # Serviço Windows Node.js (ESC/POS + WebSocket)
```

> **Nota:** A inicialização dos projetos frontend e backend com os comandos acima deve ser a primeira história de implementação.

---

## Decisões Arquiteturais Centrais

### Análise de Prioridade de Decisões

**Decisões Críticas (bloqueiam a implementação):**
- Estratégia de autenticação (JWT com httpOnly cookie)
- Design de comunicação em tempo real (Socket.IO 4)
- Estratégia de notificações push (FCM)
- ORM e modelo de dados (Prisma + PostgreSQL)

**Decisões Importantes (moldam a arquitetura):**
- Cache em memória para cardápio
- Soft delete para itens do cardápio
- Biblioteca de UI (PrimeVue)
- Versionamento de API (/api/v1/)

**Decisões Adiadas (Pós-MVP):**
- CI/CD pipeline (GitHub Actions — Fase 2)
- Redis para cache (Fase 2 se necessário)
- Login social (Google OAuth — Fase 2)

---

### Arquitetura de Dados

| Decisão | Escolha | Rationale |
|---|---|---|
| Banco de Dados | PostgreSQL | Relacional, robusto para relatórios e joins complexos de pedidos |
| ORM | Prisma 6 | Type-safe, migrations automáticas, DX excelente, integrado com TypeScript |
| Soft Delete | Campo `ativo: boolean` em produtos | Preserva histórico de pedidos (FR34) |
| Cache | Cache em memória (in-process) para cardápio | TTL de 5 min — zero dependências extras no MVP |
| Migrations | Prisma Migrate (`prisma migrate dev / deploy`) | Automatizado, rastreável em git |

---

### Autenticação & Segurança

| Decisão | Escolha | Rationale |
|---|---|---|
| Auth Manager | JWT em `httpOnly cookie` | Stateless + protegido contra XSS; expiração configurável |
| Auth Cliente (Guest) | Token UUID por pedido | UUID gerado no backend ao criar pedido — chave de acesso ao rastreamento via URL direta (FR20) |
| Notificações Push | Firebase Cloud Messaging (FCM) | Suporte confiável no Safari/iOS — crítico para base mobile |
| HTTPS | Obrigatório em produção (Railway provê via TLS automático) | NFR de segurança |
| Auditoria | Logs de ações do manager no banco (`AuditLog` table) | Rastrear alterações de status, edições de cardápio |
| Autorização | RBAC simples: roles `manager` e `customer` | Sem multi-tenancy no MVP |

---

### API & Padrões de Comunicação

| Decisão | Escolha | Rationale |
|---|---|---|
| Design API | REST com prefixo `/api/v1/` | Versionamento gratuito agora, evita quebras futuras |
| Documentação | Swagger/OpenAPI via `swagger-ui-express` | Facilita implementação por agentes de IA e futuras integrações |
| Comunicação Tempo Real | Socket.IO 4 (WebSocket) | Canal primário para: novos pedidos → manager, mudança de status → cliente, eventos → Print Agent |
| Validação | Zod em todas as rotas (request body + params) | Type-safe, mensagens de erro claras |
| Tratamento de Erros | Middleware centralizado Express com formato `{ error: string, code: string }` | Consistência em todos os endpoints |
| Rate Limiting | Sem rate limiting no MVP | Adicionar na Fase 2 |
| CORS | Habilitado apenas para domínios permitidos via variável de ambiente | Segurança básica |

**Eventos Socket.IO definidos:**

| Evento | Direção | Payload |
|---|---|---|
| `order:new` | Server → Manager | `{ orderId, items, customer, total, paymentMethod }` |
| `order:status` | Server → Client/Manager | `{ orderId, status, updatedAt }` |
| `order:print` | Server → PrintAgent | `{ orderId, via: 'atendente' \| 'cozinha', data }` |
| `order:accept` | Manager → Server | `{ orderId }` |
| `status:update` | Manager → Server | `{ orderId, status }` |

---

### Arquitetura Frontend

| Decisão | Escolha | Rationale |
|---|---|---|
| Biblioteca de UI | PrimeVue 4 | Componentes ricos para painel manager (tabelas, badges, dialogs, calendários de relatório) |
| Estilo | CSS puro com variáveis CSS + tema PrimeVue personalizado | Controle total + componentes prontos onde necessário |
| PWA — Estratégia SW | `injectManifest` (customizado) | Necessário para implementar `push` event handler no service worker |
| Push Subscription | FCM via SDK `firebase` no frontend | Consistente com a decisão de backend FCM |
| State Management | Pinia (já provido pelo starter) | Stores separadas por domínio: `useCartStore`, `useOrderStore`, `useMenuStore` |
| Routing Guard | Rotas de manager protegidas por `beforeEach` verificando token JWT | Redirecionamento para login se não autenticado |
| Performance | Lazy loading de rotas (Vue Router dynamic import) + Code Splitting automático do Vite | Atender FCP < 2s em 4G |

---

### Infraestrutura & Deploy

| Decisão | Escolha | Rationale |
|---|---|---|
| Hosting | Railway | PaaS simples, PostgreSQL integrado, zero DevOps, ~$5-20/mês |
| Deploy Backend | Railway service (Node.js) | Auto-restart, variáveis de ambiente via painel |
| Deploy Frontend | Railway service (ou Netlify/Vercel para CDN eficiente) | A definir — Railway suporta static deploy |
| Deploy DB | Railway PostgreSQL | Provisionado e gerenciado pela plataforma |
| CI/CD | Sem CI/CD no MVP — deploy manual via Railway CLI ou GitHub integration | Adicionar GitHub Actions na Fase 2 |
| Variáveis de Ambiente | `.env` por ambiente (`development` / `production`) — nunca commitado | Segurança mínima obrigatória |
| Logs | Console logs estruturados (JSON) via `morgan` + `winston` | Railway captura stdout automaticamente |

---

### Análise de Impacto das Decisões

**Sequência de Implementação Recomendada:**
1. Scaffold frontend (`npm create vue@latest`) + backend (setup manual) + estrutura de repositório
2. Schema Prisma + migrations iniciais (tabelas core: Product, Order, OrderItem, Manager)
3. Autenticação Manager (JWT + httpOnly cookie)
4. CRUD Cardápio (backend + frontend)
5. Fluxo de pedido do cliente (Guest Checkout → WebSocket → Notificação FCM)
6. Painel Manager (tempo real via Socket.IO)
7. Print Agent (serviço Windows + ESC/POS)
8. Analytics & Relatórios

**Dependências cross-componente:**
- FCM requer configuração de projeto Firebase antes de qualquer feature de notificação
- Socket.IO server deve estar online antes do Print Agent conectar
- Prisma schema completo deve ser definido antes de iniciar qualquer feature de dados

---

## Padrões de Implementação & Regras de Consistência

### Pontos Críticos de Conflito Identificados

7 áreas onde agentes de IA poderiam fazer escolhas diferentes sem estas regras.

### Padrões de Nomenclatura

**Banco de Dados (Prisma/PostgreSQL):**
- Tabelas: `snake_case` plural — `orders`, `order_items`, `products`, `managers`
- Colunas: `snake_case` — `created_at`, `payment_method`, `is_active`
- FKs: `{tabela_singular}_id` — `order_id`, `product_id`
- Índices: `idx_{tabela}_{coluna}` — `idx_orders_customer_phone`

**API REST:**
- Endpoints: plural, `kebab-case` — `/api/v1/orders`, `/api/v1/order-items`
- Parâmetros de rota: `:id` — `/api/v1/orders/:id`
- Query params: `camelCase` — `?startDate=`, `?categoryId=`
- JSON body/response: `camelCase` — `{ orderId, paymentMethod, createdAt }`

**Código TypeScript:**
- Arquivos: `PascalCase` para classes/componentes, `camelCase` para utils
- Funções/variáveis: `camelCase` — `getOrderById`, `isActive`
- Tipos/Interfaces: `PascalCase` — `Order`, `CreateOrderDto`
- Enums: `PascalCase` com valores `UPPER_SNAKE_CASE` — `OrderStatus.IN_PREPARATION`
- Componentes Vue: `PascalCase` — `OrderCard.vue`, `ManagerDashboard.vue`

**Socket.IO Events:** `domínio:ação` em `kebab-case` — `order:new`, `order:status`, `order:print`

### Padrões de Formato

**Resposta de sucesso da API:**
```json
{ "data": { ... } }
{ "data": [...], "total": 10, "page": 1 }
```

**Resposta de erro da API:**
```json
{ "error": "Pedido não encontrado", "code": "ORDER_NOT_FOUND" }
```

**Datas:** ISO 8601 UTC — `"2026-03-08T14:00:00.000Z"` (frontend converte para timezone local)

**Status de Pedido (Enum):**
`RECEIVED` → `IN_PREPARATION` → `OUT_FOR_DELIVERY` → `DELIVERED` | `CANCELLED`

### Padrões de Processo

**Tratamento de Erros — Backend:**
- Lançar `throw new AppError('mensagem', 'CODE', statusCode)` nos services
- Middleware `errorHandler` central captura e formata — nunca expor stack trace em produção

**Estados de Loading — Frontend:**
- Campo `isLoading: boolean` por operação assíncrona nas Pinia stores
- Sempre tratar erro com `try/catch` e exibir toast de erro ao usuário

**Validação:**
- Backend: Zod valida **antes** de chegar no controller (middleware `validate(schema)`)
- Frontend: Validação no submit com mensagens inline nos campos

### Regras de Enforcement para Todos os Agentes

**TODOS OS AGENTES DEVEM:**
- Usar `camelCase` no JSON de API e `snake_case` no banco (Prisma mapeia automaticamente via `@map`)
- Sempre tipificar com TypeScript — `any` é **proibido**
- Nunca chamar Prisma diretamente no controller — sempre via repository
- Emitir eventos Socket.IO no service, nunca no controller
- Retornar sempre `{ data }` em sucesso ou `{ error, code }` em erro nos endpoints REST
- Co-localizar testes com o arquivo testado — `orders.service.spec.ts` ao lado de `orders.service.ts`

---

## Estrutura do Projeto & Fronteiras

### Mapeamento de Requisitos → Componentes

| Grupo de FRs | Componente | Localização |
|---|---|---|
| FR01–FR07 (Cardápio) | `ProductsModule` | `backend/src/modules/products/` |
| FR08–FR13 (Carrinho) | `CartStore` | `frontend/src/stores/cart.store.ts` |
| FR14–FR19 (Checkout) | `OrdersModule` + `CheckoutView` | `backend/src/modules/orders/` + `frontend/src/views/` |
| FR20–FR22 (Rastreamento/Push) | `TrackingModule` + service worker | `backend/src/modules/tracking/` + `frontend/src/sw/` |
| FR23–FR25 (Auth Cliente) | `AuthModule` | `backend/src/modules/auth/` |
| FR26–FR32 (Manager Pedidos) | `ManagerModule` + Sockets | `backend/src/sockets/` + `frontend/src/views/manager/` |
| FR33–FR38 (Cardápio Manager) | `ProductsModule` (admin routes) | `backend/src/modules/products/` |
| FR39–FR45 (Analytics) | `ReportsModule` | `backend/src/modules/reports/` |
| FR46–FR49 (Print Agent) | Serviço Windows | `print-agent/` |

### Estrutura Completa de Diretórios

```
pizza-delivery/
├── README.md
├── .gitignore
│
├── frontend/                          # Vue 3 + Vite + PWA
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── index.html
│   ├── .env
│   ├── .env.example
│   ├── public/
│   │   ├── manifest.webmanifest
│   │   ├── icons/                     # PWA icons (192px, 512px)
│   │   └── favicon.ico
│   └── src/
│       ├── main.ts                    # Bootstrap Vue + Pinia + Router + PrimeVue
│       ├── App.vue
│       ├── router/
│       │   └── index.ts               # Rotas + guards de auth manager
│       ├── stores/
│       │   ├── cart.store.ts          # FR08–FR13: carrinho
│       │   ├── order.store.ts         # FR20–FR22: rastreamento
│       │   ├── menu.store.ts          # FR01–FR07: cardápio
│       │   └── auth.store.ts          # FR23–FR25: auth cliente
│       ├── views/
│       │   ├── MenuView.vue           # Cardápio (FR01–FR07)
│       │   ├── CartView.vue           # Carrinho (FR08–FR13)
│       │   ├── CheckoutView.vue       # Checkout (FR14–FR19)
│       │   ├── TrackingView.vue       # Rastreamento (FR20–FR22)
│       │   └── manager/
│       │       ├── LoginView.vue      # Auth manager
│       │       ├── DashboardView.vue  # Painel tempo real (FR26–FR32, FR39)
│       │       ├── MenuManagerView.vue # CRUD cardápio (FR33–FR38)
│       │       └── ReportsView.vue    # Analytics (FR40–FR45)
│       ├── components/
│       │   ├── menu/
│       │   │   ├── ProductCard.vue
│       │   │   ├── ProductFilter.vue
│       │   │   └── HalfAndHalfSelector.vue  # FR08: meio a meio
│       │   ├── cart/
│       │   │   └── CartSummary.vue
│       │   ├── checkout/
│       │   │   ├── GuestForm.vue             # FR14
│       │   │   └── PaymentSelector.vue       # FR15–FR16
│       │   ├── tracking/
│       │   │   └── OrderStatusStepper.vue    # FR20–FR21
│       │   └── manager/
│       │       ├── OrderCard.vue
│       │       └── OrderStatusBadge.vue
│       ├── composables/
│       │   ├── useSocket.ts           # Socket.IO client
│       │   └── usePushNotifications.ts # FCM subscription
│       ├── services/
│       │   ├── api.service.ts         # Axios base instance + interceptors
│       │   └── socket.service.ts      # Socket.IO singleton
│       ├── types/
│       │   └── index.ts               # Tipos compartilhados (Order, Product, etc.)
│       ├── assets/
│       │   └── styles/
│       │       └── main.css           # Variáveis CSS globais + reset
│       └── sw/
│           └── sw.ts                  # Service worker customizado (Push + Cache)
│
├── backend/                           # Express + TypeScript + Prisma + Socket.IO
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env
│   ├── .env.example
│   ├── prisma/
│   │   ├── schema.prisma              # Modelo de dados completo
│   │   └── migrations/               # Migrations auto-geradas
│   └── src/
│       ├── server.ts                  # Entry point: Express + Socket.IO + Prisma
│       ├── app.ts                     # Express app config (middlewares, rotas)
│       ├── socket.ts                  # Socket.IO init + namespace config
│       ├── config/
│       │   ├── env.ts                 # Zod schema de variáveis de ambiente
│       │   └── firebase.ts            # FCM Admin SDK init
│       ├── middlewares/
│       │   ├── auth.middleware.ts     # JWT httpOnly cookie verify
│       │   ├── validate.middleware.ts # Zod schema validation
│       │   └── error.middleware.ts    # ErrorHandler central
│       ├── modules/
│       │   ├── auth/
│       │   │   ├── auth.routes.ts
│       │   │   ├── auth.controller.ts
│       │   │   ├── auth.service.ts
│       │   │   └── auth.validation.ts
│       │   ├── products/              # FR01–FR07, FR33–FR38
│       │   │   ├── products.routes.ts
│       │   │   ├── products.controller.ts
│       │   │   ├── products.service.ts
│       │   │   ├── products.repository.ts
│       │   │   └── products.validation.ts
│       │   ├── orders/                # FR14–FR19
│       │   │   ├── orders.routes.ts
│       │   │   ├── orders.controller.ts
│       │   │   ├── orders.service.ts
│       │   │   ├── orders.repository.ts
│       │   │   └── orders.validation.ts
│       │   ├── tracking/              # FR20–FR22
│       │   │   ├── tracking.routes.ts
│       │   │   ├── tracking.service.ts
│       │   │   └── push.service.ts    # FCM push notifications
│       │   ├── combos/               # FR07, FR36
│       │   │   └── combos.routes.ts
│       │   ├── zones/                # FR37: taxas por bairro
│       │   │   └── zones.routes.ts
│       │   └── reports/              # FR39–FR45
│       │       ├── reports.routes.ts
│       │       ├── reports.controller.ts
│       │       └── reports.service.ts
│       ├── sockets/
│       │   ├── manager.socket.ts     # Eventos: order:new, status:update
│       │   └── print.socket.ts       # Evento: order:print → Print Agent
│       ├── types/
│       │   └── index.ts              # Tipos compartilhados + AppError
│       └── utils/
│           ├── jwt.utils.ts
│           └── uuid.utils.ts         # Token de rastreamento do pedido
│
└── print-agent/                       # Serviço Windows Node.js
    ├── package.json
    ├── tsconfig.json
    ├── .env
    └── src/
        ├── main.ts                    # Entry: Socket.IO client + system tray
        ├── socket.client.ts           # Conexão ao servidor + reconnect
        ├── printer.service.ts         # Comandos ESC/POS + fila local
        ├── queue.service.ts           # Fila persistente (JSON local)
        └── tray.ts                    # Ícone system tray + status
```

### Fronteiras Arquiteturais

**Fronteiras de API:**

| Camada | Responsabilidade | Fronteira |
|---|---|---|
| `routes` | Definir endpoints + aplicar middlewares | Recebe `Request`, delega para `controller` |
| `controllers` | Orquestrar request/response | Chama `service`, formata resposta `{ data }` |
| `services` | Lógica de negócio + emissão de eventos Socket.IO | Usa `repository` para dados, FCM para push |
| `repositories` | Queries Prisma exclusivamente | Único ponto de acesso ao banco de dados |
| `sockets` | Handlers de eventos Socket.IO | Chama `services` — nunca acessa banco diretamente |

**Fronteiras de Dados:**
- O frontend **nunca** acessa o banco diretamente — sempre via API REST ou Socket.IO
- O Print Agent **nunca** faz queries REST — recebe apenas eventos `order:print` via Socket.IO
- Cache em memória de produtos fica no `products.service.ts` — invalidado a cada mutação no cardápio

**Integrações Externas:**

| Serviço | Integração | Localização |
|---|---|---|
| Firebase FCM | Admin SDK no backend, JS SDK no frontend | `backend/src/config/firebase.ts`, `frontend/src/composables/usePushNotifications.ts` |
| Railway PostgreSQL | `DATABASE_URL` via variável de ambiente | `backend/prisma/schema.prisma` |
| Impressora ESC/POS | Node.js `escpos` library | `print-agent/src/printer.service.ts` |

### Fluxo de Dados Principal

```
Cliente (Vue PWA)
  → POST /api/v1/orders (REST)
    → Backend cria pedido no PostgreSQL (via Prisma)
    → Backend emite order:new (Socket.IO → Manager)
    → Backend emite order:print (Socket.IO → Print Agent)
    → Backend envia Push FCM → Service Worker → Notificação no celular do cliente
  → GET /api/v1/orders/:token/tracking (rastreamento por UUID)
  
Manager (Vue PWA — painel)
  → Recebe order:new via Socket.IO
  → Emite status:update (Socket.IO → Backend)
    → Backend atualiza status no banco
    → Backend emite order:status (Socket.IO → Cliente)
    → Backend envia Push FCM ao cliente
```

---

## Resultados da Validação Arquitetural

### Validação de Coerência ✅

**Compatibilidade de Decisões:** Todas as escolhas tecnológicas são compatíveis entre si. Vue 3 + Vite + TypeScript + PrimeVue formam um stack frontend coeso; Node.js + Express 5 + Socket.IO 4 + Prisma 6 + PostgreSQL formam um backend robusto e sem conflitos; FCM está integrado consistentemente no frontend (firebase JS SDK) e backend (firebase-admin).

**Consistência de Padrões:** Nomenclatura `camelCase` JSON ↔ `snake_case` banco mapeada automaticamente pelo Prisma `@map`. Eventos Socket.IO seguem `domínio:ação` em todos os módulos. Camadas `routes → controller → service → repository` sem sobreposição de responsabilidades.

**Alinhamento da Estrutura:** Cada grupo de FRs mapeado para módulo e diretório específico. Print Agent completamente desacoplado via Socket.IO — zero acesso ao banco de dados.

### Validação de Cobertura de Requisitos ✅

**Cobertura Funcional:** Todos os 49 Requisitos Funcionais (FR01–FR49) estão arquiteturalmente suportados e mapeados para componentes, módulos e arquivos específicos.

**Cobertura Não-Funcional:**
- FCP < 2s → Vite code splitting + lazy routes ✅
- Painel < 500ms → Socket.IO infra dedicada ✅
- Print Agent < 3s → fila local + ESC/POS direto ✅
- 50 conexões WS simultâneas → Socket.IO stateful server ✅
- 99,5% uptime → Railway auto-restart ✅
- LGPD básica → dados pessoais isolados, política no rodapé ✅
- HTTPS/TLS → Railway provê automaticamente ✅

### Validação de Prontidão para Implementação ✅

**Completude de Decisões:** Todas as decisões críticas documentadas com versões verificadas e rationale explícito.

**Completude da Estrutura:** Todos os arquivos e diretórios definidos com referências diretas aos FRs que implementam.

**Completude de Padrões:** 7 pontos de conflito identificados e resolvidos com regras claras e exemplos.

### Análise de Gaps

**Gaps importantes (não bloqueantes — resolvidos nas stories):**
- Schema Prisma completo a ser escrito na primeira história de implementação
- Projeto Firebase (FCM) a ser configurado antes das histórias de push notifications
- Modelo de domínio detalhado (`AuditLog`, `Zone`, `Combo`) a definir nas stories individuais

**Nenhum gap crítico identificado.**

### Checklist de Completude

**✅ Análise de Requisitos**
- [x] Contexto do projeto analisado (49 FRs + NFRs mapeados)
- [x] Escala e complexidade avaliadas (Média-Alta, Full-Stack + Serviço Local)
- [x] Restrições técnicas identificadas (Impressora ESC/POS, sem gateway de pagamento)
- [x] Preocupações transversais mapeadas (Auth, WS, Push, Auditoria, Responsividade)

**✅ Decisões Arquiteturais**
- [x] Decisões críticas documentadas com versões (Vue 3, Express 5, Prisma 6, Socket.IO 4)
- [x] Stack tecnológico completamente especificado
- [x] Padrões de integração definidos (REST + WebSocket + FCM)
- [x] Requisitos de performance endereçados

**✅ Padrões de Implementação**
- [x] Convenções de nomenclatura estabelecidas (DB, API, código, eventos)
- [x] Padrões de estrutura definidos (camadas backend, stores frontend)
- [x] Padrões de comunicação especificados (formato de resposta, erros, datas)
- [x] Padrões de processo documentados (error handling, loading states, validação)

**✅ Estrutura do Projeto**
- [x] Estrutura completa de diretórios definida (3 componentes: frontend, backend, print-agent)
- [x] Fronteiras de componentes estabelecidas (5 camadas backend)
- [x] Pontos de integração mapeados (FCM, Railway DB, ESC/POS)
- [x] Mapeamento de FRs para estrutura completo

### Avaliação de Prontidão

**Status Geral: PRONTO PARA IMPLEMENTAÇÃO** 🚀

**Nível de Confiança:** Alto

**Pontos Fortes da Arquitetura:**
- Separação clara entre as 3 superfícies (cliente PWA, painel manager, Print Agent)
- WebSocket como espinha dorsal — garante consistência do tempo real em toda a aplicação
- Stack homogêneo TypeScript end-to-end — menor fricção entre frontend, backend e Print Agent
- Padrões de nomenclatura e estrutura explícitos — agentes de IA podem implementar de forma consistente

**Áreas para Melhoria Futura (Pós-MVP):**
- Redis para cache distribuído (quando escalar além de uma instância)
- CI/CD com GitHub Actions (Fase 2)
- Rate limiting e DDOS protection (Fase 2)
- Mapa em tempo real do entregador (Fase 3)

### Guia de Handoff para Implementação

**Diretrizes para Agentes de IA:**
- Seguir todas as decisões arquiteturais exatamente como documentadas
- Usar os padrões de implementação de forma consistente em todos os componentes
- Respeitar as fronteiras do projeto e a estrutura de diretórios
- Consultar este documento para todas as dúvidas arquiteturais
- **Proibido usar `any` em TypeScript** — sempre tipificar
- **Nunca chamar Prisma diretamente no controller** — sempre via repository

**Primeira Prioridade de Implementação:**
```bash
# 1. Inicializar frontend
npm create vue@latest ./frontend
# Selecionar: TypeScript ✅ | Vue Router ✅ | Pinia ✅ | ESLint ✅ | Prettier ✅

# 2. Inicializar backend
mkdir backend && cd backend
npm init -y
npm install express socket.io @prisma/client jsonwebtoken zod cors helmet morgan
npm install -D typescript tsx @types/express @types/node @types/jsonwebtoken prisma
npx prisma init --datasource-provider postgresql

# 3. Inicializar print-agent
mkdir print-agent && cd print-agent
npm init -y
```
