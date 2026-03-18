import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ProductsService } from './products.service'

const mockFindAllActive = vi.fn()

vi.mock('./products.repository', () => {
  return {
    ProductsRepository: vi.fn().mockImplementation(() => {
      return {
        findAllActive: mockFindAllActive
      }
    })
  }
})

describe('ProductsService', () => {
  let service: ProductsService

  beforeEach(() => {
    vi.clearAllMocks()
    service = new ProductsService()
  })

  it('should call repository to find active products without query', async () => {
    mockFindAllActive.mockResolvedValue([{ id: '1', name: 'Pizza' }])
    
    const result = await service.getActiveProducts()
    
    expect(mockFindAllActive).toHaveBeenCalledWith(undefined)
    expect(result).toEqual([{ id: '1', name: 'Pizza' }])
  })

  it('should call repository to find active products with query', async () => {
    mockFindAllActive.mockResolvedValue([{ id: '2', name: 'Calabresa' }])
    
    const result = await service.getActiveProducts('Calabresa')
    
    expect(mockFindAllActive).toHaveBeenCalledWith('Calabresa')
    expect(result).toEqual([{ id: '2', name: 'Calabresa' }])
  })
})
