import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class CartPage extends BasePage {
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.checkoutButton = page.getByTestId('checkout');
  }

  async expectProduct(name: string): Promise<void> {
    await expect(this.cartItems.filter({ hasText: name })).toBeVisible();
  }

  async expectProductCount(count: number): Promise<void> {
    await expect(this.cartItems).toHaveCount(count);
  }

  async removeProduct(name: string): Promise<void> {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    await this.page.getByTestId(`remove-${slug}`).click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
