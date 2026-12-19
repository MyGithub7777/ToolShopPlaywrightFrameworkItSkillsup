---
name: code-review
description: Review and correct supplied automation code for framework conventions, duplication, reusable components, locator and wait reliability, assertion quality, flakiness, and requirement-to-scenario coverage.
---

# Automation code review

## Status

Phase 8 instruction workflow implemented. Execution awaits supplied code and scope. Skill implementation alone does not review or alter business automation.

## Objective

Review maintainability, correctness, and coverage of automation code, fix supported review issues within scope, and validate the corrections.

## Required inputs

- User-designated automation changes or a clearly identified set of files to review, plus the existing framework.
- Applicable coding standards and source baseline/diff when available. Without Git metadata, use supplied files or another explicit comparison baseline; do not invent a diff.
- Related features, requirements, scenarios, impact/implementation reports when available for coverage verification. Report absent business baselines as a coverage limitation.
- Output directory; propose `docs/artifacts/code-review/<run-name>/` when unspecified. Identify whether the request authorizes corrections or is explicitly read-only.

## Execution instructions

1. Validate review scope and input accessibility. Read applicable guidance and current implementation before drawing conclusions. Separate existing defects from introduced regressions when evidence permits. Preserve user changes and unrelated files.
2. Trace feature steps through their bindings, fixtures, page objects, and data/configuration. Review architecture and naming against actual conventions, dependency compatibility, and fixture lifecycle. Identify duplicated steps, methods, selectors, and abstractions; reuse only semantically equivalent components.
3. Inspect locator evidence, uniqueness, scoping, dynamic content handling, waits, assertions, asynchronous operations, and error handling. Identify plausible flakiness causes such as fixed sleeps, global state, data leakage, test-order dependency, swallowed exceptions, weak success markers, or retries masking an underlying failure. Distinguish a suspected risk from a reproduced failure.
4. Compare requirement/criterion-to-scenario-to-code coverage using supplied baselines. Inspect negative/boundary assertions where applicable. Report missing or blocked behavior; do not invent additional requirements or treat raw test counts as coverage proof.
5. Record actionable findings before correction: stable `REV-001` ID, severity with rationale, file/symbol/line evidence, triggering condition, impact, scenario/requirement IDs where known, proposed correction, status, and validation evidence. Do not manufacture findings or severity for stylistic preferences.
6. For a review-and-fix request, correct supported issues in the authorized scope using the smallest compatible change. A plain invocation of this skill includes corrections unless the user explicitly limits it to read-only review. Do not broaden into framework redesign, add unrelated scenarios, alter business expectations, or repair pre-existing out-of-scope issues silently. Record deferred issues and reasons.
7. Type-check corrected code, regenerate/check BDD bindings and discovery where relevant, and run appropriate affected scenarios when environment/data and authorization permit. Use existing installed scripts/tooling; report unavailable checks. Reinspect each fix against its original finding and scan affected shared components for regressions.
8. Write `code_review.md` and report findings, fixes, actual validation, and residual risks. Stop without invoking run-and-fix or another skill.

## Expected outputs

- `code_review.md`: review scope/baseline, standards inspected, findings ordered by impact, corrections and changed files, coverage assessment, actual commands/results/test counts, unresolved findings/blockers, and review limitations.
- Reviewed automation code, with corrections where authorized. An explicitly read-only request produces findings without code edits.

If no issues are found, state the reviewed scope and evidence plus residual test/coverage limits. Do not claim absence of defects beyond that scope or self-approve.

## Validation rules

- Findings are substantiated by code/evidence and distinguish observed failures from potential risks.
- Corrections preserve architecture, assertions' business meaning, scenario scope, and secrets; generated tests are never manually edited.
- Duplicate removal preserves mappings and fixture semantics. No new ambiguous bindings or global shared page objects are introduced.
- Every fixed finding has a documented correction and affected validation result. Untested fixes remain clearly unverified; unresolved findings are not marked fixed.
- Coverage claims trace to supplied business sources; missing baselines and unavailable browser execution remain explicit.
- Report only actual commands, results, and artifact paths; preserve unrelated work.

## Error handling

Request missing target files or review scope rather than reviewing arbitrary workspace code. If source requirements or runtime access are missing, perform authorized code review with explicit coverage/execution limits. Stop unsafe or out-of-scope corrections and report the needed decision. Diagnose failed correction checks and either fix within scope or report the unresolved defect without silently discarding user work.

## Completion criteria

The agreed review is documented, supported fixes are applied when authorized, affected checks are reported, and unresolved issues and risks remain visible. Review delivery is distinct from an all-tests-pass claim or user approval. Never automatically invoke the next skill or introduce orchestration.


## Reporting integration

Review reporter compatibility, lifecycle reuse and reporting evidence against the [Allure reporting contract](../../../docs/allure-reporting.md); report substantiated privacy, stale-result or attachment defects without inventing successful execution.

