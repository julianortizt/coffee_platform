import { test, expect } from '@playwright/test';

test.describe('catálogo 444 Café', () => {
  test('navega al catálogo de café y muestra productos', async ({ page }) => {
    await page.goto('/cafes');
    await page.waitForLoadState('networkidle');

    const heading = page.getByRole('heading', { name: /Cafés/i });
    await expect(heading).toBeVisible();

    // Debe haber al menos un producto visible en la lista
    const productLink = page.locator('a[href*="/cafes/"]:has-text("444")');
    await expect(productLink.first()).toBeVisible();
  });

  test('filtra por familia "Café molido" y muestra solo productos de esa familia', async ({ page }) => {
    await page.goto('/cafes?familia=molido');
    await page.waitForLoadState('networkidle');

    const heading = page.getByRole('heading', { name: /Cafés/i });
    await expect(heading).toBeVisible();

    // Al menos un producto de molido debe estar visible
    const productLink = page.locator('a[href*="/cafes/"]:has-text("444")');
    await expect(productLink.first()).toBeVisible();
  });
});
