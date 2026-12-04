import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../../../pages/saucedemo/LoginPage';
import { InventoryPage } from '../../../../../pages/saucedemo/InventoryPage';
import { CartPage } from '../../../../../pages/saucedemo/CartPage';
import { CheckoutPage } from '../../../../../pages/saucedemo/CheckoutPage';

test('SD-E2E-001 [P0] completes a customer purchase from login to confirmation', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await login.open();
  await login.login();
  await inventory.expectLoaded();

  await inventory.addProduct('Sauce Labs Backpack');
  await inventory.addProduct('Sauce Labs Bike Light');
  await expect(inventory.cartBadge).toHaveText('2');

  await inventory.openCart();
  await cart.expectProductCount(2);
  await cart.expectProduct('Sauce Labs Backpack');
  await cart.expectProduct('Sauce Labs Bike Light');
  await cart.proceedToCheckout();

  await checkout.fillCustomerInformation({
    firstName: 'QA',
    lastName: 'Architect',
    postalCode: '201301',
  });
  await checkout.continueToOverview();

  const subtotal = await checkout.subtotal();
  const tax = await checkout.tax();
  const total = await checkout.total();
  expect(subtotal).toBeGreaterThan(0);
  expect(total).toBeCloseTo(subtotal + tax, 2);

  await checkout.finishOrder();
  await checkout.expectOrderComplete();
});
