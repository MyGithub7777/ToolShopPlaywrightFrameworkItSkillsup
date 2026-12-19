# Requirement-to-execution workflow

## Scope and entry

This document coordinates the seven existing skills through one Codex agent. Follow [framework guidelines](framework-guidelines.md) for implementation and [AGENTS.md](../AGENTS.md) for repository responsibilities. The [Roadmap 3 plan](roadmaps/Roadmap-3-AI-Agent-Orchestration.md) defines setup and validation milestones.

Start only for a requested outcome. A full lifecycle request uses the sequence below. A standalone request invokes only the requested skill with valid equivalent direct inputs; it does not silently trigger upstream or downstream work. A skill-implementation or instruction-authoring request does not authorize business execution.

Select the skill from intent and current inputs, read its `SKILL.md` and linked contracts, announce its use, then validate prerequisites. Each skill returns at its own stop boundary. The outer coordinating agent may then invoke the next skill only if the requested scope and handoff gate authorize it. No skill invokes another, and no subagent or Playwright runtime orchestrator is required.

## Sequence and handoffs

| Stage / skill | Required inputs | Deliverables and validation |
|---|---|---|
| 1. `requirement-analysis` | User-designated business sources/text, scope, source versions | `requirement_analysis.md` and `requirement_analysis.xlsx`; source evidence, REQ/AC IDs, gaps/questions, paired report validation. Record business approval before scenario design. |
| 2. `test-scenario` | Approved requirements/criteria and approval evidence; data/scope constraints | `test_scenarios.md` and `test_scenarios.xlsx`; SCN IDs, observable oracles, requirement coverage including gaps, data needs, paired report validation. |
| 3. `framework-impact-analysis` | Scenarios with mappings and current framework | `framework_impact_analysis.md`; verified reuse, IMP IDs, file-change matrix, dependencies, data/configuration impact and validation approach. |
| 4. `bdd-generation` | Scenarios, impact report, existing features/steps/fixtures | Authored `.feature` files and `bdd_generation.md`; valid syntax, exact new step needs, reuse decisions, feature/Examples mappings, separate binding readiness. |
| 5. `code-implementation` | Features, impact plan, framework conventions, verified application/DOM evidence, data | Authored automation changes and `code_implementation.md`; traceability, locator evidence, type/binding/discovery validation, actual executed scope or runtime blocker. |
| 6. `code-review` | Explicit changed files/baseline, conventions, relevant business/coverage inputs | Reviewed code and `code_review.md`; substantiated REV findings, supported scoped corrections, checks and residual issues. Explicit read-only requests prohibit corrections. |
| 7. `run-and-fix` | Reviewed baseline, explicit selection, authorized environment/access and data | `execution_report.md`, current runner artifacts, supported automation fixes; FAIL register, original outcomes, bounded reruns, final selection outcomes and unresolved blockers. |

Do not demand an upstream invocation when equivalent approved direct inputs satisfy a standalone skill. Inspect actual artifact content; filenames do not establish approval, review, correctness, or freshness.

## Handoff gates

Advance automatically when the request authorizes the next stage, required input/output validation passes, necessary approval is recorded, and no blocking question affects the selected scope. Preserve earlier authorization and avoid repeated confirmation. A request to complete a roadmap authorizes its implementation scope, but does not invent a business source or approve newly derived business meaning.

Ask a focused question when required business meaning, expected outcome, critical application evidence, data/access, or approval is missing. Produce complete reviewable outputs before asking for their approval. Approval evidence must identify who/what supplied the decision, the approved artifact version and scope, and unresolved exclusions. A generated or validated report remains distinct from user-approved requirements. Never self-approve.

Stop affected work for invalid/inaccessible inputs, failed exports, unresolved conflicting rules, ambiguous bindings, critical unresolved review findings, mismatched/zero test discovery, unavailable execution prerequisites, exceeded scope, or exhausted repair budget. Preserve valid partial outputs and state why they cannot be consumed downstream. Partial scope requires authorization and explicit coverage exclusions.

New undefined steps enumerated by BDD generation may proceed to implementation after syntax validation. Ambiguous bindings block progression. Complete executable bindings, the intended fixture import, and matching discovery are required before browser execution. Syntax validity does not prove binding or runtime correctness.

## Artifact and state contract

Choose one unique run ID without overwriting prior work. Use `docs/artifacts/<skill-name>/<run-id>/` for each skill's reports and `docs/artifacts/orchestration/<run-id>/workflow_state.md` for coordination. Features/source stay under their configured framework paths; keep runner reports in existing configured locations. A supplied alternate output directory is acceptable if recorded explicitly.

Create workflow state only for an actual requested run, not merely because the instruction files exist. Use these sections:

