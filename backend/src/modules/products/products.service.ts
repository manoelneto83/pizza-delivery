import { ProductsRepository } from './products.repository'
import { GetProductsQuery } from './products.validation'

export class ProductsService {
  private repository: ProductsRepository

  constructor() {
    this.repository = new ProductsRepository()
  }

  async getActiveProducts(filters?: GetProductsQuery) {
    return this.repository.findAllActive(filters)
  }
}
