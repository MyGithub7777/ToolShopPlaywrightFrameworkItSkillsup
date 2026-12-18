# Roadmap 1 — Framework Development

## Purpose and current state

Build a TypeScript framework using Playwright, playwright-bdd, Gherkin, Page Object Model (POM), and custom fixtures. Automate **one valid-login scenario** against the application supplied by the user.

Source specification: [Roadmap1 reference](../reference/Roadmap1_reference.md). Follow its code templates, naming conventions, and numbered sequence during implementation; this roadmap organizes the work and validation without duplicating those templates.

Workspace inspection on 14 December 2026 found only `docs/reference/Roadmap1_reference.md`. There is no existing `package.json`, lockfile, Playwright configuration, source code, tests, or Git metadata in the workspace. This is a framework setup from scratch. Runtime tools and application access have not been validated; no installation, configuration, or test execution was performed for this planning task.

**Status: planning only. Do not begin Phase 1 until instructed.**

## Implementation rules

- Execute steps in order, one phase at a time. Stop at every phase checkpoint and wait for approval.
- Reinspect the workspace before implementation and preserve any work added since this review. Merge existing configuration rather than replacing unrelated content.
- Explain each step briefly, then report files changed and actual command results. Never report unexecuted checks as passed.
- Preserve the reference templates. Verify installed dependency versions and explain any minimum compatibility correction before applying it.
- Stop on unresolved blockers and report the error and proposed fix.
- Keep credentials in local `.env`; never print or commit them. Track only blank placeholders in `.env.example`.
- No custom fixtures before Phase 3. Do not implement hooks, utilities, additional scenarios, CI/CD, or additional phases.
- Run commands from the project root: `E:\ToolShopPlaywrightFrameworkItSkillsup`.

## Phase 1 — Basic framework setup

### Step 1: Verify prerequisites

Verify a supported Node.js LTS version, npm, Visual Studio Code, the Playwright Test extension, and a Cucumber/Gherkin extension (prefer the official Cucumber extension).

```powershell
node --version
npm --version
```

**Validation:** Record tool versions and editor readiness. Resolve missing prerequisites before continuing. TypeScript will be installed locally in Step 3.

### Step 2: Initialize Playwright and ignore generated files

```powershell
npm init playwright@latest
```

Select TypeScript, `tests` as the test directory, no GitHub Actions workflow, and browser installation. Inspect generated files before changing them.

**Required files:** `package.json`, `package-lock.json`, `playwright.config.ts`, `.gitignore`; starter tests may also be generated.

Ensure `.gitignore` contains these entries while preserving existing useful rules:

```gitignore
node_modules/
.env
.features-gen/
reports/
screenshots/
test-results/
playwright-report/
playwright/.cache/
```

**Validation:** Initialization and browser installation complete successfully; no CI workflow is introduced. Keep `package-lock.json` and `.env.example` eligible for version control. Git initialization or commits are not required by this roadmap.

### Step 3: Install framework dependencies

```powershell
npm install -D playwright-bdd
npm install dotenv
npm install -D typescript @types/node
npm ls @playwright/test playwright-bdd dotenv typescript @types/node
```

**Required files:** Updated `package.json` and `package-lock.json`.

**Validation:** Required packages are installed without unresolved dependency errors. Record actual versions and verify compatibility before relying on the reference APIs.

### Step 4: Add TypeScript configuration

Create `tsconfig.json` using the reference template: ES2022 target, ESNext modules, Bundler resolution, strict checking, Node types, and no JavaScript emission. Include `src/**/*.ts` and `playwright.config.ts`; exclude generated artifacts as specified.

**Validation:** Confirm the settings match the reference; run the type check at the Phase 1 checkpoint.

### Step 5: Configure Playwright and BDD discovery

Update `playwright.config.ts` using the Phase 1 reference template:

