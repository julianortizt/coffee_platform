import { test, expect } from '@playwright/test';

test.describe('Business Center · acceso restringido', () => {
  test('sin sesión redirige cualquier ruta de /admin al login', async ({ page }) => {
    await page.goto('/admin/pedidos');

    await expect(page).toHaveURL(/\/admin\/login\?next=%2Fadmin%2Fpedidos/);
    await expect(page.getByRole('heading', { name: 'Iniciar sesión' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toHaveCount(0);
  });

  test('el login con credenciales inválidas muestra error y no abre el panel', async ({ page }) => {
    await page.goto('/admin/login');

    await page.getByLabel('Correo corporativo').fill('persona@example.com');
    await page.getByLabel('Contraseña').fill('incorrecta');
    await page.getByRole('button', { name: /Entrar al Business Center/i }).click();

    await expect(page.locator('form').getByRole('alert')).toContainText('no tiene acceso');
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test('el seed de administración abre el panel y la sesión persiste', async ({ page }) => {
    await page.goto('/admin/login');

    await page.getByLabel('Correo corporativo').fill('admin@444cafe.com');
    await page.getByLabel('Contraseña').fill('444cafe');
    await page.getByRole('button', { name: /Entrar al Business Center/i }).click();

    await expect(page).toHaveURL(/\/admin$/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

    await page.reload();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });

  test('las rutas de /admin envían cabecera noindex', async ({ request }) => {
    const response = await request.get('/admin/login');
    expect(response.status()).toBe(200);
    expect(response.headers()['x-robots-tag']).toBe('noindex, nofollow');
  });
});