| State field | Required content |
|---|---|
| Identity and scope | Run ID, requested outcome, source inventory/versions, included/excluded requirements, code baseline or content hashes, authorization evidence. |
| Stage ledger | Skill, stage status, exact input/output paths, versions or hashes, delivery status, validation status, business approval status/provenance, next action. |
| Decisions and questions | Stable IDs, affected scope, answers/evidence, open questions, explicit prerequisite deferrals. |
| Coverage | Source -> REQ/AC -> SCN -> feature/scenario/Examples row -> implementation -> review -> test outcome mappings; blocked/excluded/unrun entries. |
| Repair ledger | Failure/finding ID, classification, original evidence, correction, attempt number/budget, revalidation result. |
| Execution evidence | Commands, timestamps/timezone, project/filters, exit results, discovered/executed/pass/fail/skip counts, baseline, verified report/artifact locations. |

Stage states are `Not started`, `Running`, `Completed`, `Blocked`, or `Stale`. Keep skill-specific draft statuses as delivered; `Completed` records a stage's delivery and never silently grants approval or declares a passing test. Store secrets nowhere in the state.

Before each handoff or resume, reopen recorded artifacts, check versions/hashes, restore authorization/questions/attempt counts, and verify references. If a source or code dependency changed, mark affected downstream records stale and rerun only affected work. Preserve old evidence and stable IDs; do not recycle retired IDs or select the newest-looking filename as a baseline.

## Validation rules

For execution/reporting evidence, apply the [Allure reporting contract](allure-reporting.md). Include current Allure result/report provenance alongside existing runner artifacts; preserve failing attempts and keep reporting-only probes separate from business scenario outcomes.

For paired reports, follow the requirement-analysis and test-scenario output contracts. Generate real XLSX with available tools, reopen saved workbooks, verify sheets/counts/IDs/statuses/references/substantive records against Markdown, and keep formula-like source text literal. Review layout when available and disclose limitations. Do not silently install tooling, substitute renamed CSV, or treat a failed workbook export as a successful handoff.

Validate evidence meaning as well as reference existence. Every in-scope requirement appears in coverage even with no scenario. Missing rules/oracles remain gaps; do not add customary negative/boundary behavior merely to fill categories. Verify semantic reuse against actual code and fixture/data lifecycle.

Match runner evidence to the current code and inputs. Preserve relevant reports before later executions overwrite them. A filtered rerun proves only its selection; report skipped, flaky, blocked, and unrun cases separately and never sum attempts as unique scenarios.

## Failure handling and repair limits

Classify by evidence: input/validation/export blocker, automation defect, application defect, data issue, environment issue, or undetermined. Retain uncertainty where diagnosis is incomplete. Fix only supported automation or artifact defects within authorized scope. Do not alter external systems, invent data, weaken business assertions, skip failures, add fixed sleeps, or increase runner retries to obtain a pass.

Use the user's repair limit when supplied; otherwise allow at most two evidence-supported correction/revalidation cycles per failing stage or failure. Preserve the run-and-fix limit of two correction/rerun cycles per failure. These are the same budget for a given failure, not nested allowances. Stop earlier when no new diagnosis or progress exists; resuming or restarting the pipeline does not reset the count.

Record original failures and every correction/rerun. If a run-and-fix correction changes source, the outer coordinator rechecks affected code-review findings and may explicitly invoke code-review for that changed scope before completion. Neither skill initiates this loop. Recheck affected type/binding/discovery/runtime behavior as necessary; broaden regression execution only for relevant shared changes or unresolved failures.

For application/data/environment/undetermined failures, report evidence and the next action without unauthorized repairs. Unavailable tools or an interrupted runner produce `Blocked` or `Partial`, not an invented outcome.

## Final delivery and stopping

Write the execution report required by run-and-fix and provide a concise summary of:

- Requirement/criterion coverage, implemented/reused/blocked scenarios, and exclusions.
- Existing components reused and authored files created/modified with reasons.
- Review findings, corrections, actual checks, and remaining risks.
- Actual execution selection/counts, initial failures, fixes, reruns, skips/flaky/unrun cases, and verified report paths.
- Pending questions/issues and actionable next steps.

Stop when the authorized scope is delivered, a required decision blocks progression, or a repair limit is reached. Distinguish artifact delivery, validation, runtime success, and user acceptance. Request final acceptance only on concrete reviewable results.

## Coordination requirement coverage

| Requirement | Governing section |
|---|---|
| ORCH-001 | Scope and entry: intent-based selection and standalone routing. |
| ORCH-002 | Sequence and handoffs; dependency gates. |
| ORCH-003 | Handoff gates; separate approval provenance. |
| ORCH-004 | Artifact and state contract; exact paths and versions/hashes. |
| ORCH-005 | Validation rules; saved Markdown/XLSX consistency. |
| ORCH-006 | Coverage state and evidence-based mappings. |
| ORCH-007 | Handoff gates; parsing versus executable bindings. |
| ORCH-008 | Persistent decisions, questions, authorization, and resume checks. |
| ORCH-009 | Stale detection and affected downstream reruns. |
| ORCH-010 | Failure classifications and scoped repairs. |
| ORCH-011 | Shared bounded repair budget and preserved attempt history. |
| ORCH-012 | Current execution provenance and honest final outcomes. |

These rules implement instruction-level coordination. Real agent validation requires user-designated requirements and observed execution; a table of rules is not evidence that the lifecycle has run.
