import { Request, Response, NextFunction } from 'express'
import { ProductsService } from './products.service'
import { getProductsSchema } from './products.validation'

const service = new ProductsService()

export const getProducts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { query } = getProductsSchema.parse({ query: req.query })
    const products = await service.getActiveProducts(query)
    res.json({ data: products })
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      return res.status(400).json({ error: 'Parâmetros de busca inválidos', details: error })
    }
    next(error)
  }
}
