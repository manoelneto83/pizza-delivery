import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export class ProductsRepository {
  async findAllActive(query?: string) {
    if (query) {
      return prisma.product.findMany({
        where: {
          isActive: true,
          OR: [
            { name: { contains: query, mode: 'insensitive' } },
            { description: { contains: query, mode: 'insensitive' } }
          ]
        }
      })
    }
    
    return prisma.product.findMany({
      where: { isActive: true }
    })
  }
}
