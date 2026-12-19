---
name: code-implementation
description: Implement supplied BDD scenarios using an existing automation framework's page objects, step definitions, fixtures, utilities, and test-data conventions, then validate code and report changes.
---

# Code implementation

## Status

Phase 7 instruction workflow implemented. Business execution awaits supplied inputs. Skill implementation alone does not modify automation code.

## Objective

Implement the agreed BDD behavior with maintainable automation while preserving framework architecture and coding standards.

## Required inputs

- Target feature files and framework impact analysis with scenario/requirement mappings and proposed changes.
- Existing automation workspace, coding standards, configuration, and relevant fixtures/steps/page objects.
- Authorized application access or verified DOM/locator evidence and test-data requirements for affected interactions. Read required environment variable presence privately; never print values.
- Scope and report output directory; propose `docs/artifacts/code-implementation/<run-name>/` if unspecified.

## Execution instructions

1. Validate input accessibility, scenario intent, unresolved impact decisions, and application evidence. Inspect current files and applicable guidance before editing. Identify existing user changes; do not replace unrelated work. Ask for missing behavior, verified locators, or data that blocks implementation.
2. Recheck reusable methods, steps, and fixtures against current code. Follow observed naming, imports, TypeScript options, POM organization, and dependency versions. Keep page interactions and locators in page objects, assertions in steps where the framework does so, and page-object lifecycle in scenario-scoped fixtures. Do not introduce global shared page objects or a new architecture.
3. Create or update page objects only for the affected behavior. Prefer verified role, label, or test-ID locators and appropriately scoped selectors. Confirm uniqueness and meaning from actual application/DOM evidence; never invent selectors or authenticated markers. Preserve existing compatible methods; avoid duplicate interaction wrappers.
4. Implement or update step definitions under the supplied framework's step directory. In this Playwright BDD framework that is `src/steps/`; use the existing custom-fixture BDD exports and `src/config/fixtures.ts` for needed page-object instances. Reuse compatible step expressions and check overlap/ambiguity before adding new ones.
5. Use locator actions, Playwright auto-waiting, and retrying assertions. Add condition-based waits only for a demonstrated readiness need. Avoid fixed sleeps, broad forced clicks, swallowed failures, unconditional retries, or assertions weakened to match faulty behavior.
6. Manage data through existing data/configuration conventions. Keep secrets in existing ignored environment mechanisms, validate missing required variables without showing values, and isolate scenario-created state. Use only agreed test data and setup/reset operations. Never alter supplied business rules to make code pass.
7. Limit configuration or dependency edits to justified impact decisions and preserve existing scripts unless a concrete compatibility fix is necessary. Explain that fix and verify installed-version support. Never edit generated tests; regenerate them using existing tooling.
8. Validate the affected scope: type-check, generate BDD bindings, inspect test discovery/counts, and run appropriate targeted scenarios when authorized environment/data are ready. Derive commands from package scripts and installed tooling. Confirm generated tests use the intended custom test object. Broaden checks only when shared changes or failures justify it.
9. Write `code_implementation.md` with actual evidence and stop without invoking code review or another skill.

## Expected outputs

- New or updated automation code within the agreed impact scope.
- `code_implementation.md` with input/scope inventory, scenario/requirement-to-code mapping, changed files/symbols and reasons, reused components, locator evidence, fixture/data/configuration decisions, compatibility deviations, commands and exit/results, discovered/executed test counts, report paths, and unresolved blockers.

Distinguish type-check/binding validation from actual browser execution. Mark omitted execution as `Not run` with its reason and do not claim runtime correctness.

## Validation rules

- Each in-scope feature step has exactly one intended binding; scenario/requirement mappings remain intact.
- Source type-checks, generation/discovery are evaluated, and generated imports use the correct fixture where applicable. Failures remain visible.
- Page-object construction follows fixture scope; assertions, actions, and configuration retain their existing responsibilities.
- Locators and expected outcomes have evidence. No placeholder selectors, hardcoded secrets, arbitrary waits, duplicate steps, or generated-file edits.
- Test-data isolation and any shared-method changes are assessed for regressions; checks match actual edits.
- Report only performed checks, real test counts, and existing artifact paths. Keep source inputs and unrelated work intact.

## Error handling

Stop affected work for inaccessible application evidence, missing credentials/data, contradictory scenarios, or incompatible architecture requirements. Report specific blockers and any implemented partial scope. Do not silently mock application behavior or replace headed/headless settings to bypass environmental failures; use an authorized per-run override only when appropriate. Diagnose type/binding defects, fix authored code, and rerun affected checks. Report application/data/environment failures rather than changing business assertions.

## Completion criteria

Agreed code and the implementation report are delivered with traceable behavior, appropriate validation, and clearly separated unexecuted scope. If runtime evidence is missing, report implementation delivery and the execution blocker separately. Never automatically invoke the next skill, self-approve the work, or introduce orchestration.


## Reporting integration

For reporter or lifecycle changes, reuse the active runner and follow the [Allure reporting contract](../../../docs/allure-reporting.md). Include actual reporting validation or specific limitations in code_implementation.md.

