---
name: run-and-fix
description: Execute reviewed automation scenarios, investigate failures using runner artifacts, classify application, automation, data, and environment issues, fix automation defects, rerun affected tests, and report execution evidence.
---

# Run and fix automation

## Status

Phase 9 instruction workflow implemented. Execution awaits reviewed code, an authorized test environment, and test data. Skill implementation alone does not execute application tests.

## Objective

Execute the intended scenarios, diagnose failures, repair supported automation defects within scope, and deliver an honest final execution report.

## Required inputs

- Reviewed automation code and target scenario selection (paths, IDs, tags, or an explicit suite scope), with related requirements/scenarios and review findings where supplied.
- Test environment, required environment variable names, test data, application access, browser/tool readiness, and existing configuration.
- Report output directory; propose `docs/artifacts/run-and-fix/<run-name>/` when unspecified. Retain existing configured runner-report paths.
- Any user constraints on environment writes, test execution, retries, or corrections. Existing execution authorization persists; request only genuinely missing decisions.

## Execution instructions

1. Check input accessibility, review status, target selection, required variable presence, and test-data readiness without printing secret values. Inspect installed scripts/configuration and applicable workspace guidance. Do not claim a reviewed baseline from a filename alone; use supplied review evidence or explicit user designation.
2. Establish the intended test inventory before execution. Type-check and generate BDD tests as appropriate, then inspect discovery and filters with existing tooling. An unexpectedly empty or mismatched selection is a blocker, not a passing run. Preserve configured browsers, environments, and report settings unless an override is authorized.
3. Run the selected scenarios using existing scripts and installed versions. Record exact command, project/browser, selection, relevant nonsecret environment context, start/end time with timezone, process outcome, and discovered/executed/pass/fail/skip counts. Distinguish no execution, infrastructure interruption, expected failures, flaky passes, and clean passes.
4. Inspect error messages, failed steps, stack traces, screenshots, traces, videos, network evidence, and runner reports that actually exist. Match artifacts to this run; do not mistake an earlier HTML report for current execution. Keep private artifacts local and redact secrets in summaries.
5. Classify each failure with evidence: application defect, automation defect, test-data issue, environment issue, or undetermined. Record stable `FAIL-001` IDs, affected test/scenario/requirement IDs, observed and expected results, evidence locations, root-cause reasoning, and confidence/remaining uncertainty in plain language. Do not force a classification before evidence supports it.
6. Fix automation-related defects only in the authorized source scope. Preserve business expectations and framework conventions; never mask application defects by weakening assertions, skipping tests, adding fixed sleeps, increasing retries, or changing expected results. Record suggested application/data/environment actions without modifying those systems unless separately authorized.
7. Type-check/regenerate when fixes require it, then rerun affected failed scenarios. Include affected regressions when shared code changes justify them. Preserve the original failure and each correction/rerun result, including passes after retry. Use the user's retry limit; absent one, allow at most two evidence-supported correction/rerun cycles per failure, stopping sooner if no new diagnosis or progress is available. This limit bounds repair loops, not unrelated suite checks.
8. Confirm final test outcomes and current framework reports. Report unresolved application/data/environment/undetermined issues with next actions rather than repairing beyond scope. A final filtered rerun does not establish a full-suite pass.
9. Write `execution_report.md` with the structure below. Stop after reporting; do not invoke another skill, send external defect messages, or implement orchestration.

## Expected outputs

- `execution_report.md` containing:
  - Scope, review baseline, input/data/environment readiness, and any blocked prerequisites.
  - Execution ledger with commands, timestamps/timezone, project/filters, exit outcomes, and actual test counts for initial execution and each rerun.
  - Scenario/requirement-to-test outcome mapping, including unrun/blocked/skip cases.
  - Failure register, evidence-based classification/root cause, authored fixes and changed files, and correction/rerun history.
  - Verified runner-report/artifact locations, coverage limits, unresolved failures/blockers, and next actions.
- Framework-generated execution reports in the existing configured locations when execution reaches reporting.
- Updated automation source only if supported automation fixes were needed.

Report `Passed` only for the tested selection with no unresolved failures and explain retries/skips separately. Use `Failed`, `Blocked`, or `Partial` as appropriate. Missing runner output or unavailable execution is never a pass.

## Validation rules

- Intended and discovered selection agree; zero tests cannot count as successful execution.
- Counts and results reconcile with this run's actual runner evidence; do not sum rerun attempts as distinct scenarios or conflate expected/unexpected failures.
- Failure causes have evidence; application/data/environment issues are not falsely labeled automation defects.
- Every claimed correction has a source change and relevant validation result; original failures and flaky outcomes remain visible.
- Current report paths exist and belong to the recorded execution; unavailable artifacts are explicitly absent.
- Fixes preserve requirement assertions, fixture isolation, secrets, and authored/generated boundaries. No unrelated test, configuration, or environment changes.

## Error handling

For missing inputs, environment access, browsers, credentials, or data, report the specific prerequisite and stop affected execution. Do not install dependencies or alter system settings silently. For runner crashes, timeouts, or interrupted execution, preserve available evidence and report partial counts without claiming test outcomes that were never observed. Stop repeated repairs at the stated limit or when the cause is outside automation scope. Ask for missing evidence only when necessary; do not request approval already granted.

## Completion criteria

The report accurately accounts for the requested scope, actual execution/reruns, supported fixes, existing reports, and unresolved blockers. Report delivery can complete with failed or blocked tests; a clean pass requires evidence. Never automatically invoke the next skill, start Phase 10, or self-approve the business outcome.


## Reporting integration

Apply the [Allure reporting contract](../../../docs/allure-reporting.md) when running, preserving failures and delivering execution evidence. Include verified Allure artifacts and distinguish reporting probes from business outcomes in execution_report.md.

