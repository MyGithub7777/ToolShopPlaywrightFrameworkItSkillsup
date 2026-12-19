# Allure reporting contract

This is the canonical reporting guide for users, agents and reusable skills. Keep commands and lifecycle rules here; other Markdown files link to this document rather than duplicating them.

## Runner and configuration

The framework uses Cucumber-style Gherkin through `playwright-bdd`, which generates tests for **Playwright Test**. The active reporter is `allure-playwright`, not a Cucumber.js formatter: there is no separate cucumber-js runner or World/hook lifecycle to configure.

`playwright.config.ts` adds Allure alongside the existing list and Playwright HTML reporters. `allure-results/` stores raw JSON and copied attachments; `allure-report/` stores generated HTML. Both are ignored. One worker, headed Chromium, scenario isolation, timeouts and existing fixture exports are preserved.

Allure records scenario/test names, Gherkin steps (Playwright `test.step`), statuses, errors/stacks, tags and start/stop timing. `detail: false` retains user/BDD steps while omitting low-level API/hook details that can expose credential-bearing `fill` values. Do not put secrets in step names, tags, Examples, annotations, attachments or environment metadata. Report data, screenshots, traces and videos may contain private application information; inspect and redact before sharing, even though their output directories are ignored.

## Prerequisites

Install the project's declared dependencies with `npm install`. The local dev dependencies pin `allure-playwright` 3.16.0 and `allure-commandline` 2.46.2. The adapter requires Playwright >=1.62.0; this framework uses 1.66.0. Use a supported Node version for Playwright. The Java-based Allure 2 CLI requires a working Java installation (`java -version`; Java 21 verified here). If Java is not discoverable, set `JAVA_HOME` to your existing JDK and ensure its bin directory is on PATH. A global Allure install is unnecessary. Browsers must already be provisioned for the installed Playwright version; agents must not silently install them.

Keep `BASE_URL` and test credentials in ignored `.env`, using the variables required by the selected scenarios. Current Toolshop cases require `TOOLSHOP_LOGIN_EMAIL`, `TOOLSHOP_LOGIN_PASSWORD`, `TOOLSHOP_INVALID_PASSWORD`, and `TOOLSHOP_CUSTOMER_NAME`. Never copy their values into reports or shared documentation.

## Commands and lifecycle

Run from the repository root. On Windows use `npm.cmd` / `npx.cmd` if PowerShell's script policy blocks npm/npx.

| Command | Behavior |
|---|---|
| `npm run typecheck` | Validate authored TypeScript/configuration |
| `npm run bddgen` | Generate tests and verify bindings |
| `npx playwright test --list` | Confirm selection before execution |
| `npm test` | Clear previous raw Allure results via pretest, regenerate BDD and run configured suite |
| `npm test -- --grep '@REQ_002'` | Same lifecycle for the selected tagged cases; quote tags in PowerShell |
| `npm run allure:generate` | Generate fresh HTML from current raw results, replacing only prior Allure HTML |
| `npm run allure:open` | Start a local server and open generated HTML; stop with Ctrl+C |
| `npm run allure:clean:results` | Delete raw Allure results only, preserving the previous generated report |
| `npm run allure:clean` | Delete raw Allure results and generated Allure report only |
| `npm run report` | Open the existing Playwright HTML report independently |
| `node --test scripts/clean-allure.test.cjs` | Verify bounded cleanup and preservation of unrelated files |

Typical sequence: configure private data, typecheck, generate/discover, run `npm test`, then generate and open Allure. Allure HTML generation is explicit and separate from browser test execution; it can also run after failing tests. Preserve evidence before starting a subsequent run or cleaning. `npm test` clears previous raw results so old cases cannot inflate the new report. `test:smoke` also has result cleanup, but currently no authored scenario has @smoke; zero discovery is a selection error, not a pass.

Direct `npx playwright test` bypasses npm pretest: clear results explicitly first unless intentionally aggregating compatible runs. Raw results append by default. Do not use discovery with an Allure reporter to claim tests executed. A filtered run proves only its selection; record counts and do not sum retries as unique scenarios. Do not run cleanup while another process is writing results. The cleanup script uses fixed repository-relative targets, rejects arbitrary paths and does not delete Playwright reports or test-results.

## Failure screenshots and attachments

Reuse Playwright's existing `screenshot: 'only-on-failure'` lifecycle. The Allure adapter automatically copies the failed test's PNG attachment into raw results and links it in the report; no duplicated Cucumber After hook, extra fixture or explicit `allure.attachment` call is needed. Existing failure traces/videos remain available through test attachments. Do not add a screenshot to every business step or change pass/fail semantics for reporting.

Screenshot capture needs a usable browser page: a configuration, worker-launch or pre-page fixture failure may have error details without a screenshot. Do not hide that failure or claim an attachment exists. Keep reporting-only failure probes separate from business results, using isolated output/report directories and synthetic page content. A deliberate probe failure verifies reporting and is not an application defect. Preserve its evidence separately before the successful suite run.

## Agent validation and troubleshooting

After reporting changes, inspect raw `*-result.json`: reconcile case names/tags, nonempty BDD steps, final statuses, error details for observed failures, and valid start/stop times. Follow screenshot attachment `source` references to actual nonempty PNG files and confirm the generated HTML contains the matching results. Verify generation/open commands, preserve exact command/selection, timestamps, exit codes, counts and evidence paths. Keep intentional reporting probes out of business totals. Documentation changes alone do not prove any of these runtime behaviors.

If the report shows old or duplicated tests, preserve evidence and clean results before the next run. If no results exist, check selection, generation/bindings, reporter configuration and runner exit; report generation alone cannot prove browser execution. If generation fails, verify Java and local CLI availability before changing packages. In PowerShell, capture native stderr without turning harmless Node warnings into terminating exceptions; retain the actual native exit code. Do not disable failures, increase retries or alter expectations to obtain a green report.

Reference: [Allure Playwright setup](https://allurereport.org/docs/playwright/) and [reporter options](https://allurereport.org/docs/playwright-configuration/). Installed adapter behavior and package peer dependencies were checked when integrating; recheck compatibility before upgrades. Existing ignored package-lock policy is preserved; the two new top-level dependency versions are exact pins.
