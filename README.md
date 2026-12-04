# Enterprise Playwright TypeScript Framework

A portfolio-grade UI automation framework built with **Playwright Test** and **TypeScript**. It demonstrates maintainable test architecture, reusable page objects and fixtures, cross-browser execution, actionable reporting, and CI automation.

> This repository is a demonstration project. It uses the public Playwright TodoMVC demo application and contains no production credentials or private test data.

## What this framework demonstrates

- TypeScript-first Playwright Test setup
- Page Object Model with a shared base page
- Custom Playwright fixtures for dependency injection
- Chromium, Firefox, and WebKit projects
- Parallel execution and CI retry strategy
- Screenshots, video, and trace capture on failures
- HTML and list reporting
- GitHub Actions cross-browser pipeline
- A focused portfolio test suite isolated from legacy learning examples

## Architecture

```text
.
├── .github/workflows/playwright.yml
├── fixtures/test.ts
├── pages/
│   ├── BasePage.ts
│   └── TodoPage.ts
├── tests/
│   ├── portfolio/todo.spec.ts
│   ├── mytests/              # Existing learning examples; not in portfolio CI suite
│   └── example.spec.ts
├── tests-examples/           # Original Playwright TodoMVC learning sample
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

## Prerequisites

- Node.js 22, 24, or 26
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

The default target is `https://demo.playwright.dev/todomvc`. Set `BASE_URL` to the host of another compatible TodoMVC application, for example:

```bash
BASE_URL=https://demo.playwright.dev npm test
```

## Run tests

```bash
npm test
npm run test:chromium
npm run test:firefox
npm run test:webkit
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

## Configuration

- `BASE_URL`: host of the target TodoMVC application
- CI-aware retries and worker limits
- Browser-specific projects for Chromium, Firefox, and WebKit
- Trace, screenshot, and video capture on failure
- HTML report output in `playwright-report/`
- Test artifacts in `test-results/`

## CI/CD

GitHub Actions runs the portfolio suite against Chromium, Firefox, and WebKit. Each browser job installs its required browser dependencies, executes the matching Playwright project, and uploads the HTML report and test results as workflow artifacts.

See [the Playwright workflow](.github/workflows/playwright.yml).

## Design principles

1. Keep test intent readable and business-focused.
2. Keep selectors and page interactions inside page objects.
3. Use Playwright's built-in fixtures and browser lifecycle management.
4. Prefer web-first assertions over fixed sleeps.
5. Keep test data deterministic and independent.
6. Preserve traces and reports to make failures diagnosable.

## Current scope and next improvements

- [x] Enterprise-oriented TypeScript configuration
- [x] Page Object Model and custom fixtures
- [x] Cross-browser Playwright projects
- [x] CI workflow and failure artifacts
- [x] Portfolio UI scenarios
- [ ] API testing layer and API fixtures
- [ ] Environment-specific configuration and secrets strategy
- [ ] Test data builders and schema validation
- [ ] Accessibility and visual regression examples
- [ ] Dependency refresh and verified lockfile update
- [ ] CI execution evidence and demo screenshots

## Pull request acceptance criteria

- [x] Framework configuration and TypeScript strict mode
- [x] Page Object Model and reusable custom fixtures
- [x] Portfolio test suite isolated from legacy learning examples
- [x] Chromium, Firefox, and WebKit browser projects
- [x] CI execution with failure diagnostics and retained artifacts
- [x] Node.js 22 CI runtime
- [ ] Current dependency lockfile with no high/critical npm audit findings
- [ ] Clean `npm ci`, TypeScript type check, and all cross-browser tests passing on the final PR commit
- [ ] Human review and approval before merge

The final three technical checks are enforced by GitHub Actions. A green run on an earlier commit is not considered final acceptance evidence; review the checks attached to the latest PR commit.

## Existing examples

The original learning tests under `tests/mytests` and `tests-examples` are retained for reference. The portfolio CI suite is intentionally scoped to `tests/portfolio` so legacy examples that use manual browser launches or external demo credentials do not interfere with repeatable CI execution.

## License

The package currently retains its existing ISC license metadata. Add or confirm the repository's license file before accepting external contributions or reusing this framework commercially.
