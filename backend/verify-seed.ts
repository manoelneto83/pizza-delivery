import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const count = await prisma.product.count()
  console.log(`Existem ${count} produtos no banco de dados.`)
  
  const products = await prisma.product.findMany({ take: 2 })
  console.log('Exemplos:', JSON.stringify(products, null, 2))
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
