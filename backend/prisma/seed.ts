import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const products = [
    {
      name: 'Calabresa Clássica',
      description: 'Molho de tomate, mussarela, calabresa fatiada, cebola e orégano.',
      priceSmall: 35.0,
      priceMedium: 45.0,
      priceLarge: 55.0,
      imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600',
      badges: ['Mais Vendida', 'Tradicional'],
      categoryId: 'pizzas-salgadas',
    },
    {
      name: 'Margherita Especial',
      description: 'Molho de tomate, mussarela, fatias de tomate, manjericão fresco e azeite.',
      priceSmall: 32.0,
      priceMedium: 42.0,
      priceLarge: 52.0,
      imageUrl: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=600',
      badges: ['Vegetariana'],
      categoryId: 'pizzas-salgadas',
    },
    {
      name: 'Portuguesa',
      description: 'Molho de tomate, mussarela, presunto, ovos, cebola, ervilha e azeitonas.',
      priceSmall: 38.0,
      priceMedium: 48.0,
      priceLarge: 58.0,
      imageUrl: 'https://images.unsplash.com/photo-1593504049359-7b7d92c7185d?q=80&w=600',
      badges: ['Completa'],
      categoryId: 'pizzas-salgadas',
    },
    {
      name: 'Quatro Queijos',
      description: 'Molho de tomate, mussarela, catupiry, provolone e parmesão.',
      priceSmall: 40.0,
      priceMedium: 50.0,
      priceLarge: 60.0,
      imageUrl: 'https://images.unsplash.com/photo-1573821663912-569905442b1c?q=80&w=600',
      badges: ['Premium'],
      categoryId: 'pizzas-salgadas',
    },
    {
      name: 'Frango com Catupiry',
      description: 'Molho de tomate, mussarela, frango desfiado temperado e catupiry original.',
      priceSmall: 37.0,
      priceMedium: 47.0,
      priceLarge: 57.0,
      imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600',
      badges: ['Favorita'],
      categoryId: 'pizzas-salgadas',
    }
  ]

  console.log('Iniciando o seeding...')

  for (const product of products) {
    await prisma.product.upsert({
      where: { id: '' }, // This won't match, so it will create unless we add a unique field
      update: {},
      create: product,
    })
  }

  // To avoid creating duplicates if we run multiple times, 
  // since ID is a UUID and we don't have another unique field in schema,
  // we could search by name if name was unique, but it's not in the schema.
  // For now, we'll just use deleteMany to clear before seeding for a clean slate.
  // await prisma.product.deleteMany({}) // Optional: User might want to keep existing data
  
  // Alternative: search by name and upsert
  for (const productData of products) {
     const existing = await prisma.product.findFirst({
         where: { name: productData.name }
     })

     if (existing) {
         await prisma.product.update({
             where: { id: existing.id },
             data: productData
         })
     } else {
         await prisma.product.create({
             data: productData
         })
     }
  }

  console.log('Seeding finalizado com sucesso!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
