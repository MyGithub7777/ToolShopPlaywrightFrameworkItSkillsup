---
name: framework-impact-analysis
description: Assess test scenarios against an existing automation framework to identify reusable methods, impacted files, new components, data and configuration changes, and a traceable implementation approach.
---

# Framework impact analysis

## Status

Phase 5 instruction workflow implemented. Business execution awaits supplied inputs. A request to implement this skill alone does not run framework impact analysis.

## Objective

Plan the smallest maintainable framework changes needed to automate the supplied scenarios while preserving existing architecture and coding conventions.

## Required inputs

- User-designated test scenarios with stable scenario IDs and requirement mappings.
- Readable existing automation workspace and any supplied coding standards or constraints.
- Output directory; if unspecified, propose `docs/artifacts/framework-impact-analysis/<run-name>/` without overwriting prior work.
- Related requirement analysis and application evidence when supplied. Request only missing information necessary for the requested assessment; do not automatically run upstream skills.

## Execution instructions

1. Validate the scenario inventory, mappings, input accessibility, and assessment scope. Inspect applicable workspace guidance and current files before planning. Distinguish supplied facts from unresolved scenario assumptions. With no scenarios or workspace, request them and stop.
2. Inventory feature discovery, step registration, page objects, custom fixtures, utilities, configuration, dependencies/scripts, test data, reporting, and artifact-ignore conventions. Record actual paths and symbols with evidence; an empty reserved directory does not prove an implementation exists.
3. For each scenario, inspect candidate existing steps, methods, page objects, and fixtures. Classify each mapping as reuse unchanged, modify, create, or blocked. Verify semantic compatibility and data/fixture lifecycle rather than selecting methods by similar names alone. Include file/symbol references and the reason for each choice.
4. Identify impacted and new page objects, step definitions, fixtures/components, test data, and configuration. Explain new abstractions only where existing components cannot meet the requirement. Record required application/DOM evidence as an input gap rather than inventing selectors or URLs.
5. Produce a file-change matrix: change ID (`IMP-001`), scenario/requirement IDs, actual workspace-relative path, existing symbol or proposed symbol, operation, reason, reuse decision, dependencies, risks, and validation approach. Distinguish proposed paths from existing files. Keep generated output out of the authored change plan.
6. Define implementation order from actual dependencies and scenario behavior. Specify data preparation/reset, environment variable names, and isolated fixture lifecycle where relevant; do not include secret values. Configuration/dependency changes need a concrete justification and compatibility assessment, not a generic framework redesign.
7. Identify scope gaps, assumptions, duplicate work, unresolved application questions, and compatibility risks. Preserve existing user changes. This skill is read-only for framework code: write only its report, not implementation or generated tests.
8. Write `framework_impact_analysis.md` with the structure below. Validate all current-path/symbol claims by inspecting the workspace. Report input coverage, actual validation, proposed changes, and blockers. Stop without invoking BDD generation.

## Expected outputs

`framework_impact_analysis.md` containing:

- Delivery status, input inventory/versions, assessed scope, and exclusions.
- Framework inventory and architecture/convention evidence.
- Scenario-to-reusable-component mappings.
- File-change matrix with stable impact IDs and create/modify/reuse decisions.
- Test-data and configuration impact.
- Dependency-ordered implementation approach and validation commands derived from the actual workspace.
- Risks, assumptions, missing evidence, clarification questions, and completion summary.

Use `Draft — blocked scope remains` when gaps prevent a complete plan; otherwise `Draft — awaiting review`. Do not self-approve.

## Validation rules

- Every in-scope scenario has an impact decision, including unchanged reuse and blocked scenarios; all requirement/scenario references resolve.
- Existing paths and symbols exist and support the claimed use. Proposed paths are explicitly labeled and follow observed conventions.
- Each proposed edit or new component is justified by scenario behavior. No generated test edits, duplicate step definitions, unnecessary dependencies, or unrequested abstractions are planned.
- Page actions, step assertions, fixture lifecycle, configuration ownership, test data, and environment handling follow the inspected framework. For a Playwright BDD workspace, prefer its existing feature/POM/step/fixture boundaries rather than imposing a new architecture.
- Validation commands are sourced from installed scripts/configuration and clearly marked planned rather than executed.
- Only the report is authored; preserve application code and secrets.

## Error handling

Ask for missing scenarios, workspace access, or critical business/application evidence. Do not infer a working locator or reusable method from an unverified name. An incomplete assessment may be delivered only with explicit limitations and authorized partial scope. Report unreadable files or conflicts with existing conventions before claiming coverage; retain the report and questions without making implementation changes.

## Completion criteria

The report accounts for every in-scope scenario, substantiates reuse, identifies all proposed file/data/configuration changes and dependencies, and states validation plans and unresolved blockers. Distinguish plan readiness from implemented or tested code. Never automatically invoke the next skill or implement orchestration.


## Reporting integration

Assess reporter, artifact lifecycle and dependency compatibility using the [Allure reporting contract](../../../docs/allure-reporting.md); include reporting impacts and required evidence in the change matrix.

