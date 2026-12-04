import { test, expect } from '../../../../fixtures/test';

test('SD-007 / SD-E2E-001 [P0] completes a customer purchase from login to confirmation', async ({
  page, loginPage, inventoryPage, cartPage, checkoutPage,
}) => {
  await loginPage.open();
  await loginPage.login();
  await inventoryPage.expectLoaded();

  await inventoryPage.addProduct('Sauce Labs Backpack');
  await inventoryPage.addProduct('Sauce Labs Bike Light');
  await expect(inventoryPage.cartBadge).toHaveText('2');

  await inventoryPage.openCart();
  await cartPage.expectProductCount(2);
  await cartPage.expectProduct('Sauce Labs Backpack');
  await cartPage.expectProduct('Sauce Labs Bike Light');
  await cartPage.proceedToCheckout();

  await checkoutPage.fillCustomerInformation({
    firstName: 'QA',
    lastName: 'Architect',
    postalCode: '201301',
  });
  await checkoutPage.continueToOverview();

  const subtotal = await checkoutPage.subtotal();
  const tax = await checkoutPage.tax();
  const total = await checkoutPage.total();
  expect(subtotal).toBeGreaterThan(0);
  expect(total).toBeCloseTo(subtotal + tax, 2);

  await checkoutPage.finishOrder();
  await checkoutPage.expectOrderComplete();
  await expect(page.getByText('Your order has been dispatched')).toBeVisible();
});
