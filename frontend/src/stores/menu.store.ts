import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api.service'

export interface Product {
  id: string
  name: string
  description: string
  priceSmall?: number
  priceMedium?: number
  priceLarge?: number
  price?: number
  imageUrl: string
  isActive: boolean
  badges: string[] // Promoção, Novidade, Mais Pedido
  categoryId: string
}

export const useMenuStore = defineStore('menu', () => {
  const products = ref<Product[]>([])
  const loading = ref<boolean>(false)
  const searchQuery = ref<string>('')
  const errorMsg = ref<string | null>(null)

  const fetchProducts = async () => {
    loading.value = true
    try {
      errorMsg.value = null
      const response = await api.get('/products')
      products.value = response.data.data
    } catch (error) {
      console.error('Failed to fetch products', error)
      errorMsg.value = 'Houve um problema ao carregar o cardápio. Tente novamente mais tarde.'
      products.value = []
    } finally {
      loading.value = false
    }
  }

  const filteredProducts = computed(() => {
    if (!searchQuery.value) return products.value
    const query = searchQuery.value.toLowerCase()
    return products.value.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.description.toLowerCase().includes(query)
    )
  })

  return {
    products,
    loading,
    searchQuery,
    errorMsg,
    fetchProducts,
    filteredProducts
  }
})
