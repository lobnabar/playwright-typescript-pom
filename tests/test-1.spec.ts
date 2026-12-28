import { test, expect } from '@playwright/test';
import { RegisterPagePage } from '../pages/registerPage';
import { HomePage } from '../pages/homePage';
import { OpenNewAccountPage } from '../pages/openNewAccountPage';
import { TransferFundsPage } from '../pages/transferFundsPage';

test('register new user in parabank', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();
  await homePage.openRegistrationPage();
  const registerPage = new RegisterPagePage(page);
  const registration = await registerPage.fillRegistrationForm();

  await registerPage.submitRegistrationForm();
  await expect(registerPage.welcomeMessage(registration.username)).toBeVisible();
  await expect(registerPage.registrationSuccessMessage).toContainText('Your account was created successfully. You are now logged in.');

  const openNewAccountPage = new OpenNewAccountPage(page);
  await openNewAccountPage.openAccount();
  await expect(openNewAccountPage.result).toContainText('Account Opened!');
  await expect(openNewAccountPage.result).toContainText('Congratulations, your account is now open.');
  await expect(openNewAccountPage.result).toContainText('Your new account number:');

  const transferFundsPage = new TransferFundsPage(page);
  await transferFundsPage.transferFunds('1000');
  await expect(transferFundsPage.result).toContainText('Transfer Complete!');
  await expect(transferFundsPage.result).toContainText('$1000.00 has been transferred');

  await homePage.logout();
  await expect(homePage.headerPanel).toContainText('Solutions About Us Services Products Locations Admin Page home about contact');
});