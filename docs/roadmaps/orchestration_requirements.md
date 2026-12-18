# Orchestration requirements

## Status and evidence

Roadmap 2 Phase 10, 15 December 2026 (Asia/Calcutta).

Primary specification: [Roadmap 2 reference](../reference/Roadmap2_reference.md). Implementation and validation evidence: [progress log](../progress/AI-Driven-Reusable-Skills-progress.md). Skill inventory and invocation examples: [skill guide](Roadmap-2-Skill-Structure.md).

This document identifies coordination requirements from inspection of the seven implemented skill contracts. Their structure and Codex discovery have passed validation. Independent business execution, expected-output verification, and the complete manual workflow demonstration remain pending user-supplied inputs. Findings below are contract-review findings, not failures observed during a completed lifecycle run.

No orchestrator, agent delegation, automatic skill invocation, or Roadmap 3 implementation is included.

## Manual workflow and dependencies

| Order / Skill | Required handoff | Output for the next manual step |
|---|---|---|
| 1 / requirement-analysis | Designated business sources and scope | requirement_analysis.md and requirement_analysis.xlsx; clarification answers and approval provenance |
| 2 / test-scenario | Approved analysis and acceptance criteria | test_scenarios.md and test_scenarios.xlsx; coverage, data needs, gaps |
| 3 / framework-impact-analysis | Scenarios and current framework | framework_impact_analysis.md; proposed file changes, reuse, dependencies |
| 4 / bdd-generation | Scenarios, impact analysis, existing features and bindings | Authored .feature files and bdd_generation.md; traceability and new step needs |
| 5 / code-implementation | Features, impact analysis, current code, application evidence and data | Authored automation changes and code_implementation.md; actual validation evidence |
| 6 / code-review | Target changes, conventions, business coverage baseline | Reviewed/corrected code and code_review.md; unresolved issues and validation |
| 7 / run-and-fix | Reviewed code, explicit scenario selection, environment and data | execution_report.md, current runner artifacts, supported automation fixes |

Each skill remains independently callable with equivalent direct inputs. This sequence is a manual dependency guide, not an executable pipeline. No skill automatically starts another.

## Coordination requirements for Roadmap 3 consideration

| ID | Contract-review finding | Required capability and acceptance evidence |
|---|---|---|
| ORCH-001 | Seven independently discoverable skills do not select a business stage themselves. | Select the skill from the user's requested outcome and available inputs. Show the selected skill and missing prerequisites; never equate discovery with execution. |
| ORCH-002 | The workflow order is currently followed by the operator. | Represent dependencies explicitly. A later stage must not run with missing required artifacts; valid direct inputs must still allow independent skill use. |
| ORCH-003 | Existing filenames do not establish approval or correctness. | Track approval separately from generated/validated status. Preserve prior authorization and its scope; do not repeat waived confirmation stops or infer business approval from implementation approval. |
| ORCH-004 | Outputs use separate proposed per-skill run directories. | Keep an explicit handoff manifest with run ID, skill, exact input/output locations, versions or content hashes, validation results, and approval provenance. Do not select a stale artifact merely by filename. |
| ORCH-005 | Markdown and Excel encode the same records but can drift. | Validate matching IDs, counts, statuses, references, and substantive content before handoff. A workbook export failure must remain a partial result, not a successful two-file delivery. |
| ORCH-006 | Business IDs cross document and code boundaries. | Preserve REQ/AC/SCN mappings through features, outline rows, implementation, review, and execution. Detect orphan references, duplicate IDs, unmapped requirements, and explicitly excluded scope. |
| ORCH-007 | Valid Gherkin can intentionally lack implementations before Phase 7. | Track syntax validity and binding readiness separately. Record planned undefined steps, block ambiguous bindings, and require executable binding readiness before application execution. |
| ORCH-008 | Independent runs can lose questions, assumptions, and scope decisions. | Persist source versions, unresolved questions, decisions, artifact locations, and current stage status. Resuming must restore this context without inventing answers. Keep secrets out of shared records. |
| ORCH-009 | Revisions to an upstream source can invalidate downstream work. | Identify affected outputs when inputs change, mark them stale, and request only necessary re-execution. Preserve stable record IDs and earlier evidence instead of overwriting history. |
| ORCH-010 | Failures have different owners and repair scopes. | Distinguish input/validation/export blockers from automation/application/data/environment failures. Route the next action by evidence; preserve undetermined classifications and never alter business or environment state without authorization. |
| ORCH-011 | Unbounded reruns can hide a persistent failure. | Preserve original and subsequent results, obey the skill/user repair limit, and stop on absent progress. A filtered rerun pass must not become a full-suite pass; retries and skipped/unrun cases stay visible. |
| ORCH-012 | Runner reports may be overwritten between executions. | Associate actual artifacts, command/selection, timestamps, code baseline, and results with each run. Verify current report provenance and distinguish delivery, validation, and business acceptance. |

These are requirements to evaluate in Roadmap 3, not implemented capabilities. Do not add a generic orchestration layer to the Playwright runtime to satisfy this document.

## Manual demonstration protocol — not yet executed

1. Obtain the user's business sources and selected application scope. Confirm available spreadsheet authoring/reading capability, authorized application evidence/access, and data readiness before their respective stages. The user's earlier instruction deferred these inputs.
2. Invoke requirement-analysis alone. Verify evidence, stable IDs, open questions, both saved reports, and their agreement. Obtain or reuse valid approval of the business baseline before scenario design.
3. Invoke each remaining skill separately in the order above, supplying exact artifact paths and the current source baseline. Record each handoff and actual checks. Do not invoke stages with blocked required inputs.
4. Confirm coverage including uncovered/blocked requirements, Gherkin parsing, binding readiness after implementation, reviewed corrections, and actual scenario execution/report evidence. Preserve initial failures and reruns.
5. Exercise missing-input and failed-validation handling using an agreed disposable scope; confirm no unsupported success claim or automatic next-stage execution. Do not modify live business inputs merely to create failure examples.
6. Record observed coordination problems and reconcile them with ORCH-001–012. Update this document with actual outcomes and evidence; do not describe a planned check as passed.

## Completion state

Completed: contract/dependency review and documentation of coordination requirements.

Pending: independent business executions, expected artifact generation/validation, manual end-to-end demonstration, and final user acceptance of Roadmap 2. Framework preservation and prior discovery evidence do not replace these checks. Phase 10 and Roadmap 2 are therefore not fully complete.
