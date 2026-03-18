import express from 'express'
import cors from 'cors'
import { productsRouter } from './modules/products/products.routes'

const app = express()

app.use(cors())
app.use(express.json())

// API Routes
app.use('/api/v1/products', productsRouter)

// Global Error Handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err)
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
    code: err.code || 'INTERNAL_ERROR'
  })
})

export { app }
