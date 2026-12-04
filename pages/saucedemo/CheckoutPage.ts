import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export type CheckoutCustomer = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

export class CheckoutPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.finishButton = page.getByTestId('finish');
    this.errorMessage = page.getByTestId('error');
  }

  async fillCustomerInformation(customer: CheckoutCustomer): Promise<void> {
    await this.firstNameInput.fill(customer.firstName);
    await this.lastNameInput.fill(customer.lastName);
    await this.postalCodeInput.fill(customer.postalCode);
  }

  async continueToOverview(): Promise<void> {
    await this.continueButton.click();
  }

  async subtotal(): Promise<number> {
    const text = await this.page.locator('[data-test="subtotal-label"]').textContent();
    return Number(text?.replace(/[^0-9.]/g, ''));
  }

  async tax(): Promise<number> {
    const text = await this.page.locator('[data-test="tax-label"]').textContent();
    return Number(text?.replace(/[^0-9.]/g, ''));
  }

  async total(): Promise<number> {
    const text = await this.page.locator('[data-test="total-label"]').textContent();
    return Number(text?.replace(/[^0-9.]/g, ''));
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }

  async expectOrderComplete(): Promise<void> {
    await expect(this.page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
  }
}
