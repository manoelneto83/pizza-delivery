import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useMenuStore } from './menu.store'
import api from '../services/api.service'

vi.mock('../services/api.service', () => ({
  default: {
    get: vi.fn()
  }
}))

describe('menu store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('initializes with empty products and no error', () => {
    const store = useMenuStore()
    expect(store.products).toEqual([])
    expect(store.loading).toBe(false)
    expect(store.errorMsg).toBeNull()
    expect(store.searchQuery).toBe('')
  })

  it('fetches products successfully', async () => {
    const mockProducts = [{ id: '1', name: 'Pizza', imageUrl: '', categoryId: '', isActive: true, badges: [] }]
    vi.mocked(api.get).mockResolvedValue({ data: { data: mockProducts } })
    
    const store = useMenuStore()
    await store.fetchProducts()
    
    expect(store.products).toEqual(mockProducts)
    expect(store.errorMsg).toBeNull()
  })

  it('handles fetch error correctly', async () => {
    vi.mocked(api.get).mockRejectedValue(new Error('Network Error'))
    
    const store = useMenuStore()
    await store.fetchProducts()
    
    expect(store.products).toEqual([])
    expect(store.errorMsg).toContain('Houve um problema ao carregar')
  })
})
