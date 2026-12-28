# Playwright TypeScript POM

This project automates end-to-end UI test cases for the Parabank demo application using Playwright and TypeScript. Page objects keep page-specific locators and actions organized separately from test specifications.

## Tech Stack

- [Playwright Test](https://playwright.dev/)
- TypeScript
- Node.js and npm

## Project Structure

```text
.
├── pages/                    Page objects and UI actions
├── tests/                    End-to-end test specifications
│   └── test-1.spec.ts        Parabank registration, account, and transfer flow
├── playwright.config.ts      Playwright test configuration
├── package.json              Dependencies and npm scripts
└── package-lock.json         Locked dependency versions
```

## Prerequisites

- Node.js installed
- npm installed (included with Node.js)

## Setup & Installation

Clone the repository and enter its directory:

```bash
git clone <repository-url>
cd <repository-directory>
```

Install dependencies and Playwright browsers:

```bash
npm install
npx playwright install
```

## How to Run Tests

Run all tests:

```bash
npx playwright test
```

Run a specific test file. For example:

```bash
npx playwright test test_1.spec.ts
```

In this repository, the test file is named `tests/test-1.spec.ts`, so run it with:

```bash
npx playwright test tests/test-1.spec.ts
```

Run tests with a visible browser window or open Playwright UI mode:

```bash
npx playwright test --headed
npx playwright test --ui
```

Tests are configured to run in Chromium. The current end-to-end scenario registers a user, opens an account, transfers funds, and logs out on the public Parabank demo site.

## HTML Report

Open the generated Playwright HTML report after a test run:

```bash
npx playwright show-report
```
