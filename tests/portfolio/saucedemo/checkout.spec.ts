import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../../pages/saucedemo/LoginPage';
import { InventoryPage } from '../../../../pages/saucedemo/InventoryPage';
import { CartPage } from '../../../../pages/saucedemo/CartPage';
import { CheckoutPage } from '../../../../pages/saucedemo/CheckoutPage';

async function openCheckout(page: import('@playwright/test').Page): Promise<CheckoutPage> {
  const login = new LoginPage(page);
  await login.open();
  await login.login();
  const inventory = new InventoryPage(page);
  await inventory.addProduct('Sauce Labs Backpack');
  await inventory.openCart();
  const cart = new CartPage(page);
  await cart.proceedToCheckout();
  return new CheckoutPage(page);
}

test.describe('SauceDemo | Checkout validation', () => {
  test('SD-011 [P1] requires first name', async ({ page }) => {
    const checkout = await openCheckout(page);
    await checkout.fillCustomerInformation({ firstName: '', lastName: 'Tester', postalCode: '201301' });
    await checkout.continueToOverview();
    await expect(checkout.errorMessage).toContainText('First Name is required');
  });

  test('SD-011 [P1] requires last name', async ({ page }) => {
    const checkout = await openCheckout(page);
    await checkout.fillCustomerInformation({ firstName: 'QA', lastName: '', postalCode: '201301' });
    await checkout.continueToOverview();
    await expect(checkout.errorMessage).toContainText('Last Name is required');
  });

  test('SD-011 [P1] requires postal code', async ({ page }) => {
    const checkout = await openCheckout(page);
    await checkout.fillCustomerInformation({ firstName: 'QA', lastName: 'Tester', postalCode: '' });
    await checkout.continueToOverview();
    await expect(checkout.errorMessage).toContainText('Postal Code is required');
  });

  test('SD-008 [P0] validates subtotal, tax and total in checkout overview', async ({ page }) => {
    const checkout = await openCheckout(page);
    await checkout.fillCustomerInformation({ firstName: 'QA', lastName: 'Architect', postalCode: '201301' });
    await checkout.continueToOverview();

    const subtotal = await checkout.subtotal();
    const tax = await checkout.tax();
    const total = await checkout.total();
    expect(subtotal).toBeGreaterThan(0);
    expect(tax).toBeGreaterThan(0);
    expect(total).toBeCloseTo(subtotal + tax, 2);
    await expect(page.getByTestId('finish')).toBeVisible();
  });
});