- Discover `features/**/*.feature` and `src/steps/**/*.ts` through `defineBddConfig`.
- Use the reference test and assertion timeouts.
- Load `dotenv/config` and read `baseURL` from `BASE_URL`.
- Configure headed Chromium only, list reporting, and HTML output at `reports/html-report` with automatic opening disabled.
- Capture screenshots only on failure; retain traces and videos on failure.

**Validation:** Configuration type-checks and has no fixture discovery yet. Do not run BDD generation before feature and step files exist.

### Step 6: Prepare directories and inspect starter tests

Create these directories as needed:

```text
features/
src/pages/
src/steps/
src/hooks/       # reserved; no implementation
src/utils/       # reserved; no implementation
src/config/      # fixtures added only in Phase 3
test-data/
reports/         # generated and ignored
screenshots/     # reserved and ignored
```

Inspect `tests/` and any other generated examples. Remove `tests/` only after confirming it contains exclusively generated starter examples. Preserve user-authored tests and report any resulting scope conflict.

**Validation:** Intended directory structure is available. Empty directories need not be tracked. Failure artifacts use Playwright's default `test-results/`, not `screenshots/`.

### Step 7: Configure editor support

Create `.vscode/settings.json` using the reference settings for `cucumber.features` and `cucumber.glue`, pointing to `features/**/*.feature` and `src/steps/**/*.ts`.

**Validation:** JSON is valid and paths match the planned layout. These settings support editor navigation; runtime discovery belongs in `playwright.config.ts`.

### Step 8: Create environment templates

Create `.env` and `.env.example` with the following blank entries. Preserve existing local values if present.

```dotenv
BASE_URL=
LOGIN_USERNAME=
LOGIN_PASSWORD=
```

**Validation:** `.env` is ignored and `.env.example` contains no secrets. Leave values blank during setup unless already configured.

### Phase 1 checkpoint — stop for approval

```powershell
npx tsc --noEmit
```

- Confirm dependencies, directories, configuration, ignore rules, and successful type checking.
- Do not run BDD generation yet.
- Report changed files, actual command results, and blockers.
- Ask the user to enter the full application login URL in `BASE_URL` and credentials in `LOGIN_USERNAME` and `LOGIN_PASSWORD` directly in local `.env`.
- Proceed to Phase 2 only after these values are configured and the user approves.

## Phase 2 — Implement and validate the first feature

### Step 9: Add the login feature

Create `features/login.feature` with the exact reference feature, `@smoke` tag, scenario, and four steps. Cover valid login only.

**Validation:** Step wording matches the reference, including the authenticated-page assertion. No additional scenarios are introduced.

### Step 10: Inspect the application and implement its page object

Before writing selectors, verify privately that `BASE_URL` is an absolute URL and credentials are populated. Inspect the approved application and identify reliable role, label, or test-ID locators for username, password, login button, authenticated-page marker, and error message.

Create `src/pages/LoginPage.ts` using the reference POM structure: type imports, private readonly locator declarations, constructor initialization, action methods, then locator getters. Preserve the reference field and method names. Navigate to the full `BASE_URL`; keep assertions in step definitions.

**Validation:** Replace every selector placeholder with a verified application-specific locator. The authenticated marker must uniquely demonstrate successful login. If access is blocked, the login flow differs, or the reserved error locator is unavailable, stop and ask for guidance before adapting the template.

### Step 11: Implement login steps without custom fixtures

Create `src/steps/loginSteps.ts` using the Phase 2 reference template. Initialize BDD with `createBdd()` and construct `new LoginPage(page)` in each of the four steps. Read credentials from environment variables and retain the missing-credentials check. Assert the authenticated marker with `expect(...).toBeVisible()`.

**Validation:** Step definitions match the feature exactly. Assertions remain outside the POM, and no custom fixture exists yet.

### Step 12: Add scripts, generate tests, and execute

Merge these scripts into `package.json`, preserving unrelated fields and dependencies:

