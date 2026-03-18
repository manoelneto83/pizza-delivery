# Story 1.1: visualizacao-e-busca-no-cardapio

Status: done

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

**Como** cliente
**Eu quero** visualizar o cardápio com detalhes (fotos, ingredientes, preço) e buscar produtos por nome
**Para que** eu possa encontrar rapidamente o que desejo pedir.

## Acceptance Criteria

1. **Cenário 1: Visualização padrão do cardápio**
   - **Dado** que acesso a tela principal do aplicativo
   - **Quando** o cardápio é carregado
   - **Então** devo ver a lista de pizzas e bebidas com fotos, descrição dos ingredientes e preço
   - **E** devo ver marcações visuais (badges) para itens em "Promoção", "Novidade" ou "Mais Pedido".
2. **Cenário 2: Busca por nome**
   - **Dado** que estou visualizando o cardápio
   - **Quando** digito "Calabresa" na barra de busca
   - **Então** a lista deve ser filtrada para exibir apenas os itens que contenham "Calabresa" no nome ou ingredientes.

## Tasks / Subtasks

- [x] Task 1: Scaffolding e Estrutura Inicial (CRÍTICO: Primeira História)
  - [x] Inicializar Frontend (Vue 3 + Vite) no diretório `frontend/`
  - [x] Inicializar Backend (Express + TypeScript + Prisma) no diretório `backend/`
  - [x] Inicializar Print Agent (Node.js) no diretório `print-agent/`
- [x] Task 2: Implementar estrutura visual de Componentes Vue (Frontend)
  - [x] Criar componente customizado `ProductCard.vue` (mobile-first, grid de 2 colunas no mobile)
  - [x] Criar `MenuView.vue` usando store `menu.store.ts` (Pinia)
  - [x] Adicionar suporte a Skeleton Loading no formato de grid para carregamento inicial
- [x] Task 3: Implementar API de Produtos no Backend
  - [x] Criar arquivo `prisma/schema.prisma` com modelo completo incluindo `Product` (campo `ativo: boolean` e categorias) e gerar migration
  - [x] Criar módulo de Produtos: Routes, Controller, Service e Repository (`backend/src/modules/products/`)
  - [x] Endpoint `GET /api/v1/products` e suporte a paginação/busca com validação Zod
- [x] Task 4: Integração de Frontend e Backend
  - [x] Conectar Frontend à API do Backend via axios no service `api.service.ts`
  - [x] Renderizar cardápio dinamicamente

## Dev Notes

- **Technical Stack:** Linguagens/Ferramentas Críticas: Vue 3 + Vite + PrimeVue 4 (Frontend), Node.js + Express 5 API + Prisma 6 + Socket.IO 4 + PostgreSQL (Backend).
- **Código Tipo-Seguro (TypeScript):** Uso explícito de Typescript no front e no back, **`any` é absolutamente proibido**.

### Developer Guardrails

1. **Technical Requirements / Architecture Compliance:**
   - **API Schema**: Respostas da API SEMPRE devem ter o padrão `{ data: [...] }` para sucesso e `{ error: "msg", code: "CODE" }` para erros (Middlewares centrais trataram formatando a exceção AppError).
   - **Case Formats**: Uso de `camelCase` nas entidades JSON que trafegam pelo sistema e `snake_case` físico em bancos de dados. Mapeie diretamente as colunas (`@map("...")`) através do Schema `schema.prisma`.
   - **State Management**: Utilize stores separadas do Pinia (neste caso `useMenuStore`) de acordo com o Domínio/Módulo para o Frontend e injete requisições lá via `api.service.ts` do frontend.
   - Nível Crítico (Scaffolding): Inicialize a estrutura de pastas e componentes descritos nos Artefatos de Arquitetura ANTES de escrever funcionalidades de dados completas. A Estrutura de Diretórios precisa da exata localização (ex: `frontend/src/views/MenuView.vue`).

2. **UX / UI Design Specifications:**
   - **Cores & Tokens**: As variáveis CSS determinam a estilização do aplicativo Cliente: tema claro de base (`#FAFAFA`) utilizando Primária Laranja quente (`#E8410A`), Secondary Dourado (`#FFC107`) para os badges. Evite cores genéricas que destoam do Brand Manual. 
   - **Mobile-first**: As visualizações usam design responsivo. Para produtos, as grelhas devem se ajustar a partir de coluna móvel (> 320px). Utilizar botões e inputs mínimos de tamanho (44x44px de zone tapping) com WCAG AA Colors.
   - **Navegação & Skeleton Loading**: Incorpore 4 cards Skeleton Loading no carregamento de busca como Default UI pre-fetch, evitando picos repentinos da rede 4G (A meta é >2s de FCP).
   - Não torne Cadastro necessário, foque 100% como acesso sem necessidade de Auth. 

3. **Database Schema:** 
   - Preveja `soft delete` para produtos (`is_active: boolean`) em vez de apagar. O Schema precisa manter Integridade Relacional pro Analytics Futuro e Histórico de Ordens.
   - Inclua campos de "Nome, Preço da Pequena, Média e Grande (ou Tamanhos Array associados)".

### Project Structure Notes

- Alignment with unified project structure (paths, modules, naming):
  Frontend e Backend desacoplados, seguindo estritamente as nomenclaturas de controllers, routes, e services de acordo com as Fronteiras de Conflito mapeadas na pasta de arquitetura. O acesso a DB será restrito à Repository layer.

### References

- [Docs FR01 e FR04]: `_bmad-output/planning-artifacts/prd.md`
- [Decisão de Framework, ORM & Auth]: `_bmad-output/planning-artifacts/architecture.md`
- [Componentes UI Visual & Paleta Laranja quente]: `_bmad-output/planning-artifacts/ux-design-specification.md`

## Dev Agent Record

### Agent Model Used

Antigravity 

### Debug Log References
n/a

### Completion Notes List
Ultimate context engine analysis completed - comprehensive developer guide created

### File List
- `frontend/src/components/ProductCard.vue`
- `frontend/src/views/MenuView.vue`
- `frontend/src/stores/menu.store.ts`
- `frontend/src/stores/menu.store.spec.ts`
- `backend/prisma/schema.prisma`
- `backend/src/modules/products/products.controller.ts`
- `backend/src/modules/products/products.repository.ts`
- `backend/src/modules/products/products.routes.ts`
- `backend/src/modules/products/products.service.ts`
- `backend/src/modules/products/products.service.spec.ts`
- `print-agent/src/index.js`
