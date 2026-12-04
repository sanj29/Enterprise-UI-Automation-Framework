import { test, expect } from '../../../fixtures/test';

async function openCheckout(
  loginPage: import('../../../pages/saucedemo/LoginPage').LoginPage,
  inventoryPage: import('../../../pages/saucedemo/InventoryPage').InventoryPage,
  cartPage: import('../../../pages/saucedemo/CartPage').CartPage,
): Promise<void> {
  await loginPage.open();
  await loginPage.login();
  await inventoryPage.addProduct('Sauce Labs Backpack');
  await inventoryPage.openCart();
  await cartPage.proceedToCheckout();
}

test.describe('SauceDemo | Checkout validation', () => {
  test('SD-011 [P1] requires first name', async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => {
    await openCheckout(loginPage, inventoryPage, cartPage);
    await checkoutPage.fillCustomerInformation({ firstName: '', lastName: 'Tester', postalCode: '201301' });
    await checkoutPage.continueToOverview();
    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });

  test('SD-011 [P1] requires last name', async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => {
    await openCheckout(loginPage, inventoryPage, cartPage);
    await checkoutPage.fillCustomerInformation({ firstName: 'QA', lastName: '', postalCode: '201301' });
    await checkoutPage.continueToOverview();
    await expect(checkoutPage.errorMessage).toContainText('Last Name is required');
  });

  test('SD-011 [P1] requires postal code', async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => {
    await openCheckout(loginPage, inventoryPage, cartPage);
    await checkoutPage.fillCustomerInformation({ firstName: 'QA', lastName: 'Tester', postalCode: '' });
    await checkoutPage.continueToOverview();
    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });

  test('SD-008 [P0] validates subtotal, tax and total in checkout overview', async ({ loginPage, inventoryPage, cartPage, checkoutPage, page }) => {
    await openCheckout(loginPage, inventoryPage, cartPage);
    await checkoutPage.fillCustomerInformation({ firstName: 'QA', lastName: 'Architect', postalCode: '201301' });
    await checkoutPage.continueToOverview();

    const subtotal = await checkoutPage.subtotal();
    const tax = await checkoutPage.tax();
    const total = await checkoutPage.total();
    expect(subtotal).toBeGreaterThan(0);
    expect(tax).toBeGreaterThan(0);
    expect(total).toBeCloseTo(subtotal + tax, 2);
    await expect(page.getByRole('button', { name: 'Finish' })).toBeVisible();
  });
});
