import { test, expect } from '../../../fixtures/test';

test.describe('SauceDemo | Authentication', () => {
  test('SD-001 [P0] logs in with valid credentials', async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login();
    await inventoryPage.expectLoaded();
  });

  test('SD-002 [P0] blocks a locked-out user', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('locked_out_user', process.env.SAUCEDEMO_PASSWORD ?? 'secret_sauce');
    await expect(loginPage.errorMessage).toContainText('locked out');
  });

  test('SD-003 [P0] rejects invalid credentials', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('invalid_user', 'invalid_password');
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  });

  test('SD-012 [P1] logs out and blocks direct access to inventory', async ({ page, loginPage }) => {
    await loginPage.open();
    await loginPage.login();
    await expect(page.locator('.inventory_container')).toBeVisible();

    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('button', { name: 'Logout', exact: true }).click();
    await expect(loginPage.loginButton).toBeVisible();

    const baseUrl = process.env.SAUCEDEMO_BASE_URL ?? 'https://www.saucedemo.com/';
    await page.goto(new URL('/inventory.html', baseUrl).toString());
    await expect(loginPage.loginButton).toBeVisible();
    await expect(page.locator('.inventory_container')).toHaveCount(0);
  });
});
