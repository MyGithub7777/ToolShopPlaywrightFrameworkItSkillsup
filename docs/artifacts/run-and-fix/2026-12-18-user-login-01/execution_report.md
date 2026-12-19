# REQ_002 User Login execution report

**Test outcome: Passed for the 12-scenario REQ_002 selection.** All eleven supplied acceptance criteria and all twelve atomic requirements have passing scenario coverage. One test attempt per scenario; 0 failed, 0 skipped, 0 flaky, 0 retries and 0 reruns. The invoking PowerShell wrapper exited 1 on a Node stderr warning after the runner completed; runner process exit code was not captured. Test outcomes are verified from the saved HTML report's summary and individual result records, not inferred from that wrapper exit.

## Scope and baseline

Business source: US_003 / REQ_002 and approved requirement-analysis revision 02. User approval: `Approved procceed`, following delivery of that exact revision. Input hashes were checked before scenario design. Scenario register: `docs/artifacts/test-scenario/2026-12-18-user-login-01/records.json`. Reviewed source hashes: `reviewed_baseline.json` beside this report; every hash remained unchanged after execution. Review: `docs/artifacts/code-review/2026-12-18-user-login-01/code_review.md`, no blocking findings or source corrections.

Target: https://practicesoftwaretesting.com/, configured headed Chromium, one worker, existing 30-second test and 10-second assertion timeouts. No browser/configuration/dependency override. Supplied customer data stored under dedicated TOOLSHOP_* variables in ignored `.env`; prior BASE_URL/LOGIN_* variables preserved. Private readiness probe verified customer account and Jane Doe navigation marker. No accounts created, changed or reset; registration/recovery functionality, logout, admin login, API/performance testing excluded. Unregistered-email scenario verifies unsuccessful login and an error, as supplied; generic rejection does not independently prove the address is unregistered.

## Execution ledger

| Check / command | Observed result |
|---|---|
| Gherkin parser | Exit 0; 12 authored scenarios |
| `npm.cmd run typecheck` | Exit 0 |
| `npm.cmd run bddgen` | Exit 0; resolved unique bindings |
| `npx.cmd playwright test --list` | 13 discovered / 2 files, including preserved existing smoke |
| Unquoted `--grep @REQ_002` discovery | 0 selected; no tests executed; corrected PowerShell argument quoting |
| `npx.cmd playwright test --grep '@REQ_002' --project chromium --list` | Exit 0; 12 intended tests / 1 feature file |
| `npx.cmd playwright test --grep '@REQ_002' --project chromium --workers 1` | 12 executed, all passed; PowerShell wrapper exit 1; runner exit not captured |
| Saved report reopening | Parsed embedded report ZIP, summary and per-file test results; all 12 status=passed, outcome=expected, exactly 1 attempt each |
| Post-run baseline hashes | All reviewed source/configuration hashes unchanged |

Invocation began **2026-12-19 20:42:24 +05:30**. First result start: **20:42:35.393 +05:30**. Final result start: **20:43:56.996 +05:30**, duration 3.313 seconds; saved report timestamp **20:44:01 +05:30**. The report's own start/duration metadata is retained in `html-report-data.json`. No completion timestamp or exit 0 is fabricated for the interrupted PowerShell wrapper.

## Scenario-to-outcome coverage

Each row maps `features/toolshop-login.feature` (same scenario title / SCN tag) -> `toolshopLoginSteps.ts` bindings -> `ToolshopLoginPage.ts` / custom fixture -> scoped review -> current Chromium result.

| Scenario | Atomic requirements | Supplied AC | Result |
|---|---|---|---|
| SCN-001 Open login from Sign in | REQ-002 | Functional requirement P04 | Passed |
| SCN-002 Login controls present | REQ-003 | Functional requirement P05 | Passed |
| SCN-003 Successful customer login and identity | REQ-001, REQ-010 | AC-001, AC-009 | Passed |
| SCN-004 Incorrect password | REQ-007 | AC-002 | Passed |
| SCN-005 Unregistered email | REQ-008 | AC-003 | Passed |
| SCN-006 Empty email | REQ-004 | AC-004 | Passed |
| SCN-007 Empty password | REQ-005 | AC-005 | Passed |
| SCN-008 Both required fields empty | REQ-004, REQ-005 | AC-006 | Passed |
| SCN-009 Invalid email format | REQ-009 | AC-007 | Passed |
| SCN-010 Password masked by default | REQ-006 | AC-008 | Passed |
| SCN-011 Registration navigation | REQ-011 | AC-010 | Passed |
| SCN-012 Forgot password navigation | REQ-012 | AC-011 | Passed |

Source AC_01..AC_11 map in order to analysis AC-001..AC-011. Other 44 inventory requirements excluded. Existing `features/login.feature` smoke: discovered but **unrun**, and its existing other-application page object was preserved. No full-suite pass is claimed. Empty required values are the supplied boundaries; unspecified length limits, exhaustive email grammar and exact error wording were not invented.

## Failure and repair register

**FAIL-001 — execution wrapper/environment, not a failed scenario.** The wrapper used PowerShell `$ErrorActionPreference='Stop'` with `2>&1 | Tee-Object`. Node emitted `Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.` PowerShell surfaced a NativeCommandError and terminated before saving the planned exit ledger. Initial log retains only the start line. Evidence: captured tool process exit 1, `initial-run.log`, freshly generated `reports/html-report/index.html`, and `test-results/.last-run.json` status=passed. Reopening the HTML package proved all twelve tests passed on their first attempts. No assertions, retries or test code changed. No rerun was necessary; warning handling did not invalidate the saved test evidence. Future invocations should capture stdout/stderr without promoting harmless native stderr to a terminating PowerShell exception.

**Discovery prerequisite incident:** original unquoted tag produced zero selection. Quoting the tag resolved it and discovery showed all 12 before execution. No empty selection was counted as success. This was one command correction, not a source failure or application-test retry. Earlier artifact export repair history remains in workflow state and has not been reset.

No application failure, source automation failure, review correction or test repair/rerun occurred. No failure screenshot/trace/video produced because all tests passed; their absence is expected with the configured failure-only retention.

## Verified artifacts and limits

- Current runner HTML: `reports/html-report/index.html`, timestamp matched this run; its embedded summary and individual test result statuses were reopened and inspected. Prior report preserved under `reports/pre-req002-html-report-20261219/`.
- Current runner state: `test-results/.last-run.json`, status passed / empty failedTests.
- Preserved report summary: `html-report-data.json`; sanitized per-test outcomes and report/source manifests accompany this report.
- Paired analysis and scenario workbooks passed saved XML/literal-cell comparisons. Native Excel and visual rendering were unavailable and are not claimed.

The story's automated Definition of Done is met for the approved selection: all supplied ACs have passing automated coverage and a current automation report exists. Final user acceptance remains separate. This scoped lifecycle run does not validate every Roadmap 3 controlled stopping/recovery exercise or the unrelated existing smoke application.
