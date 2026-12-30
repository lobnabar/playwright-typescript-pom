import { Locator, Page } from '@playwright/test';

export class WelcomePage {
  readonly page: Page;
  readonly registrationSuccessMessage: Locator;
  readonly openNewAccountLink: Locator;
  readonly transferFundsLink: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.registrationSuccessMessage = page.locator('#rightPanel');
    this.openNewAccountLink = page.getByRole('link', { name: 'Open New Account' });
    this.transferFundsLink = page.getByRole('link', { name: 'Transfer Funds' });
    this.logoutLink = page.getByRole('link', { name: 'Log Out' });
  }

  welcomeMessage(firstName: string, lastName: string): Locator {
    return this.page.getByText(`Welcome ${firstName} ${lastName}`, { exact: true });
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
  }

  async openNewAccount(): Promise<void> {
    await this.openNewAccountLink.click();
  }

  async openTransferFunds(): Promise<void> {
    await this.transferFundsLink.click();
  }
}