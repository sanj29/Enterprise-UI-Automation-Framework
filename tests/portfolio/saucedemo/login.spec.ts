import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../../pages/saucedemo/LoginPage';
import { InventoryPage } from '../../../../pages/saucedemo/InventoryPage';

test.describe('SauceDemo | Authentication', () => {
  test('SD-001 [P0] logs in with valid credentials', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    await login.open();
    await login.login();
    await inventory.expectLoaded();
  });

  test('SD-002 [P0] blocks a locked-out user', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('locked_out_user', process.env.SAUCEDEMO_PASSWORD ?? 'secret_sauce');
    await expect(login.errorMessage).toContainText('locked out');
  });

  test('SD-003 [P0] rejects invalid credentials', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('invalid_user', 'invalid_password');
    await expect(login.errorMessage).toBeVisible();
    await expect(login.errorMessage).toContainText('Username and password do not match');
  });

  test('SD-012 [P1] logs out and blocks direct access to inventory', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login();
    await expect(page.getByTestId('inventory-container')).toBeVisible();

    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByTestId('logout-sidebar-link').click();
    await expect(login.loginButton).toBeVisible();

    await page.goto(new URL('/inventory.html', process.env.SAUCEDEMO_BASE_URL ?? 'https://www.saucedemo.com/').toString());
    await expect(login.loginButton).toBeVisible();
    await expect(page.getByTestId('inventory-container')).toHaveCount(0);
  });
});
