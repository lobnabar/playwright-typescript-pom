import { Locator, Page } from '@playwright/test';

export class OpenNewAccountPage {
  readonly openNewAccountLink: Locator;
  readonly openAccountButton: Locator;
  readonly result: Locator;

  constructor(private page: Page) {
    this.openNewAccountLink = page.getByRole('link', { name: 'Open New Account' });
    this.openAccountButton = page.getByRole('button', { name: 'Open New Account' });
    this.result = page.locator('#openAccountResult');
  }

  async openAccount(): Promise<void> {
    await this.openNewAccountLink.click();
    await this.openAccountButton.click();
  }
}
