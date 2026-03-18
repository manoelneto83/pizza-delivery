<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useMenuStore } from '../stores/menu.store'
import ProductCard from '../components/ProductCard.vue'
import ProductFilter from '../components/menu/ProductFilter.vue'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import InputText from 'primevue/inputtext'
import Skeleton from 'primevue/skeleton'

const menuStore = useMenuStore()
const { filteredProducts, loading, searchQuery, selectedCategory, errorMsg } = storeToRefs(menuStore)

onMounted(() => {
  // Simulate network delay to show the fast skeleton pre-fetch
  setTimeout(() => {
    menuStore.fetchProducts()
  }, 400) // Reduced delay for better UX
})
</script>

<template>
  <div class="menu-view">
    <header class="menu-header">
      <h1>Cardápio</h1>
      
      <div class="search-container">
        <IconField iconPosition="left">
          <InputIcon class="pi pi-search" />
          <InputText 
            v-model="searchQuery" 
            placeholder="Buscar por produtos ou ingredientes..." 
            class="search-input"
          />
        </IconField>
      </div>

      <ProductFilter />
    </header>

    <main class="menu-content">
      <!-- Skeletons (4 cards defaults) -->
      <div v-if="loading" class="products-grid">
        <div v-for="i in 4" :key="i" class="skeleton-card">
          <Skeleton width="100%" height="150px" class="mb-2"></Skeleton>
          <Skeleton width="80%" height="1.5rem" class="mb-2"></Skeleton>
          <Skeleton width="100%" height="3rem" class="mb-3"></Skeleton>
          <div class="skeleton-footer">
            <Skeleton width="40%" height="2rem"></Skeleton>
            <Skeleton width="44px" height="44px" borderRadius="8px"></Skeleton>
          </div>
        </div>
      </div>

      <!-- Error state -->
      <div v-else-if="errorMsg" class="error-state">
        <i class="pi pi-exclamation-circle error-icon"></i>
        <p>{{ errorMsg }}</p>
        <button @click="menuStore.fetchProducts()" class="retry-button">Tentar Novamente</button>
      </div>

      <!-- Real Products -->
      <div v-else-if="filteredProducts.length > 0" class="products-grid">
        <ProductCard 
          v-for="product in filteredProducts" 
          :key="product.id" 
          :product="product" 
        />
      </div>

      <!-- Empty state -->
      <div v-else class="empty-state">
        <i class="pi pi-search empty-state-icon"></i>
        <p>Nenhum produto encontrado para "{{ searchQuery }}"</p>
        <button @click="searchQuery = ''" class="clear-button">Limpar Busca</button>
      </div>
    </main>
  </div>
</template>

<style scoped>
.menu-view {
  min-height: 100vh;
  background-color: var(--base-light, #FAFAFA);
  padding: 1rem;
}

.menu-header {
  margin-bottom: 2rem;
}

.menu-header h1 {
  font-size: 2rem;
  color: #333;
  margin-bottom: 1rem;
}

.search-container {
  width: 100%;
}

.search-input {
  width: 100%;
  border-radius: 8px;
  padding: 0.75rem 1rem 0.75rem 2.5rem; /* Space for icon */
}

/* Mobile-first grid: 2 columns on small screens, adjusts upwards */
.products-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

/* Tablet / Desktop breakpoints */
@media (min-width: 768px) {
  .products-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1024px) {
  .products-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.skeleton-card {
  padding: 1rem;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
}

.mb-2 {
  margin-bottom: 0.5rem;
}

.mb-3 {
  margin-bottom: 1rem;
}

.skeleton-footer {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 1rem;
  color: #666;
  text-align: center;
}

.empty-state-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  color: #ccc;
}

.clear-button {
  margin-top: 1rem;
  background-color: transparent;
  border: 1px solid var(--primary-orange, #E8410A);
  color: var(--primary-orange, #E8410A);
  padding: 0.5rem 1rem;
  border-radius: 8px;
  cursor: pointer;
}

.clear-button:hover {
  background-color: rgba(232, 65, 10, 0.1);
}

.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 1rem;
  color: #e8410a;
  text-align: center;
}

.error-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.retry-button {
  margin-top: 1rem;
  background-color: var(--primary-orange, #E8410A);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  border: none;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.retry-button:hover {
  background-color: #d13708;
}
</style>
