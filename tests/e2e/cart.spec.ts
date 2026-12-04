import { test, expect } from '@playwright/test';

test.describe('carrito de compras', () => {
  test('el carrito está vacío al entrar al sitio', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const cartBadge = page.locator('[data-cart-badge]');
    const cartCount = cartBadge.locator('span');

    // Si existe el badge, debe mostrar 0 o estar vacío
    if (await cartBadge.isVisible()) {
      await expect(cartCount).toHaveText('0');
    }
  });
});
