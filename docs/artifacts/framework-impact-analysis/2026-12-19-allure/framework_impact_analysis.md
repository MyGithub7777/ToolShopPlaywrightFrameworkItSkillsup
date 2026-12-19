# Allure reporting impact assessment

Scope: user's reporting requirements, treated as direct infrastructure inputs rather than new business requirements. Validation scenarios: AR-001 existing twelve Gherkin scenarios produce named/statused/timed/tagged Allure results and BDD steps; AR-002 a separate controlled failing browser test produces error details and a PNG attachment; AR-003 generate/open/clean lifecycle works without stale result mixing. No business criteria or feature changes needed.

Inspected AGENTS.md, framework/workflow guidance, orchestration progress, all implementation/review/execution and BDD skill entry points, package/configuration, fixtures, hooks/utilities directories, ignore policy and installed dependencies. README.md is absent. Working tree was clean at entry. Node 26.13.1 and Java 21 are installed. Installed runner: @playwright/test 1.66.0, playwright-bdd 9.2.1, TypeScript 7.0.2. Published allure-playwright 3.16.0 requires @playwright/test >=1.62.0; compatible. allure-commandline 2.46.2 provides the Java-based report generator. Installation is expressly authorized by the user.

## Architecture and reuse

Gherkin is generated into Playwright tests by playwright-bdd; there is no cucumber-js execution/configuration. Use official allure-playwright, not an unused Cucumber.js formatter. Generated BDD calls are Playwright test steps. Existing custom fixture exports and scenario isolation remain unchanged. Hooks/utilities contain no implemented reporting logic to reuse. Playwright already captures screenshots only on failure and retains failure traces/videos; Allure reporter consumes test attachments automatically. Reuse this lifecycle instead of introducing a second screenshot hook or swallowing failures.

## Impact matrix

| ID | Validation | File / operation | Reason and checks |
|---|---|---|---|
| IMP-001 | AR-001/002 | package.json / add dev dependencies and lifecycle/report scripts | Official compatible adapter + local CLI; preserve runner and existing scripts; npm ls/typecheck |
| IMP-002 | AR-001/002 | playwright.config.ts / add reporter | Keep list/HTML, one worker, headed browser and failure screenshot settings; disable verbose API detail to avoid credential-bearing calls; actual Allure JSON validation |
| IMP-003 | AR-003 | scripts/clean-allure.cjs / create | Explicit root-relative result/report allowlist; portable cleanup, fail unknown options; test from another cwd and with disposable markers |
| IMP-004 | all | .gitignore / add roots | Generated data/HTML stay local; preserve existing lock/environment ignore policy |
| IMP-005 | all | README.md + docs/allure-reporting.md / create | README links to one canonical configuration/execution/troubleshooting guide, no repeated operational procedures |
| IMP-006 | all | AGENTS.md, framework guidelines/workflow and relevant SKILL.md / linked updates | Agent routing, implementation, review, BDD traceability and execution must preserve/verify Allure; use canonical guide rather than copied instructions |

Dependencies: install authorized packages -> reporter/scripts -> documentation/skill pointers -> typecheck/generation/discovery -> scoped review -> separate failure probe -> all twelve business tests -> inspect result JSON/attachments -> generate and locally open report -> verify cleanup in isolation. Preserve prior local HTML and separate probe evidence before business run. No POM/step/fixture/business changes planned. No added orchestration runtime.

Risks: Allure results append unless cleared; npm lifecycle must clear results before standard runs while direct CLI usage requires explicit cleanup. Report generation needs Java available to the installed CLI. Test artifacts can contain private page content/traces and must remain ignored. Screenshot cannot exist if failure occurs before a page is available. Validate exact feature tags, nested BDD steps, start/stop timing, failed error details and actual attachment bytes; a generated index alone is insufficient. A deliberately failing probe is reporting verification, not an application defect or business failure.

Sources: official [Allure Playwright setup](https://allurereport.org/docs/playwright/), [configuration](https://allurereport.org/docs/playwright-configuration/); npm view verified compatibility in this session. This assessment changes documentation only; implementation follows as a separately invoked skill under the user's authorization.
