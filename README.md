# Overview

This is a Playwright test automation framework for web testing.

## Project Structure

- `p/fixtures/`: Test fixtures for authentication, base setup, and API usage.
- `p/hooks/`: Test hooks.
- `p/pages/`: Page object models (basePage, loginPage, zaloPage).
- `tests/`: Test specifications.
- `test-data/`: Test data files.
- `utils/`: Utility functions.

## Setup

1. Install dependencies:
   npm install

2. Install Playwright browsers:
   npx playwright install

3. Install Allure reporter:

- pluggin:
  npm install -D allure-playwright
- command line:
  npm install -D allure-commandline

4. Husky (tự chạy các tool: ESLint, Prettier để kiểm tra và sửa lỗi code ở những file đã git add = sau khi commit nó sẽ run)
   npm install husky lint-staged --save-dev
   npx husky init

## Running Tests

- Run all tests(e2e test):
  npx playwright test

- Run tests in headed mode:
  npx playwright test --headed

- Run specific test file:
  npx playwright test tests/login.spec.ts

- Run the tests with allure-playwright reporter
  npx playwright test --reporter=line,allure-playwright
  npx allure generate ./allure-results --clean

- Generate and view report:
  npx playwright show-report
  npx allure open ./allure-report

## Configuration

See `playwright.config.ts` for test configuration options.

## Contributing

1. Write tests in the `tests/` directory.
2. Use page objects from `p/pages/` for better maintainability.
3. Add fixtures in `p/fixtures/` for reusable test setup.
