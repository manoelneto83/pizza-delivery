import { test, expect } from '@playwright/test';

test.describe('Menu View E2E', () => {
  test('should display menu and filter Calabresa', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toHaveText('Cardápio');
    await expect(page.locator('.skeleton-card')).toHaveCount(0, { timeout: 10000 });
    
    await page.fill('input.search-input', 'Calabresa');
    await expect(page.locator('.product-card')).toBeVisible();
  });
});
