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
  const selectedCategory = ref<string | null>(null)
  const selectedSize = ref<string | null>(null)
  const errorMsg = ref<string | null>(null)

  const fetchProducts = async () => {
    loading.value = true
    try {
      errorMsg.value = null
      const params: Record<string, string> = {}
      if (selectedCategory.value) params.category = selectedCategory.value
      if (selectedSize.value) params.size = selectedSize.value
      
      const response = await api.get('/products', { params })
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
    let result = products.value

    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
      )
    }

    if (selectedCategory.value) {
      // If we filtered on server, this might be redundant but good for consistency
      result = result.filter(p => p.categoryId === selectedCategory.value)
    }

    return result
  })

  return {
    products,
    loading,
    searchQuery,
    selectedCategory,
    selectedSize,
    errorMsg,
    fetchProducts,
    filteredProducts
  }
})
