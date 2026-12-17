# Sauce Demo – Playwright E2E Tests

![Playwright Tests](https://github.com/zizhen189/saucedemo-playwright/actions/workflows/playwright.yml/badge.svg)

End-to-end UI tests for [saucedemo.com](https://www.saucedemo.com), a demo e-commerce site, written in **Playwright + TypeScript**.
They run on every push and once a day on GitHub Actions in Chromium and Firefox.

## What is covered

| Area | Tests |
|---|---|
| Login | valid login, locked-out user, wrong password, empty username, empty password, blocked access to a protected page |
| Inventory | product count, sort by price (both directions), sort by name Z–A, cart badge on add / remove |
| Checkout | full purchase of two products with price, tax and total checks; required-field errors for first name, last name and postal code |

## How it is built

- **Page Object Model** – each screen has a class in `pages/` that holds its locators and actions, so a UI change is fixed in one place.
- **Custom fixtures** – `fixtures/test.ts` extends Playwright's `test` so specs receive page objects directly (`async ({ inventoryPage }) => …`).
- **Log in once** – `tests/auth.setup.ts` logs in through the UI and saves the session; the other tests reuse it instead of logging in again.
- **Data-driven tests** – invalid logins and missing checkout fields are tables of cases that generate one test each.
- **Stable locators** – elements are found by their `data-test` attributes (`testIdAttribute` in the config) or by role and text, never by CSS layout.
- **CI** – GitHub Actions type-checks, runs the suite, and uploads the HTML report (with traces for retried failures) as an artifact.

```
├── .github/workflows/playwright.yml
├── data/test-data.ts          users, password, customer details
├── fixtures/test.ts           test + page-object fixtures
├── pages/                     LoginPage, InventoryPage, CartPage, CheckoutPage
├── tests/
│   ├── auth.setup.ts          logs in once, saves the session
│   ├── login.spec.ts
│   ├── inventory.spec.ts
│   └── checkout.spec.ts
└── playwright.config.ts
```

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npx playwright install chromium firefox
npm test                 # all tests, headless
npm run test:headed      # watch them run in Chromium
npm run test:ui          # Playwright UI mode
npm run report           # open the last HTML report
```

## Next steps

- API tests for a public REST API
- Visual comparison tests (`toHaveScreenshot`) using `visual_user`
- Tests that document the known bugs of `problem_user`
