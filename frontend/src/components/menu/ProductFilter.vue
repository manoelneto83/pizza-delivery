<script setup lang="ts">
import { useMenuStore } from '../../stores/menu.store'
import SelectButton from 'primevue/selectbutton'
import { ref, watch } from 'vue'

const menuStore = useMenuStore()

const categories = ref([
  { label: 'Todos', value: null },
  { label: 'Combos', value: 'combos' },
  { label: 'Tradicional', value: 'tradicional' },
  { label: 'Especial', value: 'especial' },
  { label: 'Premium', value: 'premium' },
  { label: 'Doce', value: 'doce' },
  { label: 'Bebidas', value: 'bebidas' }
])

const sizes = ref([
  { label: 'Todos', value: null },
  { label: 'P', value: 'P' },
  { label: 'M', value: 'M' },
  { label: 'G', value: 'G' }
])

// Watch for changes and refetch
watch([() => menuStore.selectedCategory, () => menuStore.selectedSize], () => {
  menuStore.fetchProducts()
})
</script>

<template>
  <div class="product-filters flex flex-col gap-2 py-4 px-2">
    <!-- Categories -->
    <div class="overflow-x-auto no-scrollbar pb-2">
      <SelectButton
        v-model="menuStore.selectedCategory"
        :options="categories"
        optionLabel="label"
        optionValue="value"
        class="flex flex-nowrap whitespace-nowrap"
      />
    </div>

    <!-- Sizes -->
    <div class="size-filter flex items-center gap-3">
      <SelectButton
        v-model="menuStore.selectedSize"
        :options="sizes"
        optionLabel="label"
        optionValue="value"
        class="size-selector"
      />
    </div>
  </div>
</template>

<style scoped>
.product-filter {
  display: flex;
  gap: 12px;
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.product-filter::-webkit-scrollbar {
  display: none;
}

:deep(.p-selectbutton) {
  display: flex;
  gap: 8px;
  background: transparent;
  border: none;
}

:deep(.p-button) {
  border-radius: 20px !important;
  border: 1px solid var(--color-border);
  background: white;
  color: var(--color-text);
  font-weight: 500;
  transition: all 0.2s ease;
  white-space: nowrap;
}

:deep(.p-button.p-highlight) {
  background: var(--color-primary) !important;
  color: white !important;
  border-color: var(--color-primary) !important;
}

:deep(.p-button:not(.p-highlight):hover) {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
</style>
