# Allure integration validation

**Result: Passed for reporting validation and all twelve existing business scenarios.** One additional intentional failure was executed in a separate reporting probe; it is excluded from business totals and preserved separately. No application/automation failure required repair, no business scenario was skipped, and no test rerun or retry occurred.

## Baseline and changes

User explicitly authorized compatible reporting dependencies, lifecycle integration, failed screenshots, scripts/ignores, agent/skill/docs updates and test execution. This is infrastructure work using direct validation requirements AR-001..003 from the framework impact assessment. No requirement-analysis/scenario redesign or business approval was needed. Review: docs/artifacts/code-review/2026-12-19-allure/code_review.md. No blocking source findings or corrections. Existing POMs, business features, steps and fixture source are unchanged. One headed Chromium worker and configured timeouts retained.

Installed exact dev dependencies: allure-playwright 3.16.0 (Playwright >=1.62.0 peer; installed 1.66.0), allure-commandline 2.46.2. npm installation added seven packages; audit reported zero vulnerabilities. Node 26.13.1, Java 21.0.12.1, local CLI 2.46.2 verified. Existing ignored package-lock policy retained, so a tracked lockfile was not introduced.

## Executed checks

| Check/command | Actual result |
|---|---|
| `node --test scripts/clean-allure.test.cjs` | 1 test passed: invalid argument safety, results-only preservation, full cleanup isolation, repeat cleanup and root refusal |
| `npm.cmd run typecheck` | Exit 0 |
| `npm.cmd run bddgen` | Exit 0 |
| `npx.cmd playwright test --list` | Exit 0, twelve scenarios / one feature file |
| `npm.cmd ls --depth=0` / local `allure --version` | Exit 0, expected compatible packages / CLI version |
| Controlled `playwright test --config reports/allure-validation/probe.config.ts` | Exit 1 intentionally; one synthetic browser assertion failure |
| Probe raw-result validation | failed status, assertion message/stack, two named steps, tag, 2358ms duration, PNG signature/nonempty bytes, all attachment sources exist |
| `npm.cmd test` | Exit 0; npm pretest cleaned raw results; regenerated BDD; 12 passed, 0 failed/skipped/flaky; one worker; runner duration 42.3s |
| Business raw-result validation | Exactly 12 unique SCN tags, passed status, readable Given/When/Then steps, REQ_002 tag and start/stop times for each; no supplied email/password input found in raw JSON |
| `npm.cmd run allure:generate` | Exit 0; main HTML generated from twelve business results |
| Probe report generation | Exit 0; isolated failed case and copied PNG verified in generated report data |
| `npm.cmd run allure:open -- --host 127.0.0.1 --port 5283` | Local server started; live browser title Allure Report, 12 test cases and 100% visible; server stopped after inspection, listener absence verified |
| `npm.cmd run allure:clean` | Exit 0; backed up outputs, confirmed both generated roots removed and unrelated sentinel preserved, restored final twelve-pass report/results |
| Documentation/ignore checks | 28 local Markdown links resolve, generated roots/probe directory ignored; diff whitespace check passed |

Business invocation: 2026-12-19T15:40:03.137Z to 15:40:51.529Z (**21:10:03.137 to 21:10:51.529 Asia/Calcutta**), native exit 0. Allure business span 40,731ms; individual test durations exclude runner startup and lifecycle overhead. Probe invocation: 15:38:48.532Z to 15:38:57.804Z (**21:08:48.532 to 21:08:57.804 Asia/Calcutta**), expected native exit 1. Node color warning appeared on stderr but the process exit was captured without a PowerShell pipeline exception.

## Coverage and results

| Scenario | Result | Metadata/step/timing checks |
|---|---|---|
| SCN-001 Open login from Sign in | Passed | Verified |
| SCN-002 Login controls present | Passed | Verified |
| SCN-003 Successful customer login and identity | Passed | Verified |
| SCN-004 Incorrect password | Passed | Verified |
| SCN-005 Unregistered email | Passed | Verified |
| SCN-006 Empty email | Passed | Verified |
| SCN-007 Empty password | Passed | Verified |
| SCN-008 Both required fields empty | Passed | Verified |
| SCN-009 Invalid email format | Passed | Verified |
| SCN-010 Password masked by default | Passed | Verified |
| SCN-011 Registration navigation | Passed | Verified |
| SCN-012 Forgot password navigation | Passed | Verified |

AR-001 satisfied by the existing twelve passing Gherkin cases, exactly matching discovery and generated report counts. AR-002 satisfied by the synthetic failing probe using the shared test fixture and inherited screenshot/trace/video lifecycle; screenshot is 10,340 bytes with a valid PNG signature and exists after Allure HTML generation. AR-003 satisfied by npm lifecycle cleanup, explicit generation/open, bounded cleanup tests and actual full-clean command with backups/restoration. Probe does not modify the application, feature expectations or normal discovery.

## Evidence locations

- Final raw results: `allure-results/`; main HTML: `allure-report/index.html`; main counters: `allure-report/widgets/summary.json` (12 passed, zero other outcomes).
- Existing Playwright HTML: `reports/html-report/index.html`; normal test-results: `test-results/.last-run.json`.
- Separate intentional failure: `reports/allure-validation/allure-results/`, `reports/allure-validation/allure-report/index.html`, screenshot/trace/video/error-context under its test-results. No intentional failure in main results.
- Private raw logs and native ledgers: `reports/allure-validation/probe-*` and `business-*`; prior Playwright HTML preserved before execution. Backed-up Allure business output is beside the probe and final output was restored.
- Sanitized verification summaries and exact changed-source/report hashes accompany this report. Report/screenshot values reference no private environment data.

## Findings, limitations and completion

No supported source defects or application failures found. The controlled assertion mismatch is expected evidence, not FAIL/application repair. A UI readiness check initially looked for uppercase ALLURE and timed out; live page inspection confirmed the actual `Allure` label and fully rendered 12-case dashboard. No source change or repeat test run was needed. Browser console contained blocked optional Google Analytics requests under the report server's CSP; this did not prevent local report rendering or data/attachment verification. No analytics/OS/browser settings were changed.

Allure 2 report generation needs Java. Failure screenshots require a usable page and may be absent for pre-page failures; errors still report. detail=false intentionally omits low-level API steps and keeps BDD steps. Artifacts/traces/screenshots may contain private application content and remain ignored. Current raw JSON was checked for supplied credential inputs; this does not make every future artifact safe to publish. Direct Playwright CLI runs bypass npm pretest cleanup and can accumulate results; the canonical guide documents explicit cleanup. Existing test:smoke currently selects no scenarios and was not used to claim a pass. Final user acceptance remains pending.
