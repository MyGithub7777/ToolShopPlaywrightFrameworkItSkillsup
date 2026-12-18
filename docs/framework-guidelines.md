# Framework guidelines

## Purpose

Use these conventions when changing this repository's Playwright BDD automation. The [workflow](requirement-to-execution-workflow.md) owns skill selection, handoffs, and gates. Root [AGENTS.md](../AGENTS.md) owns repository agent responsibilities.

## Structure and responsibilities

| Path | Responsibility |
|---|---|
| `features/**/*.feature` | Authored business-readable Gherkin. Existing `features/login.feature` has one valid-login scenario tagged `@smoke`. |
| `src/pages/` | Page locators and browser actions; currently `LoginPage.ts`. |
| `src/steps/` | Step bindings, scenario orchestration, and assertions; currently `loginSteps.ts`. |
| `src/config/fixtures.ts` | Typed test-scoped page-object fixtures and BDD exports. |
| `playwright.config.ts` | Feature/step discovery, browser, environment navigation, timeouts, and reporting. |
| `tsconfig.json` | Strict TypeScript checks with no JavaScript emission. |
| `test-data/`, `src/hooks/`, `src/utils/` | Reserved directories; inspect before assuming reusable code exists. |
| `.agents/skills/` | Seven independently callable instruction workflows. |
| `docs/artifacts/` | Business reports and workflow records organized by skill and run ID. |
| `.features-gen/` | Generated Playwright tests; regenerate rather than editing. |
| `reports/html-report/`, `test-results/` | Runner reports and failure artifacts. |

Execution flows from authored feature through BDD generation to the fixture-backed Playwright test, matching step, page-object interaction, step assertion, and runner report. Editor settings in `.vscode/settings.json` assist discovery/navigation; runtime discovery belongs to `playwright.config.ts`.

## TypeScript, page objects, and steps

- Preserve strict typing, existing imports, dependency versions, and naming. Use `import type` for `Page` and `Locator` as in `LoginPage.ts`.
- Keep page-object order: imports, private readonly locator declarations, constructor initialization, action methods, then locator getters. Existing locator fields use snake_case and methods use descriptive camelCase.
- Keep browser actions and selectors in page objects. Expose locators through typed getters when steps need assertions; keep `expect` in step definitions.
- Import `Given`, `When`, and `Then` from `../config/fixtures` in step files. Avoid independent `createBdd()` instances in steps.
- Construct page objects in `src/config/fixtures.ts`, using the BDD-compatible base test and `createBdd(test)`. The existing `loginPage` fixture constructs `LoginPage` and provides it with `await use(loginPage)`.
- Use default test scope so requesting steps share one instance per scenario. Do not introduce global or worker-shared page objects, login state, or test-order dependencies.
- Preserve the configured discovery of `features/**/*.feature`, `src/steps/**/*.ts`, and `src/config/fixtures.ts`. Verify generated tests import the custom fixture test object after binding changes.

## Reuse and Gherkin

Inspect existing features, step expressions, method behavior, parameters, and fixture/data lifecycle before adding components. Reuse requires matching semantics, not just a similar name. Existing login actions are `navigate`, `enterUsernameInInput`, `enterPasswordInInput`, and `clickOnLogin`; getters expose the authenticated marker and error message.

Preserve unrelated scenarios. Do not add duplicate login steps or construct page objects repeatedly in steps. Add a page object, fixture, helper, or configuration change only when the impact plan justifies it. Reserved folders do not justify new abstractions.

Use Given for preconditions, When for actions, and Then for observable outcomes. Outlines require genuinely shared behavior and source-supported Examples data. Preserve the existing `@smoke` convention; classify new scenarios only with supporting policy or user intent. Keep REQ/AC/SCN traceability in agreed tags or explicit report mappings, including individual Examples rows. Check expression overlap before adding bindings.

## Locators, waits, and assertions

Verify selectors against authorized application access or supplied DOM evidence. Prefer verified role, label, or test-ID locators with appropriate scoping and uniqueness. Current login locators use `[data-test="..."]`; Playwright's default test-ID attribute is `data-testid`. Do not substitute `getByTestId` without evidence and compatible configuration.

Use locator actions, auto-waiting, and retrying Playwright assertions. Add condition waits only for a demonstrated readiness need. Avoid fixed sleeps, forced clicks used to bypass failures, swallowed exceptions, placeholder selectors, and assertions weakened to make failures disappear. A visible container proves visibility; it does not prove an entire catalog is complete unless the requirement defines that oracle.

## Environment and test data

Use the existing ignored local `.env` mechanism. Required names are `BASE_URL`, `LOGIN_USERNAME`, and `LOGIN_PASSWORD`. Validate presence privately and validate an absolute HTTP(S) URL before navigation; never print secret values or include them in features/reports. Keep `.env.example` values blank.

There is no implemented test-data layer to reuse currently. Follow approved scenario data needs, isolate created state, and use authorized setup/reset only. Do not invent application records, rules, credentials, or cleanup operations. Inspect artifacts for private content before sharing; reports reference variable names rather than secrets.

Current `.gitignore` includes `.env.example` and `package-lock.json`, differing from Roadmap 1's tracking recommendation. Preserve this existing policy during orchestration work; report the difference if versioning becomes relevant. Also preserve ignores for credentials, generated tests, runner reports, results, local cache, and debug output.

## Commands and verification

Run commands from the repository root using installed dependencies. On Windows, use `npm.cmd` or `npx.cmd` if shell policy requires it.

| Command | Purpose |
|---|---|
| `npm run typecheck` | Check authored source/configuration without emitting JavaScript. |
| `npm run bddgen` | Generate tests and check step bindings. |
| `npx playwright test --list` | Confirm intended discovered scenario/project inventory. |
| `npm test` | Generate BDD tests and execute the configured suite. |
| `npm run test:smoke` | Generate and execute the smoke selection. |
| `npm run report` | View the HTML report in `reports/html-report/`. |

Derive filters from installed CLI support and actual discovered names/paths/tags. Zero or mismatched discovery blocks execution. Parse authored Gherkin separately when new steps intentionally await implementation; document those definitions instead of confusing missing bindings with parse errors.

Preserve headed Chromium, existing timeouts (30 seconds per test, 10 seconds for assertions), and configured reporters. Do not silently install browsers/dependencies or change settings to bypass environmental failures. Use an authorized per-run override when necessary. Start report viewing separately, verify the intended report, and stop any server started for inspection.

Run checks proportional to changes. Type checking, generation, discovery, and browser execution prove different things; report them separately. Review shared fixture/login edits for relevant regressions. Documentation-only changes need link/consistency checks rather than an application run. Repeat passing checks only after relevant changes or unresolved concerns.

Record exact commands, exit outcomes, timestamps/timezone, selection/project, and real test counts. Verify report paths and freshness; later runs can overwrite HTML reports. Preserve relevant evidence before reruns. Generated failure screenshots/traces/videos belong to `test-results/` when produced, not automatically to the reserved `screenshots/` directory. An old report, skipped test, empty selection, or unexecuted command is never a pass.
