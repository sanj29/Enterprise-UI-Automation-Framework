# Enterprise UI Automation Framework

[![Playwright Portfolio Tests](https://github.com/sanj29/Enterprise-UI-Automation-Framework/actions/workflows/playwright.yml/badge.svg?branch=master)](https://github.com/sanj29/Enterprise-UI-Automation-Framework/actions/workflows/playwright.yml)
![Playwright](https://img.shields.io/badge/Playwright-TypeScript-2EAD33?logo=playwright&logoColor=white)
![Browsers](https://img.shields.io/badge/Browsers-Chromium%20%7C%20Firefox%20%7C%20WebKit-blue)

A scalable and maintainable UI test automation framework developed using **Playwright Test and TypeScript**. The framework follows the Page Object Model (POM) design pattern and uses reusable custom fixtures to support structured test development, execution, and maintenance. It supports cross-browser automation across **Chromium, Firefox, and WebKit**, with automated execution through GitHub Actions.

The framework provides end-to-end coverage for authentication, product inventory, shopping cart, and checkout workflows, together with HTML and JSON reporting, screenshots, videos, and trace-based failure diagnostics.

**Repository:** [sanj29/Enterprise-UI-Automation-Framework](https://github.com/sanj29/Enterprise-UI-Automation-Framework)

## At a glance

| Area | Implementation |
|---|---|
| Language / runner | TypeScript, Playwright Test |
| Design | Page Object Model, shared base page, custom fixtures |
| Browsers | Chromium, Firefox, WebKit |
| Applications | TodoMVC and SauceDemo / Swag Labs |
| Test profiles | P0 smoke and full regression |
| Diagnostics | HTML + JSON reports, screenshots, video, traces |
| CI | GitHub Actions browser matrix, Node.js 22 |

## Architecture

The test layer expresses business scenarios; fixtures construct and provide page objects; page objects encapsulate selectors and user interactions; Playwright handles browser execution and assertions.

```mermaid
flowchart TD
    A[GitHub Actions / Local CLI] --> B[Playwright Test Runner]
    B --> C[Custom Fixtures]
    C --> D[Page Objects]
    D --> E[Base Page]
    D --> F[TodoMVC Pages]
    D --> G[SauceDemo Pages]
    F --> H[TodoMVC Web App]
    G --> I[SauceDemo Web App]
    B --> J[Assertions and Test Results]
    J --> K[HTML / JSON Reports]
    J --> L[Screenshots / Video / Trace]
    K --> M[CI Job Summary and Artifacts]
```

### Key capabilities

- Strict TypeScript configuration and Playwright Test conventions.
- Page Object Model with a shared base page.
- Custom fixtures for page-object lifecycle and dependency injection.
- Chromium, Firefox, and WebKit projects.
- P0 smoke and full regression execution.
- Login positive/negative paths, inventory, cart, checkout, and complete purchase journeys.
- Checkout monetary validation for subtotal, tax, and total.
- Parallel execution, CI retries, and failure diagnostics.
- GitHub Actions job summaries plus downloadable HTML and test artifacts.

## Test coverage

### TodoMVC
Covers task creation, completion, filtering, and persistence using the public Playwright demo application.

### SauceDemo / Swag Labs

| ID | Priority | Scenario |
|---|---|---|
| SD-001–003 | P0 | Successful login, locked-out user, invalid credentials |
| SD-004–006 | P0 | Add/remove products and validate cart |
| SD-007–008 | P0 | Complete purchase and validate order totals |
| SD-009–010 | P1 | Sort inventory by name and price |
| SD-011 | P1 | Validate required checkout fields |
| SD-012 | P1 | Logout and protect inventory route |
| SD-E2E-001 | P0 | End-to-end purchase journey |

## Quick start

**Prerequisites:** Node.js 22+, npm, and Git.

```bash
git clone https://github.com/sanj29/Enterprise-UI-Automation-Framework.git
cd Learn_playwright_with_typescript
npm ci
npx playwright install
npm run typecheck
npm test
```

### Useful commands

```bash
npm run test:smoke       # P0 scenarios
npm run test:regression  # Full regression suite
npm run test:chromium
npm run test:firefox
npm run test:webkit
npm run test:headed
npm run test:ui
npm run test:debug
npm run report           # Open the latest HTML report
npm run typecheck
```

### Configuration

| Variable | Default | Purpose |
|---|---|---|
| `SAUCEDEMO_BASE_URL` | `https://www.saucedemo.com/` | SauceDemo URL |
| `SAUCEDEMO_USERNAME` | `standard_user` | Demo account |
| `SAUCEDEMO_PASSWORD` | `secret_sauce` | Public demo password |

The public SauceDemo credentials are for demonstration only. Do not store private credentials or tokens in source control; use environment variables or GitHub Actions secrets for private environments.

## CI and reports

The [Playwright GitHub Actions workflow](https://github.com/sanj29/Enterprise-UI-Automation-Framework/actions/workflows/playwright.yml) runs separate Chromium, Firefox, and WebKit jobs. Each job installs dependencies, runs an audit and TypeScript check, installs its browser, executes the UI test suite, publishes a job summary, and uploads report artifacts.

To inspect an execution:

1. Open [GitHub Actions runs](https://github.com/sanj29/Enterprise-UI-Automation-Framework/actions).
2. Select a run and open the relevant browser job.
3. Review the **Playwright test summary** in the job summary.
4. Download the `playwright-<browser>-results` artifact.
5. Open `playwright-report/index.html` locally for the interactive HTML report. Failure traces, screenshots, and videos are included when generated.

## Project status and known limitations

**Status: Active portfolio project; framework foundation merged.** The most recent recorded cross-browser run (run #88, 4 Dec 2026) completed with **16 passed and 2 failed tests per browser**. The two outstanding failures are the P1 inventory sorting scenarios **SD-009 and SD-010**, reproduced in Chromium, Firefox, and WebKit. These are openly tracked and should not be interpreted as a fully green regression suite.

- Follow-up: investigate and stabilize SD-009 and SD-010, then rerun the complete browser matrix.
- The suites exercise public demo applications; availability or behavior changes outside this repository can affect results.
- Legacy learning examples remain in the repository for reference; CI is scoped to `tests/portfolio`.
- CI artifacts are retained for a limited period (currently 14 days); download reports you need to keep.

## Engineering principles

1. Keep tests independent and data deterministic.
2. Keep selectors and interaction details inside page objects.
3. Prefer web-first assertions over fixed waits.
4. Assert business outcomes, not only element visibility.
5. Preserve actionable diagnostics for failed executions.
6. Keep CI evidence honest: report failures as well as passes.

## License

The package metadata currently declares ISC. Review the repository's license file and dependencies before redistribution or commercial reuse.



## Sample execution report

The Playwright HTML report provides a navigable view of individual test results, grouped by specification. It shows the browser project, test title and ID, source file and line, execution duration, and trace access for failures.

The framework supports **Chromium, Firefox, and WebKit** through separate Playwright browser projects in the CI matrix. The screenshot shown in this section is specifically the **Chromium** HTML report, selected as a representative example; it does not imply that the framework supports Chromium only.

The supplied Chromium report capture demonstrates:
- Passing cart and checkout scenarios grouped by spec.
- Individual scenario durations and browser labels.
- SD-009 and SD-010 visibly failing in the inventory suite, with trace links available for investigation.

The corresponding Chromium CI summary recorded **16 passed / 2 failed out of 18 tests (88.9%)**. The two sorting failures are known follow-up items; the HTML report is evidence of the actual execution, not a claim that the suite is fully green.

[Open the Chromium workflow run and its report artifacts](https://github.com/sanj29/Enterprise-UI-Automation-Framework/actions/runs/47400100610) · [Browse workflow history](https://github.com/sanj29/Enterprise-UI-Automation-Framework/actions/workflows/playwright.yml)

To inspect the interactive report, download the browser-specific `playwright-<browser>-results` artifact from the workflow run and open `playwright-report/index.html` locally.

## CI evidence snapshot — Chromium (Node.js 22)

The supplied GitHub Actions job-summary capture for the Chromium job records the following result:

| Metric | Result |
|---|---:|
| Total | 18 |
| Passed | 16 |
| Failed | 2 |
| Skipped | 0 |
| Flaky | 0 |
| Pass rate | 88.9% |
| Test duration | 36.6s |

The failed cases are SD-009 (sort product names A–Z / Z–A) and SD-010 (sort prices low–high / high–low). Both time out while waiting for the inventory sort control ([data-test="product_sort_container"]) in `pages/saucedemo/InventoryPage.ts`. This is a known issue under investigation, not a passing result.

[Open the source GitHub Actions run](https://github.com/sanj29/Enterprise-UI-Automation-Framework/actions/runs/47400100610) · [Open workflow history](https://github.com/sanj29/Enterprise-UI-Automation-Framework/actions/workflows/playwright.yml)
