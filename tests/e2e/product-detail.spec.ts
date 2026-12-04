import { test, expect } from '@playwright/test';

test.describe('ficha de producto', () => {
  test('abre la ficha de un producto desde el catálogo', async ({ page }) => {
    await page.goto('/cafes/444-origin-huila');
    await page.waitForLoadState('networkidle');

    // El título del producto debe estar visible
    const productTitle = page.getByRole('heading', { name: /café/i });
    await expect(productTitle).toBeVisible();
  });

  test('muestra precio numerico en la ficha de producto', async ({ page }) => {
    await page.goto('/cafes/444-origin-huila');
    await page.waitForLoadState('networkidle');

    const price = page.locator('text=/^[0-9]+,[0-9]+$/');
    await expect(price.first()).toBeVisible();
    // El precio debe contener un número
    await expect(price.first()).toContainText(/[0-9]/);
  });
});
