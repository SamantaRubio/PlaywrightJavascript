# Demoblaze — Playwright + JavaScript Automation

[![Playwright Tests](https://github.com/SamantaRubio/PlaywrightJavascript/actions/workflows/playwright.yml/badge.svg)](https://github.com/SamantaRubio/PlaywrightJavascript/actions/workflows/playwright.yml)

End-to-end UI test automation for [demoblaze.com](https://www.demoblaze.com/),
built with **Playwright** and **JavaScript** following automation best practices:
Page Object Model (POM), custom fixtures, environment-driven configuration and
centralised test data.

The suite implements the **40 test cases** defined in
[`docs/user-stories`](docs/user-stories).

---

## 🧱 Tech stack & patterns

| Concern              | Choice                                                        |
| -------------------- | ------------------------------------------------------------ |
| Test runner          | `@playwright/test`                                           |
| Language             | JavaScript (ESM)                                             |
| Design pattern       | Page Object Model with reusable component objects (modals)   |
| Dependency injection | Custom Playwright **fixtures** inject ready-to-use page objects |
| Configuration        | `.env` via `dotenv` (no secrets committed)                   |
| Test data            | Centralised in `src/utils/test-data.js`                      |
| Cross-browser        | Chromium, Firefox, WebKit + a mobile profile for responsive  |

---

## 📁 Project structure

```
.
├── docs/user-stories/          # Source test cases (TC-001 … TC-040)
├── src/
│   ├── fixtures/
│   │   └── test-fixtures.js     # Extends `test` to inject page objects
│   ├── pages/
│   │   ├── BasePage.js          # Shared navbar + native-dialog helper
│   │   ├── HomePage.js          # Catalog, categories, pagination, carousel
│   │   ├── ProductPage.js       # Product details + add to cart
│   │   ├── CartPage.js          # Cart table + checkout entry point
│   │   └── components/
│   │       ├── PlaceOrderModal.js
│   │       ├── LoginModal.js
│   │       ├── SignUpModal.js
│   │       ├── ContactModal.js
│   │       └── AboutModal.js
│   └── utils/
│       ├── test-data.js         # Env-driven data + known catalog fixtures
│       └── flows.js             # Reusable multi-step flows (e.g. add to cart)
├── tests/                       # Specs grouped by feature
│   ├── home.spec.js             # TC-001, 002, 034, 035, 036, 040
│   ├── catalog.spec.js          # TC-003 … 007
│   ├── product.spec.js          # TC-008, 009, 010
│   ├── cart.spec.js             # TC-011, 012, 013, 014, 037, 038
│   ├── checkout.spec.js         # TC-015, 016, 017, 018, 039
│   ├── auth-signup.spec.js      # TC-019 … 022
│   ├── auth-login.spec.js       # TC-023 … 028
│   ├── contact.spec.js          # TC-029, 030, 031
│   └── about.spec.js            # TC-032, 033
├── global-setup.js              # Idempotently registers the login test user
├── playwright.config.js
├── .env.example                 # Template — copy to .env
└── .gitignore
```

---

## 🚀 Getting started

### 1. Install dependencies

```bash
npm install
npx playwright install
```

### 2. Configure environment

```bash
cp .env.example .env
```

The defaults work out of the box. `global-setup.js` automatically registers the
`TEST_USERNAME` / `TEST_PASSWORD` user on the Demoblaze API (idempotently)
before the suite runs, so login/logout tests have a valid account.

> 🔒 **Secrets** live only in `.env`, which is git-ignored. Never commit it.

### 3. Run the tests

```bash
npm test                  # all tests, all browsers (headless)
npm run test:headed       # headed mode
npm run test:ui           # Playwright UI mode
npm run test:smoke        # only @smoke tests
npm run test:regression   # only @regression tests
npm run report            # open the last HTML report
```

Run a single browser:

```bash
npx playwright test --project=chromium
```

---

## 🏷️ Tags

Tests carry the tags suggested in the user stories (`@smoke`, `@regression`,
`@auth`, `@cart`, `@checkout`, `@catalog`, `@negative`, `@mobile`, …). Filter
with `--grep`:

```bash
npx playwright test --grep @smoke
npx playwright test --grep "@cart|@checkout"
npx playwright test --grep-invert @mobile
```

---

## 🔄 Continuous Integration

A GitHub Actions workflow ([`.github/workflows/playwright.yml`](.github/workflows/playwright.yml))
runs the full suite on **every pull request targeting `main`**, so changes are
gated before they can be merged. It installs dependencies, downloads the
browsers and uploads the HTML report as a build artifact.

Credentials default to the public sandbox values, so it works with zero setup.
To point at a private environment, set `TEST_USERNAME` / `TEST_PASSWORD` as
repository **secrets** and `BASE_URL` as a repository **variable**.

To enforce it as a required check: in GitHub go to **Settings → Branches → Branch
protection rules** for `main` and mark the *E2E tests* check as required.

## 🧪 Implementation notes

- **Native dialogs:** Demoblaze uses `alert()` for sign-up, login, contact and
  add-to-cart feedback. `BasePage.captureDialog()` captures the message and
  accepts the dialog so specs can assert on it.
- **Successful purchase** renders a SweetAlert (not a native dialog), handled by
  `PlaceOrderModal`.
- **Session isolation:** each test runs in a fresh browser context, which is why
  TC-038 (empty cart for a new session) holds without extra cleanup.
- **Login password encoding:** Demoblaze base64-encodes passwords client-side,
  so `global-setup.js` mirrors that when pre-registering the test user.
```
