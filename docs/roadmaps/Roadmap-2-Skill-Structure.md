# Roadmap 2 — Reusable skill structure

Primary specification: [Roadmap 2 reference](../reference/Roadmap2_reference.md).
Validation evidence: [Roadmap 2 progress](../progress/AI-Driven-Reusable-Skills-progress.md).

## Layout and implementation boundaries

```text
.agents/skills/
  requirement-analysis/SKILL.md
  test-scenario/SKILL.md
  framework-impact-analysis/SKILL.md
  bdd-generation/SKILL.md
  code-implementation/SKILL.md
  code-review/SKILL.md
  run-and-fix/SKILL.md
```

All seven instruction workflows through Phase 9 are implemented. Phase 2 originally created the scaffolds; subsequent phases replaced them with operational instructions. The user authorized completion through Phase 9 without intermediate confirmation. Per the earlier skill-only instruction, business execution and artifact generation await supplied inputs. Phase 10 and agent orchestration are outside this implementation.

| Skill | Workflow implementation phase | Intended outputs after implementation |
|---|---|---|
| requirement-analysis | 3 | requirement_analysis.md, requirement_analysis.xlsx |
| test-scenario | 4 | test_scenarios.md, test_scenarios.xlsx |
| framework-impact-analysis | 5 | framework_impact_analysis.md |
| bdd-generation | 6 | New or updated .feature files, bdd_generation.md |
| code-implementation | 7 | Automation code, code_implementation.md |
| code-review | 8 | Reviewed automation code, code_review.md |
| run-and-fix | 9 | execution_report.md, framework reports, automation fixes if required |

## Standard SKILL.md contract

Every skill has YAML frontmatter with a unique `name` matching its directory and a concise `description` stating its purpose and current readiness. Names use lowercase letters, digits, and hyphens and stay under 64 characters.

Every body uses these sections:

1. **Status:** Implemented capability and any phase boundary.
2. **Objective:** The single task the skill supports.
3. **Required inputs:** Source artifacts, framework context where applicable, and an agreed output directory.
4. **Execution instructions:** Independent workflow, including input checks and a stopping condition.
5. **Expected outputs:** Exact artifacts and a completion report. During scaffolding, only a readiness report is produced.
6. **Validation rules:** Input and output checks appropriate to the implemented workflow, including traceability where applicable.
7. **Error handling:** Missing information, blockers, validation failures, and clarification behavior.
8. **Completion criteria:** Evidence required to report success and the user approval checkpoint.

Each file now defines its phase's workflow, input/output checks, missing-input behavior, and completion rules. Structure/discovery validation is distinct from business execution and output validation. All seven definitions load successfully; actual lifecycle runs and generated artifact checks remain pending supplied business inputs. Retain this distinction in future completion reports.

Keep skills application-independent. Read requirements and framework conventions from the supplied inputs; never invent missing business rules or embed credentials or environment-specific values. Preserve the framework architecture. Agree on an organized output directory before generating lifecycle artifacts. Report completion status, actual validation results, and blockers. Do not automatically invoke another skill or implement agent orchestration.

The requirement-analysis and test-scenario skills link their own `references/output-contract.md` files because they produce paired Markdown/Excel records. The other five define report fields directly in their entry points. No scripts, package changes, or UI metadata are required for these instruction-only workflows.

## Discovery validation and use

Codex CLI 0.173.0 was queried through its local app-server `skills/list` endpoint with this workspace as `cwd` and `forceReload: true`. It discovered all seven paths as enabled skills with scope `repo` and returned an empty errors list, despite the absence of Git metadata. No agent turn, model execution, skill workflow, or configuration change was needed for that query.

This confirms discovery in the installed CLI. The running IDE skill picker was not inspected. In Codex CLI or the IDE extension, use `/skills` or type `$` to select a skill; if new files do not appear, restart the client as described in the [official skills documentation](https://learn.chatgpt.com/docs/build-skills). The validation query follows the documented [app-server skills listing protocol](https://learn.chatgpt.com/docs/app-server#skills).

## Independent invocation

Supply the listed inputs when explicitly invoking a skill. These examples describe later business execution; they were not run during skill implementation.

```text
Use $requirement-analysis to analyze <business sources>; save reports to <run directory>.
Use $test-scenario with <approved analysis and criteria>; save reports to <run directory>.
Use $framework-impact-analysis with <scenarios> and <framework root>; save the report to <run directory>.
Use $bdd-generation with <scenarios>, <impact analysis>, and <existing features> in <framework root>.
Use $code-implementation with <features>, <impact analysis>, and <verified application evidence> in <framework root>.
Use $code-review on <target changes> using <standards and business baseline>; fix supported issues within that scope.
Use $run-and-fix on <reviewed scenario selection> using <authorized environment and data>; save the execution report to <run directory>.
```

Each skill accepts direct equivalent inputs without requiring an upstream skill invocation. If critical input is missing, it asks for it or reports the affected blocker. It never invokes another skill automatically. No lifecycle artifacts or application test executions were generated by the implementation task.
