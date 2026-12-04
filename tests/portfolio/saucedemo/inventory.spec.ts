import { test, expect } from '../../../fixtures/test';

test.describe('SauceDemo | Product inventory', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.login();
    await expect(page.getByTestId('inventory-container')).toBeVisible();
  });

  test('SD-009 [P1] sorts products by name A to Z and Z to A', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('az');
    const ascending = await inventoryPage.productNameList();
    expect(ascending).toEqual([...ascending].sort((a, b) => a.localeCompare(b)));

    await inventoryPage.sortBy('za');
    const descending = await inventoryPage.productNameList();
    expect(descending).toEqual([...descending].sort((a, b) => b.localeCompare(a)));
  });

  test('SD-010 [P1] sorts products by price low to high and high to low', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const ascending = await inventoryPage.productPriceList();
    expect(ascending).toEqual([...ascending].sort((a, b) => a - b));

    await inventoryPage.sortBy('hilo');
    const descending = await inventoryPage.productPriceList();
    expect(descending).toEqual([...descending].sort((a, b) => b - a));
  });
});