```json
{
  "scripts": {
    "bddgen": "bddgen",
    "test": "bddgen && playwright test",
    "test:smoke": "bddgen && playwright test --grep @smoke",
    "report": "playwright show-report reports/html-report",
    "typecheck": "tsc --noEmit"
  }
}
```

After checking environment values without printing them, run:

```powershell
npm run typecheck
npm run bddgen
npx playwright test --list
npx playwright test
npm run report
```

`npm test` is the combined generation-and-execution command for subsequent runs. `npm run test:smoke` generates and runs the tagged scenario. Open the report separately or interactively; its server must not block later work.

**Validation:** Type checking and BDD generation succeed without undefined or ambiguous steps. Exactly one intended login scenario is listed and passes in Chromium. Confirm HTML output in `reports/html-report/`. Do not edit generated files manually.

If the environment cannot run a headed browser, report the limitation and request approval for a temporary headless execution override while preserving the configured headed default. Report browser installation or network failures as blockers.

### Step 13: Explain repeated page-object construction

Explain that the four `LoginPage` instances wrap the same scenario-scoped Playwright `page`; they do not create four browser pages. The concern is duplicated initialization and scattered lifecycle management. Propose one test-scoped fixture-provided instance per scenario, with no global singleton.

### Phase 2 checkpoint — stop for approval

- Report changed files and actual type-check, generation, discovery, test, and report results.
- Confirm the single valid-login scenario passes and explain the fixture refactor's purpose.
- Resolve blockers and wait for approval before Phase 3.

## Phase 3 — Refactor to a custom fixture

### Step 14: Add the LoginPage fixture

Create `src/config/fixtures.ts` using the reference template. Import `test as base` and `createBdd` from `playwright-bdd`, define `MyFixtures`, extend the BDD-compatible test with `loginPage`, and export `test`, `Given`, `When`, and `Then`.

**Validation:** The fixture constructs `LoginPage` from the scenario's `page`, supplies it through `await use(loginPage)`, and retains default test scope. No shared global page object is introduced.

### Step 15: Connect fixture discovery and refactor steps

Update only the BDD discovery block in `playwright.config.ts` so `steps` includes both `src/steps/**/*.ts` and `src/config/fixtures.ts`.

Update `src/steps/loginSteps.ts` using the Phase 3 reference template: import BDD functions from `../config/fixtures` and request `loginPage` in each step. Preserve credential checks and the successful-login assertion.

**Validation:** `new LoginPage(page)` appears only in the fixture. Keep `LoginPage.ts`, `login.feature`, package scripts, and VS Code glue settings unchanged unless a necessary compatibility correction is explained.

### Step 16: Validate the refactored scenario

```powershell
npm run typecheck
npm test
npm run report
```

Inspect generated tests to confirm they use the exported custom test object. If discovery fails, check the installed playwright-bdd version and supported configuration; explain and apply only the minimum necessary compatibility correction. Never manually modify generated tests.

**Validation:** Type checking and generation succeed, the same single login scenario passes, and the HTML report is generated. Confirm fixture scope and credential/artifact ignore rules. If Git is available by this stage, use its ignore checks to verify `.env` and generated output are excluded without displaying file contents.

### Phase 3 checkpoint — Roadmap 1 complete

- Summarize changed files, executed commands, actual results, deviations, and unresolved issues.
- Confirm the fixture owns page-object construction and scenario isolation is preserved.
- Stop and wait for Roadmap 2 instructions. Do not add further phases or features.

## Expected authored files by completion

```text
.env                            # local only, ignored
.env.example                    # blank tracked template
.gitignore
.vscode/settings.json
package.json
package-lock.json
tsconfig.json
playwright.config.ts
features/login.feature
src/pages/LoginPage.ts
src/steps/loginSteps.ts
src/config/fixtures.ts           # Phase 3 only
```

Generated `.features-gen/`, `reports/`, and `test-results/` remain ignored. The reference and this roadmap remain documentation. Implementation progress and results should be recorded only after the corresponding work is actually performed.
