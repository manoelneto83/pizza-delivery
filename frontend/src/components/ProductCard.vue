<script setup lang="ts">
import { computed } from 'vue'
import type { Product } from '../stores/menu.store'
import Card from 'primevue/card'

const props = defineProps<{
  product: Product
}>()

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(price)
}

const displayPrice = computed(() => {
  if (props.product.price) return props.product.price
  if (props.product.priceSmall) return props.product.priceSmall
  if (props.product.priceMedium) return props.product.priceMedium
  if (props.product.priceLarge) return props.product.priceLarge
  return 0
})

const pricePrefix = computed(() => {
  return (!props.product.price && props.product.priceSmall) ? 'A partir de ' : ''
})
</script>

<template>
  <Card class="product-card">
    <template #header>
      <div class="product-image-container">
        <img :src="product.imageUrl" :alt="product.name" class="product-image" />
        <div class="badges-container" v-if="product.badges && product.badges.length > 0">
          <span v-for="badge in product.badges" :key="badge" class="product-badge">{{ badge }}</span>
        </div>
      </div>
    </template>
    <template #title>
      <h3 class="product-name">{{ product.name }}</h3>
    </template>
    <template #subtitle>
      <p class="product-desc">{{ product.description }}</p>
    </template>
    <template #content>
      <div class="product-footer">
        <span class="product-price"><span class="price-prefix" v-if="pricePrefix">{{ pricePrefix }}</span>{{ formatPrice(displayPrice) }}</span>
        <button class="add-button" aria-label="Adicionar">
          <i class="pi pi-plus"></i>
        </button>
      </div>
    </template>
  </Card>
</template>

<style scoped>
.product-card {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  transition: transform 0.2s ease;
}

.product-card:hover {
  transform: translateY(-4px);
}

.product-image-container {
  position: relative;
  width: 100%;
  padding-top: 75%; /* 4:3 Aspect Ratio */
}

.product-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.badges-container {
  position: absolute;
  top: 8px;
  right: 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.product-badge {
  background-color: var(--secondary-gold, #FFC107);
  color: #333;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 4px 8px;
  border-radius: 4px;
  text-transform: uppercase;
}

.product-name {
  font-size: 1.1rem;
  margin: 0;
  font-weight: 700;
  color: #333;
}

.product-desc {
  font-size: 0.85rem;
  color: #666;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.product-price {
  font-weight: 700;
  font-size: 1.2rem;
  color: var(--primary-orange, #E8410A);
}

.price-prefix {
  font-size: 0.8rem;
  font-weight: 400;
  color: #666;
  margin-right: 4px;
}

/* 44x44px min tap target per UX specs */
.add-button {
  width: 44px;
  height: 44px;
  border-radius: 8px;
  background-color: var(--primary-orange, #E8410A);
  color: white;
  border: none;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.add-button:hover {
  background-color: #d13708;
}

:deep(.p-card-body) {
  padding: 1rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

:deep(.p-card-content) {
  padding: 0;
  margin-top: auto;
  padding-top: 1rem;
}
</style>
