import { describe, it, expect } from 'vitest';
import request from 'supertest';
import express from 'express';
import { productsRouter } from '../../src/modules/products/products.routes';

const app = express();
app.use('/api/v1/products', productsRouter);

describe('GET /api/v1/products', () => {
  it('should return active products', async () => {
    const res = await request(app).get('/api/v1/products');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('data');
  });

  it('should filter products by query parameter q', async () => {
    const res = await request(app).get('/api/v1/products?q=Calabresa');
    expect(res.status).toBe(200);
    expect(res.body.data).toBeInstanceOf(Array);
  });
});
