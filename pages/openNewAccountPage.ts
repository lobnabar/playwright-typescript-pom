import { Locator, Page } from '@playwright/test';

export class OpenNewAccountPage {
  readonly openAccountButton: Locator;
  readonly result: Locator;

  constructor(private page: Page) {
    this.openAccountButton = page.getByRole('button', { name: 'Open New Account' });
    this.result = page.locator('#openAccountResult');
  }

  async openAccount(): Promise<void> {
    await this.openAccountButton.click();
  }
}
