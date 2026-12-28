import{ Locator, Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly registerLink: Locator;
  readonly logoutLink: Locator;
  readonly headerPanel: Locator;
constructor(page: Page) {
    this.page = page;
    this.registerLink = page.getByRole('link', { name: 'Register' });
    this.logoutLink = page.getByRole('link', { name: 'Log Out' });
    this.headerPanel = page.locator('#headerPanel');
}
async goto() {
    await this.page.goto('https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC');
  
    }

async openRegistrationPage(): Promise<void> {
    await this.registerLink.click();
}

async logout(): Promise<void> {
    await this.logoutLink.click();
}
}
