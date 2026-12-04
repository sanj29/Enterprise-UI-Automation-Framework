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
    this.inventoryItems = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
    this.sortDropdown = page.locator('[data-test="product_sort_container"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page.locator('.title')).toHaveText('Products');
    await expect(this.inventoryItems.first()).toBeVisible();
  }

  private productCard(name: string): Locator {
    return this.inventoryItems.filter({ has: this.page.getByText(name, { exact: true }) });
  }

  async addProduct(name: string): Promise<void> {
    await this.productCard(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeProduct(name: string): Promise<void> {
    await this.productCard(name).getByRole('button', { name: 'Remove' }).click();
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
    await this.page.locator('.shopping_cart_link').click();
  }
}
