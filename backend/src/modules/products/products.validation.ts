import { z } from 'zod'

export const getProductsSchema = z.object({
  query: z.object({
    search: z.string().optional(),
    category: z.string().optional(),
    size: z.string().optional(),
  }),
})

export type GetProductsQuery = z.infer<typeof getProductsSchema>['query']
