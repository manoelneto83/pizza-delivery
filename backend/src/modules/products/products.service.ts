import { ProductsRepository } from './products.repository'

export class ProductsService {
  private repository: ProductsRepository

  constructor() {
    this.repository = new ProductsRepository()
  }

  async getActiveProducts(query?: string) {
    return this.repository.findAllActive(query)
  }
}
