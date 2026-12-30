import{ Locator, Page } from '@playwright/test';
import { faker } from '@faker-js/faker';
export class RegisterPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly zipCodeInput: Locator;
  readonly phoneNumberInput: Locator;
  readonly ssnInput: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly repeatedPasswordInput: Locator
  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('#customer\\.firstName');
    this.lastNameInput = page.locator('#customer\\.lastName');
    this.addressInput = page.locator('#customer\\.address\\.street');
    this.cityInput = page.locator('#customer\\.address\\.city');
    this.stateInput = page.locator('#customer\\.address\\.state');
    this.zipCodeInput = page.locator('#customer\\.address\\.zipCode');
    this.phoneNumberInput = page.locator('#customer\\.phoneNumber');
    this.ssnInput = page.locator('#customer\\.ssn');
    this.usernameInput = page.locator('#customer\\.username');
    this.passwordInput = page.locator('#customer\\.password');
    this.repeatedPasswordInput = page.locator('#repeatedPassword');
    }
    async fillRegistrationForm(): Promise<{
      username: string;
      password: string;
      firstName: string;
      lastName: string;
    }> {
      const username = `test${Date.now()}`;
      const password = 'Test1234!';
      const firstName = faker.person.firstName();
      const lastName = faker.person.lastName();

      await this.firstNameInput.fill(firstName);
      await this.lastNameInput.fill(lastName);
      await this.addressInput.fill(faker.location.streetAddress());
      await this.cityInput.fill(faker.location.city());
      await this.stateInput.fill(faker.location.state());
      await this.zipCodeInput.fill(faker.location.zipCode());
      await this.phoneNumberInput.fill(faker.phone.number());
      await this.ssnInput.fill(faker.string.numeric(9));
      await this.usernameInput.fill(username);
      await this.passwordInput.fill(password);
      await this.repeatedPasswordInput.fill(password);

      return { username, password, firstName, lastName };
    }
    async submitRegistrationForm() {
      await this.page.getByRole('button', { name: 'Register' }).click();
    }

}
