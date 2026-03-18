# Story 1.2: Filtros de Categoria e Tamanho

Status: ready-for-dev

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

**Como** cliente
**Eu quero** filtrar o cardápio por categorias (Tradicional, Especial, etc.) e tamanhos
**Para que** eu possa refinar minhas opções de escolha.

## Acceptance Criteria

1. **Cenário 1: Filtrar por categoria**
   - **Dado** que estou visualizando o cardápio
   - **Quando** seleciono a categoria "Tradicional"
   - **Então** o cardápio deve exibir apenas pizzas dessa respectiva categoria.
2. **Cenário 2: Filtrar combo e bebida**
   - **Dado** que estou explorando o cardápio
   - **Quando** seleciono a aba de "Combos" ou "Bebidas"
   - **Então** devo visualizar as opções correspondentes com preço e foto (e foto de combos com desconto calculado).

## Tasks / Subtasks

- [ ] Task 1: Backend - Suporte a filtros na API de Produtos
  - [ ] Criar `backend/src/modules/products/products.validation.ts` com esquema Zod para filtros (category, size)
  - [ ] Atualizar `products.controller.ts` para ler e validar parâmetros da query
  - [ ] Atualizar `products.service.ts` e `repository.ts` para aplicar filtros na query Prisma
- [ ] Task 2: Frontend - Lógica de Filtros na Store
  - [ ] Atualizar `frontend/src/stores/menu.store.ts` para incluir `selectedCategory` e `selectedSize`
  - [ ] Expandir `filteredProducts` (computed) para aplicar os novos filtros combinados com a busca por nome
- [ ] Task 3: Frontend - Interface de Filtros (UX)
  - [ ] Criar componente `frontend/src/components/menu/ProductFilter.vue` usando PrimeVue `SelectButton` ou `Tabs`
  - [ ] Implementar visual de badges/seletores conforme especificação de UX (Laranja quente `#E8410A`)
- [ ] Task 4: Integração Final
  - [ ] Injetar `ProductFilter.vue` na `MenuView.vue`
  - [ ] Garantir responsividade (horizontal scroll em mobile se necessário)

## Dev Notes

- **Technical Stack:** Vue 3 + Pinia + PrimeVue 4 (Frontend), Express + Prisma 6 (Backend).
- **Architecture Compliance:** 
  - Manter padrão de resposta `{ data: [...] }`.
  - Tipagem rigorosa: **`any` é proibido**.
  - Filtros devem ser reativos e instantâneos.
- **UX/UI:**
  - Seguir paleta: Primária Laranja (`#E8410A`), Secondary Dourado (`#FFC107`).
  - Mobile-first: Zone tapping mínimo de 44x44px.

### Project Structure Notes

- Alignment with unified project structure:
  - Backend segue `routes -> controller -> service -> repository`.
  - Frontend usa stores específicas por domínio (Pinia).

### References

- [Docs FR02 e FR03]: `_bmad-output/planning-artifacts/prd.md`
- [Padrões de Nomenclatura]: `_bmad-output/planning-artifacts/architecture.md`
- [Componentes UI Visual]: `_bmad-output/planning-artifacts/ux-design-specification.md`

## Dev Agent Record

### Agent Model Used

Antigravity

### Debug Log References

### Completion Notes List

Ultimate context engine analysis completed - comprehensive developer guide created

### File List

- `backend/src/modules/products/products.validation.ts`
- `backend/src/modules/products/products.controller.ts`
- `backend/src/modules/products/products.service.ts`
- `backend/src/modules/products/products.repository.ts`
- `frontend/src/stores/menu.store.ts`
- `frontend/src/components/menu/ProductFilter.vue`
- `frontend/src/views/MenuView.vue`
