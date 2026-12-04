# Enterprise Playwright TypeScript Framework

A portfolio-grade UI automation framework built with **Playwright Test** and **TypeScript**. It demonstrates maintainable test architecture, reusable page objects and fixtures, cross-browser execution, business-critical end-to-end testing, actionable reporting, and CI automation.

The portfolio currently covers two applications:
- **TodoMVC** for core UI automation patterns.
- **SauceDemo / Swag Labs** for an end-to-end e-commerce customer journey.

## What this framework demonstrates

- Strict TypeScript and Playwright Test configuration
- Page Object Model with a shared base page
- Custom Playwright fixtures for page-object dependency injection
- Chromium, Firefox, and WebKit projects
- Smoke and full regression execution profiles
- Authentication positive and negative testing
- E-commerce inventory, cart, checkout, and order confirmation flows
- Checkout business-rule and monetary total validation
- Parallel execution and CI retry strategy
- Screenshots, video, and trace capture on failures
- HTML and list reporting
- GitHub Actions cross-browser pipeline
- Portfolio test suite isolated from older learning experiments

## Architecture

```text
.
├── .github/workflows/playwright.yml
├── fixtures/test.ts
├── pages/
│   ├── BasePage.ts
│   ├── TodoPage.ts
│   └── saucedemo/
│       ├── LoginPage.ts
│       ├── InventoryPage.ts
│       ├── CartPage.ts
│       └── CheckoutPage.ts
├── tests/
│   ├── portfolio/
│   │   ├── todo/todo.spec.ts
│   │   └── saucedemo/
│   │       ├── login.spec.ts
│   │       ├── inventory.spec.ts
│   │       ├── cart.spec.ts
│   │       ├── checkout.spec.ts
│   │       └── e2e/complete-purchase.spec.ts
│   ├── mytests/              # Existing learning examples; excluded from portfolio CI
│   └── example.spec.ts
├── tests-examples/           # Original Playwright learning sample
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

## Applications under test

### TodoMVC

Base URL: `https://demo.playwright.dev/todomvc`

The TodoMVC suite demonstrates adding, completing, filtering, and persisting tasks.

### SauceDemo (Swag Labs)

Base URL: `https://www.saucedemo.com/`

The SauceDemo suite covers the following critical journeys:

| Scenario ID | Priority | Coverage |
|---|---|---|
| SD-001 | P0 | Successful login |
| SD-002 | P0 | Locked-out user cannot log in |
| SD-003 | P0 | Invalid credentials are rejected |
| SD-004 | P0 | Add a single product to cart |
| SD-005 | P0 | Add multiple products and verify cart contents |
| SD-006 | P0 | Remove a product and verify cart state |
| SD-007 | P0 | Complete a customer purchase |
| SD-008 | P0 | Validate subtotal, tax, and total |
| SD-009 | P1 | Sort product names A–Z and Z–A |
| SD-010 | P1 | Sort product prices low–high and high–low |
| SD-011 | P1 | Validate each required checkout field |
| SD-012 | P1 | Logout and block direct access to inventory |
| SD-E2E-001 | P0 | Full purchase journey from login to confirmation |

The checkout validation scenario is split into separate tests for first name, last name, and postal code. The full purchase journey adds two products, validates the cart and totals, finishes checkout, and verifies confirmation.

## Prerequisites

- Node.js 22 or later
- npm
- Git

## Quick start

```bash
git clone https://github.com/sanj29/Learn_playwright_with_typescript.git
cd Learn_playwright_with_typescript
npm ci
npx playwright install
npm run typecheck
npm test
```

## Run tests

```bash
# Full portfolio regression
npm test

# P0 smoke scenarios only
npm run test:smoke

# Full regression (P0 + P1)
npm run test:regression

# Browser-specific runs
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Developer tools
npm run test:headed
npm run test:ui
npm run test:debug
npm run typecheck
npm run report
```

Install all browser binaries locally with:

```bash
npx playwright install chromium firefox webkit
```

## Configuration and test credentials

SauceDemo uses its public demo account by default. Override the values through environment variables when needed:

| Variable | Default | Purpose |
|---|---|---|
| `SAUCEDEMO_BASE_URL` | `https://www.saucedemo.com/` | SauceDemo application URL |
| `SAUCEDEMO_USERNAME` | `standard_user` | Default happy-path account |
| `SAUCEDEMO_PASSWORD` | `secret_sauce` | Public demo password |

Example:

```bash
SAUCEDEMO_USERNAME=standard_user SAUCEDEMO_PASSWORD=secret_sauce npm run test:smoke
```

Do not commit private credentials, access tokens, or customer data. Use GitHub Actions secrets for any non-public environment.

## CI/CD

GitHub Actions runs the portfolio suite against Chromium, Firefox, and WebKit. Each browser job installs its required browser dependencies, runs TypeScript checks and dependency auditing, executes the matching Playwright project, and uploads the HTML report and test results as workflow artifacts.

See [the Playwright workflow](.github/workflows/playwright.yml).

## Design principles

1. Keep test intent readable and business-focused.
2. Keep selectors and page interactions inside page objects.
3. Use Playwright fixtures for page-object lifecycle and dependency injection.
4. Prefer web-first assertions over fixed sleeps.
5. Keep test data deterministic and independent.
6. Validate business outcomes, not only element visibility.
7. Preserve traces and reports to make failures diagnosable.
8. Keep smoke checks fast and regression coverage comprehensive.

## Pull request acceptance criteria

- [x] Framework configuration and TypeScript strict mode
- [x] Page Object Model and reusable custom fixtures
- [x] Portfolio test suite isolated from legacy learning examples
- [x] Chromium, Firefox, and WebKit browser projects
- [x] TodoMVC regression coverage
- [x] SauceDemo P0 and P1 scenario implementation
- [x] Smoke and full regression commands
- [x] CI execution with failure diagnostics and retained artifacts
- [x] README setup, configuration, architecture, and scenario documentation
- [ ] Current dependency lockfile with no high/critical npm audit findings
- [ ] Clean install, TypeScript check, and all cross-browser tests passing on the final PR commit
- [ ] Human review and approval before merge

A green run on an earlier commit is not final acceptance evidence. Review the checks attached to the latest PR commit before merging.

## Existing learning examples

The original learning tests under `tests/mytests` and `tests-examples` are retained for reference. The portfolio CI suite is intentionally scoped to `tests/portfolio` so older examples do not interfere with repeatable CI execution.

## License

The package currently retains its existing ISC license metadata. Add or confirm the repository's license file before accepting external contributions or reusing this framework commercially.
