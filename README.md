# Playwright TypeScript POM

This project contains Playwright end-to-end UI tests for the public ParaBank demo application. The tests use the Page Object Model pattern to keep locators and page actions separate from test scenarios.

## Tech Stack

- [Playwright Test](https://playwright.dev/)
- TypeScript
- Node.js and npm
- Faker for generating unique registration data

## Project Structure

```text
.
├── pages/
│   ├── homePage.ts
│   ├── loginPage.ts
│   ├── openNewAccountPage.ts
│   ├── registerPage.ts
│   ├── transferFundsPage.ts
│   └── welcomePage.ts
├── tests/
│   └── endToEndTesting.spec.ts
├── playwright.config.ts
├── package.json
└── package-lock.json
```

## Prerequisites

- Node.js installed
- npm installed with Node.js

## Setup and Installation

Clone the repository and enter it:

```bash
git clone <repository-url>
cd playwright-typescript-pom
npm install
npx playwright install
```

## How to Run Tests

Run all configured tests:

```bash
npm test
```

Run only the end-to-end test file in Chromium:

```bash
npx playwright test tests/endToEndTesting.spec.ts --project=chromium
```

Run tests with a visible browser:

```bash
npm run test:headed
```

Open Playwright UI mode:

```bash
npx playwright test --ui
```

Chromium is the configured browser project. The browser is launched in headed mode by the current configuration.

## End-to-End Scenarios

The tests in `test.describe.serial` run in order because the later scenarios reuse the credentials and customer name created during registration:

1. **E2E-01:** Register a new user with a unique username, Faker-generated personal data, and a fixed test password.
2. **E2E-02:** Log in with the generated credentials and verify the welcome message using the registered first and last name.
3. **E2E-03:** Open a new account and verify the account-opened result.
4. **E2E-04:** Transfer $1000.00 to an available account and verify the transfer result.
5. **E2E-05:** Log in, log out, and verify that the public header is visible.

The suite uses a shared ParaBank test account lifecycle: credentials are created once by the registration test and reused by the remaining serial tests.

## HTML Report

Open the generated Playwright HTML report after a test run:

```bash
npx playwright show-report
```
