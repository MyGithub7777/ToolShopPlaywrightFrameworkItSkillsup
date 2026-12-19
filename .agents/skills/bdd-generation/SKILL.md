---
name: bdd-generation
description: Convert supplied test scenarios and framework impact analysis into traceable Gherkin feature files, reusing compatible existing steps and documenting new step-definition needs and syntax validation.
---

# BDD generation

## Status

Phase 6 instruction workflow implemented. Business execution awaits supplied inputs. Skill implementation alone does not generate feature files.

## Objective

Translate approved test intent into readable, valid Given–When–Then scenarios while preserving requirement coverage and the framework's step vocabulary.

## Required inputs

- Test scenarios with stable scenario/requirement IDs, supported expected outcomes, preconditions, and test-data needs.
- Framework impact analysis and existing feature files, including the absence of features if confirmed.
- Workspace root, relevant step definitions/fixtures/configuration for reuse checks, and output directory. Propose `docs/artifacts/bdd-generation/<run-name>/` for the summary when unspecified; feature files follow the actual discovery path.
- Existing scope approvals or unresolved questions. Reuse already-established authorization; request missing critical business decisions rather than guessing.

## Execution instructions

1. Validate required inputs and scenario/requirement mappings. Identify blocked scenarios and exclude them only with an explicit coverage entry; do not invent their oracle. Inspect applicable guidance, feature discovery, language, existing step text, parameter types, and fixture bindings before edits.
2. Map each scenario to existing feature coverage. Reuse unchanged scenarios where sufficient and avoid duplicate scenarios/files. Reuse steps only when their wording, parameterization, fixture dependencies, and behavior match; superficially similar text does not prove semantic reuse.
3. Write business-readable Gherkin with Given preconditions, When actions, and Then observable outcomes. Use And/But appropriately and keep implementation details and secrets out of feature text. Use Background only for truly common preconditions.
4. Use Scenario Outline and Examples when the same behavior differs only in supplied data. Each example row must have valid source-supported inputs and oracle; verify placeholder columns, nonempty rows, and coverage of distinct rules. Do not create outlines merely to combine different workflows or hide a negative-path requirement.
5. Apply existing tag conventions; choose smoke/regression classifications only when supplied policy or user intent supports them. Preserve traceability with existing requirement/scenario tags, or explicit feature/scenario/Examples-row mappings in the report if no convention exists. Outline rows must retain individual scenario mappings.
6. Identify new or changed step definitions required. Document each exact expression, intended behavior, parameter types, fixture needs, and candidate target file. Do not implement step definitions in this skill. Check for overlapping expressions and ambiguous matches against existing definitions.
7. Create or update authored `.feature` files only within the agreed scope. Preserve user-authored scenarios and unrelated edits. Never edit generated test files or execute application tests merely to validate syntax.
8. Parse changed features with the installed Gherkin parser or another existing documented validation capability. Record exact commands/tool checks and results. Separately assess binding readiness using the installed BDD generator when useful and within scope. Do not equate undefined steps expected before Phase 7 with invalid Gherkin; report undefined/ambiguous bindings explicitly, and do not claim an executable feature until resolved.
9. Check requirement-to-scenario coverage against the input scenario inventory, including reused, new, excluded, and blocked cases. Write `bdd_generation.md` using the fields below and stop without invoking code implementation.

## Expected outputs

- New or updated authored `.feature` files in the framework's configured feature paths.
- `bdd_generation.md`: input/scope inventory, changed files, scenario/requirement-to-feature/scenario/example-row mapping, reused steps, exact new step expressions and target files, tags/outline decisions, coverage gaps, actual syntax and binding checks, and blockers.

Report syntactic validity and execution readiness separately. State `Draft — implementation required` when new steps remain, `Blocked` when missing business decisions prevent generation, or `Draft — awaiting review` when generation checks pass without unresolved bindings. Do not self-approve.

## Validation rules

- Changed feature files parse successfully; Given/When/Then intent and source-supported outcomes are preserved.
- Every in-scope input scenario is mapped, including explicit blocked/excluded entries. No orphan requirement IDs or unsupported extra behaviors.
- Each reused step matches actual semantics; new steps are enumerated without silent overlapping expressions.
- Outline placeholders and Examples columns match; individual rows remain traceable and no secrets appear in data tables.
- Tags follow observed policy and do not falsely classify scenarios.
- Record actual checks and failed/unperformed checks honestly. Generated artifacts are never hand-edited, and no runtime implementation is introduced here.

## Error handling

Request missing scenario, impact, framework, or oracle information and stop affected generation. If no syntax parser is available, do not install one silently or report validation passed; report the capability gap. Fix parse defects in authored features and rerun affected checks. Document undefined steps for implementation and ambiguous bindings as blockers. Preserve unrelated work and report any incomplete files.

## Completion criteria

Feature changes and the summary are delivered with valid syntax, explicit coverage, and documented step-implementation needs. Delivery may be complete before runtime binding is complete; report the difference. Never automatically invoke the next skill or introduce orchestration.


## Reporting integration

Preserve scenario names, readable steps and traceability tags as report metadata under the [Allure reporting contract](../../../docs/allure-reporting.md); reporting labels never establish business approval.

