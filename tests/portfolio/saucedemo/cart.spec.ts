import { test, expect } from '../../../fixtures/test';

test.describe('SauceDemo | Shopping cart', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.login();
    await expect(page.getByTestId('inventory-container')).toBeVisible();
  });

  test('SD-004 [P0] adds one product to the cart', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.openCart();
    await cartPage.expectProduct('Sauce Labs Backpack');
    await cartPage.expectProductCount(1);
  });

  test('SD-005 [P0] adds multiple products and verifies cart contents', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.addProduct('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');
    await inventoryPage.openCart();

    await cartPage.expectProductCount(2);
    await cartPage.expectProduct('Sauce Labs Backpack');
    await cartPage.expectProduct('Sauce Labs Bike Light');
  });

  test('SD-006 [P0] removes a product from the cart', async ({ inventoryPage, cartPage, page }) => {
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.addProduct('Sauce Labs Bike Light');
    await inventoryPage.openCart();

    await cartPage.expectProductCount(2);
    await cartPage.removeProduct('Sauce Labs Backpack');
    await cartPage.expectProductCount(1);
    await cartPage.expectProduct('Sauce Labs Bike Light');
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  });
});
