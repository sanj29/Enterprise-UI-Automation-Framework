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
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
    this.postalCodeInput = page.getByRole('textbox', { name: 'Zip/Postal Code' });
    this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
    this.finishButton = page.getByRole('button', { name: 'Finish', exact: true });
    this.errorMessage = page.locator('[data-test="error"]');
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
    const text = await this.page.locator('.summary_subtotal_label').textContent();
    return Number(text?.replace(/[^0-9.]/g, ''));
  }

  async tax(): Promise<number> {
    const text = await this.page.locator('.summary_tax_label').textContent();
    return Number(text?.replace(/[^0-9.]/g, ''));
  }

  async total(): Promise<number> {
    const text = await this.page.locator('.summary_total_label').textContent();
    return Number(text?.replace(/[^0-9.]/g, ''));
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }

  async expectOrderComplete(): Promise<void> {
    await expect(this.page.locator('.complete-header')).toHaveText('Thank you for your order!');
  }
}
