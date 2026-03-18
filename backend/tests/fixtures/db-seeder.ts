// Basic data factory for tests
export const createProductData = (overrides = {}) => ({
  id: 'test-uuid',
  name: 'Test Pizza',
  price: 50.00,
  imageUrl: 'https://placehold.co/400x300',
  isActive: true,
  badges: [],
  categoryId: 'pizzas',
  ...overrides,
});
