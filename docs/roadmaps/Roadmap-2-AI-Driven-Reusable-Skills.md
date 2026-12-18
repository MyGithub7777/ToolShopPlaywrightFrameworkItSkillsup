# Roadmap 2 — Phase 1: Understanding AI Skills

Primary specification: [Roadmap 2 reference](../reference/Roadmap2_reference.md).
Execution evidence: [Roadmap 2 progress](../progress/AI-Driven-Reusable-Skills-progress.md).

## Scope and inputs

Phase 1 explains reusable AI skills and demonstrates how Codex follows skill instructions. Inputs are the primary specification, the Roadmap 1 reference and progress log, the existing framework, and the Codex skill documentation. No application requirements are needed for this educational phase.

The output is this guide, a worked example, and recorded validation. Creating the central skills folder and validating repository skill discovery belong to Phase 2. The seven lifecycle skills belong to later phases. Do not invoke a next skill automatically or introduce agent orchestration.

## What is an AI skill?

A skill packages instructions for a repeatable task, with optional scripts, reference material, and assets. Codex reads those instructions and uses its available tools to perform the work. The instructions describe decisions, required inputs, expected outputs, validation, and when to stop; they do not guarantee a correct result without validation.

Reusable skills reduce repeated prompting, preserve team conventions, and make results easier to review. Keep the workflow application-independent: supply requirements, framework paths, environment information, and test data as inputs rather than embedding a particular application's credentials, URLs, or selectors.

A skill operates during development. It does not replace Playwright's test runner, a page object, a step definition, or a fixture. Scripts are optional; an instruction-only skill is sufficient for many tasks. See the [official skill documentation](https://learn.chatgpt.com/docs/build-skills).

## What is SKILL.md?

`SKILL.md` is the skill's entry point. YAML frontmatter supplies the required `name` and `description`; the Markdown body provides the workflow. The name identifies the capability, and the description explains when to use it. Choose a concise lowercase name with hyphens and give the skill directory the same name.

Typical structure, shown for learning only:

```text
skill-name/
  SKILL.md             # Required metadata and instructions
  scripts/             # Optional executable helpers
  references/          # Optional supporting documentation
  assets/              # Optional output templates/resources
  agents/openai.yaml   # Optional UI metadata and invocation policy
```

Only create supporting resources when needed. For this roadmap, each future skill must describe its objective, required inputs, execution instructions, expected outputs, validation rules, error handling, and completion criteria. These are project conventions for the body, beyond the required name and description metadata.

## Discovery and invocation in Codex

Codex loads local skills from repository, user, admin, and system locations. The repository location planned here is `.agents/skills/<skill-name>/SKILL.md`. In Git repositories, Codex scans `.agents/skills` from the current working directory through the repository root. This workspace has no Git metadata at review time; verify discovery in the actual client during Phase 2 rather than assuming it works.

In Codex CLI or the IDE extension, use `/skills` or type `$` to select a skill explicitly. Codex can also select applicable skills implicitly. It reads the selected `SKILL.md` body, then loads supporting resources only as needed. Skill metadata availability varies by client/version; current CLI documentation describes versions that initially list only names and locations. A Markdown example in `docs/` is not an installed skill. Codex documents automatic detection of skill changes and recommends restarting if changes do not appear. These behaviors are described in the [official discovery and invocation documentation](https://learn.chatgpt.com/docs/build-skills).

Selecting a skill does not run every script in its folder, install dependencies, or authorize extra actions. The skill must stay within the user's request and existing tool permissions. An approval gate in a workflow still applies after invocation.

## Simple example using Codex

The following is a complete instruction-only teaching example. It remains embedded here to preserve the Phase 2 folder-creation checkpoint.

```markdown
---
name: summarize-supplied-text
description: Summarize text supplied by the user and identify missing information when a concise factual recap is requested.
---

# Summarize supplied text

## Objective
Produce a concise factual recap using only the supplied text.

## Required inputs
Source text from the user.

## Execution instructions
1. Check that source text was supplied. If absent, ask for it and stop.
2. Extract the stated facts without adding assumptions.
3. Return a short summary and identify material information not stated.

## Expected outputs
A Summary section and a Missing information section in the response.

## Validation
Every summary statement must be supported by the supplied text.
Distinguish missing information from confirmed facts.

## Error handling and completion
Report absent or contradictory input and request clarification where needed.
Finish after the validated recap; do not start another workflow.
```

After a skill like this is installed and discovered, a Codex prompt would be:

```text
Use $summarize-supplied-text.
Source text: The nightly suite ran 12 tests. Ten passed and two failed.
```

Worked execution of the embedded instructions in this Phase 1 session:

**Summary:** The nightly suite ran 12 tests: 10 passed and 2 failed.

**Missing information:** The text does not identify the failing tests or their causes.

Validation: the counts match the supplied text and total 12; no failure cause is invented. With no source text, the required response is to request it and stop. This is a manual execution of the embedded example by Codex, not evidence of installed-skill discovery or `$summarize-supplied-text` activation. Actual discovery is a Phase 2 check.

## Fit with the existing framework

Roadmap 1 uses this flow:

```text
features/*.feature
  -> playwright-bdd generation
  -> Playwright runner using src/config/fixtures.ts
  -> src/steps/*.ts
  -> src/pages/*.ts
  -> application and execution report
```

The fixture owns the scenario-scoped page object. Steps consume it and contain assertions; the page object contains locators and actions. The configuration controls discovery, environment loading, Chromium, and reports. Credentials remain local in ignored `.env`; generated tests and reports remain ignored.

Future skills should inspect and preserve these boundaries. A generic skill can accept a framework root and derive its conventions from the supplied files. The current application's page-object details are implementation inputs, not universal skill instructions. Phase 1 changes no runtime code, configuration, dependencies, or scenarios.

## Completion check

- Explain a skill as a reusable workflow and identify its benefits.
- Identify required `SKILL.md` metadata and optional supporting resources.
- Explain explicit invocation, implicit selection, and progressive loading.
- Distinguish a documented example from a discovered skill.
- Trace the example's inputs, output, missing-input behavior, and validation.
- Preserve the framework and stop for approval before Phase 2.

Phase 1 delivery and validation are recorded in the progress log. User acceptance remains a separate checkpoint.
