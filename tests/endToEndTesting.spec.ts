import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/registerPage';
import { HomePage } from '../pages/homePage';
import { LoginPage } from '../pages/loginPage';
import { OpenNewAccountPage } from '../pages/openNewAccountPage';
import { TransferFundsPage } from '../pages/transferFundsPage';
import { WelcomePage } from '../pages/welcomePage';

test.describe.serial('end to end test in parabank', () => {
  let username: string;
  let password: string;
  let firstName: string;
  let lastName: string;

  test('E2E-01: Register new user', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.openRegistrationPage();

    const registerPage = new RegisterPage(page);
    const registration = await registerPage.fillRegistrationForm();
    username = registration.username;
    password = registration.password;
    firstName = registration.firstName;
    lastName = registration.lastName;

    await registerPage.submitRegistrationForm();

    const welcomePage = new WelcomePage(page);
    await expect(welcomePage.welcomeMessage(firstName, lastName)).toBeVisible();
    await expect(welcomePage.registrationSuccessMessage).toContainText(
      'Your account was created successfully. You are now logged in.'
    );
  });

  test('E2E-02: Login with registered user', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    const loginPage = new LoginPage(page);
    await loginPage.login(username, password);

    const welcomePage = new WelcomePage(page);
    await expect(welcomePage.welcomeMessage(firstName, lastName)).toBeVisible();
  });

  test('E2E-03: Login and open new account', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    const loginPage = new LoginPage(page);
    await loginPage.login(username, password);

    const welcomePage = new WelcomePage(page);
    await welcomePage.openNewAccount();

    const openNewAccountPage = new OpenNewAccountPage(page);
    await openNewAccountPage.openAccount();
    await expect(openNewAccountPage.result).toContainText('Account Opened!');
    await expect(openNewAccountPage.result).toContainText('Congratulations, your account is now open.');
    await expect(openNewAccountPage.result).toContainText('Your new account number:');
  });

  test('E2E-04: Login and transfer funds', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    const loginPage = new LoginPage(page);
    await loginPage.login(username, password);

    const welcomePage = new WelcomePage(page);
    await welcomePage.openTransferFunds();

    const transferFundsPage = new TransferFundsPage(page);
    await transferFundsPage.transferFunds('1000');
    await expect(transferFundsPage.result).toContainText('Transfer Complete!');
    await expect(transferFundsPage.result).toContainText('$1000.00 has been transferred');
  });

  test('E2E-05: Login and logout', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    const loginPage = new LoginPage(page);
    await loginPage.login(username, password);

    const welcomePage = new WelcomePage(page);
    await welcomePage.logout();
    await expect(homePage.headerPanel).toContainText(
      'Solutions About Us Services Products Locations Admin Page home about contact'
    );
  });
});