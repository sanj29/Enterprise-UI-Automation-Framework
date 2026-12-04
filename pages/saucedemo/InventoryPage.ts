import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class InventoryPage extends BasePage {
  readonly inventoryItems: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    super(page);
    this.inventoryItems = page.getByTestId('inventory-item');
    this.productNames = page.locator('[data-test="inventory-item-name"]');
    this.productPrices = page.locator('[data-test="inventory-item-price"]');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page.getByText('Products', { exact: true })).toBeVisible();
    await expect(this.inventoryItems.first()).toBeVisible();
  }

  private productSlug(name: string): string {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  async addProduct(name: string): Promise<void> {
    await this.page.getByTestId(`add-to-cart-${this.productSlug(name)}`).click();
  }

  async removeProduct(name: string): Promise<void> {
    await this.page.getByTestId(`remove-${this.productSlug(name)}`).click();
  }

  async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortDropdown.selectOption(value);
  }

  async productNameList(): Promise<string[]> {
    return this.productNames.allTextContents();
  }

  async productPriceList(): Promise<number[]> {
    const values = await this.productPrices.allTextContents();
    return values.map(value => Number(value.replace('$', '').trim()));
  }

  async openCart(): Promise<void> {
    await this.page.getByTestId('shopping-cart-link').click();
  }
}
