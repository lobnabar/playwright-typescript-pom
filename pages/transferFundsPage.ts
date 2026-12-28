  import { Locator, Page } from '@playwright/test';

export class TransferFundsPage {
    readonly transferFundsLink: Locator;
    readonly amountInput: Locator;
    readonly destinationAccountSelect: Locator;
    readonly transferButton: Locator;
    readonly result: Locator;

    constructor(private page: Page) {
      this.transferFundsLink = page.getByRole('link', { name: 'Transfer Funds' });
      this.amountInput = page.locator('#amount');
      this.destinationAccountSelect = page.locator('#toAccountId');
      this.transferButton = page.getByRole('button', { name: 'Transfer' });
      this.result = page.locator('#showResult');
    }

    async transferFunds(amount: string): Promise<void> {
      await this.transferFundsLink.click();
      await this.amountInput.fill(amount);

      const availableAccounts = await this.destinationAccountSelect.locator('option').evaluateAll(
        (options) => options.map((option) => (option as HTMLOptionElement).value).filter(Boolean)
      );
      if (availableAccounts.length === 0) {
        await this.destinationAccountSelect.locator('option[value]:not([value=""])').first().waitFor({ state: 'attached' });
      }

      const accountId = await this.destinationAccountSelect.locator('option[value]:not([value=""])').first().getAttribute('value');
      if (!accountId) {
        throw new Error('No destination account is available for transfer.');
      }

      await this.destinationAccountSelect.selectOption(accountId);
      await this.transferButton.click();
    }
  }
