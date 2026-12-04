import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../../pages/saucedemo/LoginPage';
import { InventoryPage } from '../../../../pages/saucedemo/InventoryPage';

test.describe('SauceDemo | Product inventory', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login();
    await expect(page.getByTestId('inventory-container')).toBeVisible();
  });

  test('SD-009 [P1] sorts products by name A to Z and Z to A', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy('az');
    const ascending = await inventory.productNameList();
    expect(ascending).toEqual([...ascending].sort((a, b) => a.localeCompare(b)));

    await inventory.sortBy('za');
    const descending = await inventory.productNameList();
    expect(descending).toEqual([...descending].sort((a, b) => b.localeCompare(a)));
  });

  test('SD-010 [P1] sorts products by price low to high and high to low', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy('lohi');
    const ascending = await inventory.productPriceList();
    expect(ascending).toEqual([...ascending].sort((a, b) => a - b));

    await inventory.sortBy('hilo');
    const descending = await inventory.productPriceList();
    expect(descending).toEqual([...descending].sort((a, b) => b - a));
  });
});
