import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class CartPage extends BasePage {
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout', exact: true });
  }

  async expectProduct(name: string): Promise<void> {
    await expect(this.cartItems.filter({ hasText: name })).toBeVisible();
  }

  async expectProductCount(count: number): Promise<void> {
    await expect(this.cartItems).toHaveCount(count);
  }

  async removeProduct(name: string): Promise<void> {
    const item = this.cartItems.filter({ hasText: name });
    await item.getByRole('button', { name: 'Remove', exact: true }).click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
