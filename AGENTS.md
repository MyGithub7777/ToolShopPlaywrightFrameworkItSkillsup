# Repository agent instructions

## Responsibilities

Work within the user's requested scope. Inspect current files and user changes, select the relevant reusable skill, preserve framework conventions, validate results, and report actual evidence. Opening this repository does not start a business workflow.

Read the [framework guidelines](docs/framework-guidelines.md) before changing automation. Follow the [requirement-to-execution workflow](docs/requirement-to-execution-workflow.md) for routing, dependencies, approval gates, state, repairs, and final reporting. Follow [Roadmap 3](docs/roadmaps/Roadmap-3-AI-Agent-Orchestration.md) for setup/validation work and consult its [progress record](docs/progress/AI-Agent-Orchestration-progress.md) before continuing milestones.

## Skill selection

| Requested outcome | Skill entry point |
|---|---|
| Analyze designated business requirements | [requirement-analysis](.agents/skills/requirement-analysis/SKILL.md) |
| Design scenarios from approved requirements | [test-scenario](.agents/skills/test-scenario/SKILL.md) |
| Assess reuse and framework changes | [framework-impact-analysis](.agents/skills/framework-impact-analysis/SKILL.md) |
| Generate authored Gherkin | [bdd-generation](.agents/skills/bdd-generation/SKILL.md) |
| Implement automation | [code-implementation](.agents/skills/code-implementation/SKILL.md) |
| Review/correct selected changes | [code-review](.agents/skills/code-review/SKILL.md) |
| Execute, diagnose, and repair automation | [run-and-fix](.agents/skills/run-and-fix/SKILL.md) |

Read the selected `SKILL.md` and applicable linked contracts before execution. Announce skill use and validate required inputs. Accept equivalent direct inputs for an independently requested skill; do not automatically run other stages to manufacture prerequisites.

For an explicitly requested full lifecycle, one Codex agent coordinates these seven skills sequentially according to the workflow. A skill's instruction to stop without invoking the next skill ends that invocation. Only the outer coordinating agent may then start the next invocation after its gates pass and within the user's authorization. Keep skills independently callable; do not implement chaining inside them or add a runtime orchestration service.

## Framework protection

Follow the [Allure reporting contract](docs/allure-reporting.md) for reporter/lifecycle changes, attachment privacy, result cleanup and execution evidence. Preserve the active Playwright BDD runner and validate reporting through its existing lifecycle.

- Preserve unrelated work, existing scenarios, configured environments, and dependency/script conventions. Inspect semantic reuse before introducing page objects, methods, steps, fixtures, or helpers.
- Keep page actions/locators in page objects, assertions in steps, and page-object construction in test-scoped fixtures. Use the fixture-exported BDD functions; preserve scenario isolation.
- Never hand-edit generated tests. Regenerate with existing tooling, verify bindings/discovery, and run checks appropriate to actual changes.
- Require authorized application/DOM evidence for locators and source evidence for business expectations. Roadmap examples and existing application behavior do not become approved requirements automatically.
- Keep credentials in existing ignored mechanisms; never print them or persist them in shared reports/state. Do not silently install dependencies or modify external systems.

## Decisions and completion

Reuse valid prior authorization. Do not infer business approval from a filename, generated artifact, or setup instruction. Ask only for genuinely missing decisions or inputs and keep blocked scope explicit. Honor user deferrals without inventing validation results.

For actual lifecycle runs, maintain exact artifact versions, approvals, traceability, questions, repair counts, and execution provenance using the workflow state contract. Check for stale inputs on resume. Apply the bounded repair budget without resetting or multiplying it across stages.

Report changed files, performed checks, real execution counts, verified artifact paths, and pending issues. Distinguish instruction implementation, artifact validation, tested outcomes, and user acceptance. Never claim a test or end-to-end agent workflow passed without observing it.
