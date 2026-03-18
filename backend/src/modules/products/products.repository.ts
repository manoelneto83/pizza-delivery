import { PrismaClient, Prisma } from '@prisma/client'
import { GetProductsQuery } from './products.validation'

const prisma = new PrismaClient()

export class ProductsRepository {
  async findAllActive(filters?: GetProductsQuery) {
    const where: Prisma.ProductWhereInput = {
      isActive: true,
    }

    if (filters) {
      if (filters.category) {
        where.categoryId = filters.category
      }

      if (filters.size) {
        // Filtrar produtos que tenham preço definido para o tamanho selecionado
        const sizeField = filters.size === 'P' ? 'priceSmall' : 
                         filters.size === 'M' ? 'priceMedium' : 
                         filters.size === 'G' ? 'priceLarge' : null;
        
        if (sizeField === 'priceSmall') where.priceSmall = { not: null }
        else if (sizeField === 'priceMedium') where.priceMedium = { not: null }
        else if (sizeField === 'priceLarge') where.priceLarge = { not: null }
      }

      if (filters.search) {
        where.OR = [
          { name: { contains: filters.search, mode: 'insensitive' } },
          { description: { contains: filters.search, mode: 'insensitive' } }
        ]
      }
    }

    return prisma.product.findMany({
      where,
      orderBy: { name: 'asc' }
    })
  }
}
