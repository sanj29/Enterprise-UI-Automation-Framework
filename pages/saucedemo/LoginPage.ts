import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByTestId('username');
    this.passwordInput = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.errorMessage = page.getByTestId('error');
  }

  async open(): Promise<void> {
    await this.page.goto(process.env.SAUCEDEMO_BASE_URL ?? 'https://www.saucedemo.com/');
    await expect(this.loginButton).toBeVisible();
  }

  async login(username = process.env.SAUCEDEMO_USERNAME ?? 'standard_user',
              password = process.env.SAUCEDEMO_PASSWORD ?? 'secret_sauce'): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
