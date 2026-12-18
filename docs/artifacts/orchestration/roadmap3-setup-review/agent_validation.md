# Roadmap 3 setup validation record

**Date:** 18 December 2026 (Asia/Calcutta).

**Scope:** Instruction implementation and contract review only. This is not a business execution run; no workflow state or seven-stage artifact delivery is claimed. The user explicitly deferred supplying/using a business requirement. Actual end-to-end behavior remains unrun.

Instructions reviewed: [AGENTS.md](../../../../AGENTS.md), [framework guidelines](../../../framework-guidelines.md), and [workflow](../../../requirement-to-execution-workflow.md). Implementation history: [progress](../../../progress/AI-Agent-Orchestration-progress.md).

## Checks actually performed

| Check | Result | Evidence and limit |
|---|---|---|
| Local instruction links | Passed | PowerShell resolved every Markdown target in the three instruction files; command exited 0. |
| Seven-stage and ORCH mapping inventory | Passed | PowerShell verified the seven skill names and 12 unique ORCH table entries; command exited 0. Existence is not behavioral proof. |
| Framework alignment | Passed | Read current source/configuration/scripts; reviewed fixture exports, POM/step boundaries, headed Chromium, existing selectors, commands, and generated/report paths against guidelines. No framework edits. |
| Full-lifecycle contract walkthrough | Passed | Instructions require designated sources, analysis approval, validated handoffs, syntax/binding distinction, implementation/review, and real execution evidence. Paper walkthrough only. |
| Standalone contract walkthrough | Passed | Requested skill accepts equivalent direct inputs and stops independently. Outer coordination is limited to authorized full-workflow requests. Paper walkthrough only. |
| Gates and failure contract review | Passed | Missing approval/source/export blocks affected work; new planned undefined steps differ from ambiguous bindings; zero selection blocks execution; common repair budget cannot reset via loops. No injected failure or agent run. |
| Whitespace/preservation | Passed | `git diff --check` exited 0; Git status/diff showed no tracked source, feature, skill, configuration, or dependency edits. |

## ORCH evidence and behavioral limits

| Requirement | Contract evidence in workflow | Real agent behavior |
|---|---|---|
| ORCH-001 | Intent-based routing and standalone entry rules | Not run |
| ORCH-002 | Ordered dependency/handoff table and gates | Not run |
| ORCH-003 | Approval version/scope/provenance separate from generation | Not run |
| ORCH-004 | Exact input/output paths and versions/hashes in stage ledger | Not run |
| ORCH-005 | Real XLSX reopening and paired-content comparison | Not run |
| ORCH-006 | Source/REQ/AC/SCN/feature/code/review/outcome coverage | Not run |
| ORCH-007 | Separate parsing, planned undefined steps, ambiguous bindings, and executable readiness | Not run |
| ORCH-008 | Persisted questions/decisions/authorization/attempt counts | Not run |
| ORCH-009 | Resume verification, stale marking, affected reruns, stable IDs | Not run |
| ORCH-010 | Evidence-based classification and authorized repair scope | Not run |
| ORCH-011 | Two-cycle shared default budget, preserved original failures, no nested reset | Not run |
| ORCH-012 | Current baseline/selection/timestamps/report provenance and bounded outcome claims | Not run |

## Deferred execution matrix

All cases below are **Not run - user deferred business execution**. The instruction review above does not change their status.

| Case | Evidence required when resumed |
|---|---|
| Complete lifecycle | Fresh Codex task reads AGENTS.md, selects seven skills, validates actual artifacts, and records actual execution. |
| Standalone selection | Actual agent invokes only the requested skill with valid direct inputs. |
| Missing source / ambiguous oracle | Observed focused clarification and blocked dependent stages. |
| Missing / already-recorded approval | Observed required stop, resume, and reuse without repeated approval. |
| Invalid XLSX / mismatched IDs | Saved artifacts fail validation and are withheld from downstream consumption. |
| Planned undefined / ambiguous steps | Observed distinct parsing/binding statuses and appropriate routing. |
| Zero or mismatched discovery | Actual blocked selection with no pass claim. |
| Resume / changed source | Persisted state restores context and invalidates affected outputs. |
| Automation repair | Controlled defect in authorized disposable scope, preserved initial failure, bounded fix/rerun, affected review. |
| Application/data/environment issue / absent progress | Observed classified stop without unsupported repairs or exceeded budget. |
| Stale report / filtered rerun | Actual provenance rejection and selection-limited outcome reporting. |

No simulated cases are presented as actual agent evidence. Resume at Step 5 of the roadmap with designated requirements and execution authorization; confirm concrete workbook/app prerequisites, preserve existing user work, and obtain required business-baseline approval before proceeding to scenario generation.
