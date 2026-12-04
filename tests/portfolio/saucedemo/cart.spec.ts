import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../../pages/saucedemo/LoginPage';
import { InventoryPage } from '../../../../pages/saucedemo/InventoryPage';
import { CartPage } from '../../../../pages/saucedemo/CartPage';

test.describe('SauceDemo | Shopping cart', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login();
    await expect(page.getByTestId('inventory-container')).toBeVisible();
  });

  test('SD-004 [P0] adds one product to the cart', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addProduct('Sauce Labs Backpack');
    await expect(inventory.cartBadge).toHaveText('1');
    await inventory.openCart();
    await new CartPage(page).expectProduct('Sauce Labs Backpack');
    await new CartPage(page).expectProductCount(1);
  });

  test('SD-005 [P0] adds multiple products and verifies cart contents', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addProduct('Sauce Labs Backpack');
    await inventory.addProduct('Sauce Labs Bike Light');
    await expect(inventory.cartBadge).toHaveText('2');
    await inventory.openCart();

    const cart = new CartPage(page);
    await cart.expectProductCount(2);
    await cart.expectProduct('Sauce Labs Backpack');
    await cart.expectProduct('Sauce Labs Bike Light');
  });

  test('SD-006 [P0] removes a product from the cart', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addProduct('Sauce Labs Backpack');
    await inventory.addProduct('Sauce Labs Bike Light');
    await inventory.openCart();

    const cart = new CartPage(page);
    await cart.expectProductCount(2);
    await cart.removeProduct('Sauce Labs Backpack');
    await cart.expectProductCount(1);
    await cart.expectProduct('Sauce Labs Bike Light');
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  });
});
