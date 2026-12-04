import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async open(): Promise<void> {
    await this.page.goto(process.env.SAUCEDEMO_BASE_URL ?? 'https://www.saucedemo.com/');
    await expect(this.page.getByRole('heading', { name: 'Swag Labs' })).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async login(username = process.env.SAUCEDEMO_USERNAME ?? 'standard_user',
              password = process.env.SAUCEDEMO_PASSWORD ?? 'secret_sauce'): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
