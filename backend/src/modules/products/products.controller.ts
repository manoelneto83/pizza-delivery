import { Request, Response, NextFunction } from 'express'
import { z } from 'zod'
import { ProductsService } from './products.service'

const service = new ProductsService()

const getProductsQuerySchema = z.object({
  q: z.string().optional()
})

export const getProducts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { q } = getProductsQuerySchema.parse(req.query)
    const products = await service.getActiveProducts(q)
    
    // API schema compliance
    res.json({ data: products })
  } catch (error) {
    if (error instanceof z.ZodError) {
      next({ status: 400, message: 'Invalid query parameters', code: 'VALIDATION_ERROR' })
    } else {
      next(error)
    }
  }
}
