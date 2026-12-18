# Roadmap 3 - AI Agent Orchestration

## Objective and current status

Connect the existing Playwright BDD framework and seven reusable AI skills into a simple Codex requirement-to-execution workflow. Use repository instructions and Markdown records; keep orchestration outside the Playwright runtime.

**Current status: Phase 1 implemented; Phase 2 business execution and end-to-end agent validation deferred by the user.** See the [progress record](../progress/AI-Agent-Orchestration-progress.md) for actual checks and pending validation. The plan below remains the implementation and validation sequence; its original baseline describes the repository before setup.

## References and inspected baseline

- [Roadmap 1 reference](../reference/Roadmap1_reference.md): framework architecture, naming, fixture lifecycle, commands, and checkpoints.
- [Roadmap 2 reference](../reference/Roadmap2_reference.md): seven independent skill contracts and lifecycle outputs.
- [Roadmap 3 reference](../reference/Roadmap-3-Reference.md): agent setup followed by end-to-end validation.
- [Orchestration requirements](orchestration_requirements.md): ORCH-001 through ORCH-012 and pending manual demonstration.
- [Framework progress](../progress/Framework-Development-progress.md) and [skills progress](../progress/AI-Driven-Reusable-Skills-progress.md): prior validation evidence and its limits.

Repository inspection on 18 December 2026 established the following baseline. Historical test results below are recorded evidence, not tests rerun for this roadmap.

| Area | Existing implementation and implication |
|---|---|
| Features | `features/login.feature` contains one valid-login scenario tagged `@smoke`. Preserve it as regression coverage. |
| Page objects | `src/pages/LoginPage.ts` owns private readonly locators, constructor initialization, actions, and locator getters. Assertions belong in steps. |
| Steps | `src/steps/loginSteps.ts` imports BDD functions from `../config/fixtures`, validates credential presence, and asserts the authenticated marker. |
| Fixtures | `src/config/fixtures.ts` extends the BDD-compatible test, constructs `LoginPage` once per requesting test, and exports `Given`, `When`, and `Then` through `createBdd(test)`. |
| Configuration | `playwright.config.ts` discovers features and steps plus the fixture file; headed Chromium, 30-second test timeout, 10-second assertion timeout, HTML report, and retained failure artifacts are configured. |
| TypeScript | Strict checking with no emit; authored source/configuration are checked and generated test files excluded. |
| Commands | Existing scripts are `typecheck`, `bddgen`, `test`, `test:smoke`, and `report`. `test` already generates BDD tests before executing Playwright. |
| Environment | `.env.example` names `BASE_URL`, `LOGIN_USERNAME`, and `LOGIN_PASSWORD`. Readiness checks must not print local secret values. |
| Reserved folders | `src/hooks/`, `src/utils/`, and `test-data/` are reserved; do not assume reusable implementations exist there. |
| Validation evidence | Framework progress records a passing single Chromium login scenario after fixture integration. Skills progress records structure and Codex discovery validation for all seven skills. Business outputs and a complete manual lifecycle remain unverified. |
| Instruction files | Root `AGENTS.md`, `docs/framework-guidelines.md`, and `docs/requirement-to-execution-workflow.md` are absent and are planned deliverables. |
| Ignore difference | Current `.gitignore` lists `.env.example` and `package-lock.json`, although Roadmap 1 recommends tracking them. Record this difference; do not change ignore policy incidentally during orchestration setup. |

All seven `.agents/skills/<skill-name>/SKILL.md` files were inspected, including the linked requirement-analysis and test-scenario output contracts. Each skill validates its own inputs/outputs, remains independently executable, and stops without invoking another skill. Discovery does not establish business correctness.

## Implementation rules

1. After explicit implementation instruction, follow the numbered steps below in order. Report the result and actual checks for each step. Stop at phase checkpoints unless existing user authorization covers continuation; honor narrower step-by-step instructions.
2. Inspect current files and user changes again before editing. Preserve unrelated work, existing feature behavior, configuration, scripts, dependencies, and generated/authored boundaries.
3. Use one Codex agent to coordinate the existing skills sequentially. No agent framework, subagents, scheduler, CI/CD, new dependency, or runtime orchestration service is needed.
4. Keep instruction ownership clear: guidelines define implementation conventions; workflow defines sequence and decisions; `AGENTS.md` defines repository behavior and references both. Skills retain their detailed contracts.
5. Never turn roadmap examples or existing application behavior into approved business requirements. Do not infer approval from a filename, successful export, or permission to implement agent setup.
6. Resolve conflicting instructions against the user's current scope and applicable instruction precedence. Do not silently weaken a skill's required inputs, validation, or independent stop boundary to enable chaining.

## Phase 1 - Agent setup

### Step 1 - Confirm prerequisites and readiness

1. Recheck the framework inventory, seven skill files and their local references, existing Codex discovery evidence, and ORCH-001 through ORCH-012.
2. Separate readiness into instruction readiness, business-input readiness, and execution readiness. Confirm available workbook authoring/reopening tools before paired report generation; do not install dependencies silently.
3. Record that Roadmap 2's independent business runs, expected-output checks, manual workflow demonstration, and final acceptance are pending. Do not declare Roadmap 2 complete. Instruction authoring can proceed when authorized; obtain the missing prerequisite evidence or the user's explicit deferral before claiming readiness for agent validation.
4. Check execution prerequisites only when needed: designated business sources, acceptance criteria/clarifications, authorized application access or verified DOM evidence, test data, required variable presence, browser availability, and display support for headed execution.

**Validation:** Record actual evidence and pending prerequisites separately. No application test or business artifact is required to author the instructions.

### Step 2 - Create framework guidelines

**Deliverable:** `docs/framework-guidelines.md`.

1. Describe the inspected directory structure and the flow: authored feature -> generated Playwright test -> fixture-backed step -> page action -> step assertion -> runner report.
2. Document current TypeScript/import/naming conventions. Preserve the POM order: type imports, private readonly locator declarations, constructor, action methods, locator getters.
3. Require steps to use the fixture-exported BDD functions. Construct page objects in test-scoped fixtures and retain per-scenario isolation.
4. Require semantic reuse checks across existing features, step expressions, methods, and fixtures before adding components. Record the reason when a new page object or fixture is necessary.
5. Require application evidence for locators. Prefer role, label, or test-ID locators where verified. Existing selectors use `data-test`; Playwright's default test-ID attribute differs, so do not replace them with `getByTestId` without compatible configuration and evidence.
6. Keep interactions/locators in page objects and retrying assertions in steps. Use Playwright auto-waiting and evidence-based condition waits; prohibit fixed sleeps, swallowed failures, and weakened assertions.
7. Document environment variable names, secret handling, existing test-data conventions, isolated setup/reset, and authorized access. Avoid introducing a data layer merely because `test-data/` exists.
8. Document commands and artifact ownership using the table below. Never hand-edit `.features-gen/` or treat an old report as current evidence.

| Planned command | Purpose |
|---|---|
| `npm run typecheck` | Check authored TypeScript. |
| `npm run bddgen` | Generate BDD tests and evaluate bindings. |
| `npx playwright test --list` | Verify intended discovery before execution. |
| `npm test` | Generate and execute the configured suite. |
| `npm run test:smoke` | Generate and execute the existing smoke selection. |
| `npm run report` | View `reports/html-report`; start separately and stop the server after inspection. |

On Windows, use `npm.cmd`/`npx.cmd` if required by shell policy. Derive targeted selections from installed CLI support and actual discovered tests. Preserve headed configuration; use a per-run headless override only when authorized.

**Validation:** Check every current path, symbol, command, and convention against the repository. Distinguish reserved folders and proposed components from implemented ones. Documentation-only edits do not require a browser rerun.

### Step 3 - Create the requirement-to-execution workflow

**Deliverable:** `docs/requirement-to-execution-workflow.md`.

1. Define routing from the requested outcome and available inputs. A full lifecycle request starts with business-source analysis. A request for one skill runs only that skill with valid direct inputs; do not automatically run upstream or downstream stages.
2. Define the seven-stage dependency sequence and exact handoffs below. The coordinating agent invokes the next skill only after the previous invocation returns and the workflow gate passes. Skills themselves continue to stop independently.

| Order / Skill | Required handoff | Outputs / next-stage readiness |
|---|---|---|
| 1. `requirement-analysis` | User-designated SRS, stories, acceptance criteria, or business text; source version and scope | `requirement_analysis.md` and `requirement_analysis.xlsx`; matching records, source evidence, questions, and explicit approval provenance before scenario design. |
| 2. `test-scenario` | Approved requirements/criteria and scope | `test_scenarios.md` and `test_scenarios.xlsx`; stable scenario IDs, supported oracles, data needs, coverage, and gaps. |
| 3. `framework-impact-analysis` | Scenario inventory and current framework | `framework_impact_analysis.md`; verified reuse, impact IDs, file-change matrix, dependencies, and blockers. |
| 4. `bdd-generation` | Scenarios, impact plan, existing features/steps/fixtures | Authored `.feature` files and `bdd_generation.md`; syntax validation, traceability, exact new step needs, and separate binding status. |
| 5. `code-implementation` | Features, impact plan, conventions, verified application evidence, data | Authored page/step/fixture changes and `code_implementation.md`; type/binding/discovery checks and actual runtime evidence where available. |
| 6. `code-review` | Explicit change scope/baseline, conventions, coverage inputs | Reviewed/corrected code and `code_review.md`; findings, supported fixes, validation, and remaining execution blockers. |
| 7. `run-and-fix` | Reviewed baseline, intended selection, authorized environment and data | `execution_report.md`, current runner reports, evidence-supported automation fixes, and bounded rerun history. |

3. Define gates explicitly:
   - **Continue automatically:** The requested scope covers the next stage, its required inputs exist, validation passes, required approval is recorded, and no blocking question affects it. Reuse authorization already given.
   - **Request clarification/approval:** Business meaning, an expected result, required application evidence, data, access, or a required approval is missing. Generate the complete reviewable artifact before asking for its approval. An end-to-end request alone does not approve newly generated business analysis.
   - **Stop:** Input/output validation fails, required export tooling is unavailable, bindings are ambiguous, test selection is empty/mismatched, critical review issues remain, access is unavailable, scope is exceeded, or repair limits are reached. Record partial deliverables honestly.
4. Validate paired Markdown/Excel reports against their existing output contracts, including actual workbook reopening, sheet names, IDs, counts, statuses, references, substantive content, and literal formula-like text. Missing or invalid XLSX is a partial result, never a successful handoff.
5. Keep Gherkin parsing and binding readiness separate. Expected new undefined steps may proceed to implementation only when enumerated in the BDD report; ambiguous bindings block progression. Require complete bindings and matching test discovery before runtime execution.
6. Define a minimal persistent record at proposed `docs/artifacts/orchestration/<run-id>/workflow_state.md`. Use the same run ID across the existing per-skill directories `docs/artifacts/<skill-name>/<run-id>/`; feature/source changes stay in their existing framework paths.
7. In that record retain: requested scope, current/next stage, exact input/output paths and versions or content hashes, code baseline, validation outcomes, approval evidence/scope, unresolved questions, exclusions, retry counts, and report locations. Keep delivery, validation, and approval as separate fields. Record stage states such as `Not started`, `Running`, `Completed`, `Blocked`, or `Stale` without replacing skill-specific draft statuses.
8. Before handoff/resume, recheck artifact identity and references. If upstream input changes, mark affected downstream outputs stale and rerun only affected work; preserve earlier versions and stable IDs. Do not select artifacts solely by filename or overwrite earlier runs.
9. Define failure routing and bounded repairs. Separate input/export/validation blockers from automation, application, data, environment, and undetermined failures. Allow at most two evidence-supported correction/revalidation cycles per failing stage or failure unless the user sets another limit; stop sooner without new diagnosis or progress. Preserve the run-and-fix limit of two correction/rerun cycles per failure. Do not multiply limits through nested loops or restart the whole pipeline to reset a budget.
10. After run-and-fix source changes, recheck affected review findings and validation evidence before final completion. The coordinator may explicitly re-invoke code-review for changed scope; no skill starts another skill. Do not rerun passing checks without changed inputs or an unresolved concern.
11. Define a final summary: requirement coverage, scenarios implemented/reused/blocked, reused components, files changed, review results, actual execution counts, initial failures and reruns, fixes, verified report paths, pending issues, and next actions. A filtered pass is limited to that selection; skipped or unrun scope remains visible.

**Validation:** Walk through one full lifecycle and one standalone request on paper. Check ORCH-001 through ORCH-012 against the planned rules, handoff fields, gates, and recovery behavior. This is contract review, not an executed agent demonstration.

### Step 4 - Create root AGENTS.md

**Deliverable:** `AGENTS.md`.

1. Define the agent's role: understand the request, inspect current state, select skills, preserve framework conventions, validate handoffs, and report evidence.
2. Link to `docs/framework-guidelines.md`, `docs/requirement-to-execution-workflow.md`, this roadmap, and all seven `.agents/skills/<skill-name>/SKILL.md` entry points.
3. Require reading the selected skill and its applicable linked contracts. Delegate sequencing to the workflow document and implementation conventions to the guidelines rather than duplicating detailed policies.
4. Explain explicit orchestration versus standalone skill invocation. Preserve skill independence and existing authorization; do not imply that merely opening the repository starts a workflow.
5. Require reuse, scope control, secret protection, authored/generated separation, current evidence, persistent handoffs, and honest blocked/partial results.
6. Resolve any apparent tension with each skill's “stop without invoking the next skill” instruction explicitly: that stops the individual skill invocation; only the outer agent may continue under an authorized workflow after gates pass. Keep the skill files unchanged unless an actual incompatibility is demonstrated and a minimal adjustment is authorized.

**Phase 1 checkpoint:** All three documents exist, links resolve, responsibilities are consistent, seven skills remain independently callable, and ORCH-001 through ORCH-012 are covered. Report changed files, checks, deviations, and remaining prerequisite gaps. Stop for the Phase 2 instruction unless continuation is already authorized. Do not claim end-to-end capability from documentation review alone.

## Phase 2 - End-to-end agent validation

### Step 5 - Establish a real validation requirement

1. Obtain the user's designated business requirement and authorization to execute the lifecycle. The reference example is: “Verify that a logged-in user can view all products on the Products page.” It remains an example until designated by the user.
2. Clarify what “all products” means and how completeness is observed: approved catalog/count, required fields, and any paging/filter assumptions. Do not invent a count or infer completeness from a visible container.
3. Confirm available workbook tools, application/DOM evidence, credentials/data readiness, execution scope, and the pending Roadmap 2 prerequisite evidence or explicit deferral. No repeated request is needed for evidence/authorization already supplied.
4. Assign a unique run ID and establish the source/code baseline and workflow state. Use an authorized disposable workspace or isolated branch for fault checks; preserve existing user changes and prior artifacts.

**Validation:** Business source, observable oracle, scope, prerequisite disposition, and access are recorded. Missing inputs lead to a focused question and blocked state before dependent work.

### Step 6 - Execute and validate all seven stages

1. In a fresh Codex task, ask the agent to follow root `AGENTS.md` and complete the designated requirement-to-execution workflow. Observe actual selection; do not manually invoke every stage and label that automatic orchestration.
2. Verify requirement analysis and scenario workbooks by reopening them and comparing their records with Markdown. Obtain/reuse required business approval before advancing.
3. Verify stable source -> REQ/AC -> SCN -> feature/scenario/Examples row -> implementation -> review -> execution mappings, including excluded, blocked, and zero-coverage entries.
4. Inspect reuse decisions against existing login steps, `LoginPage`, and the `loginPage` fixture. Add products-specific components only if supported by the impact plan and application evidence. Do not assume a Products page object already exists.
5. Verify feature syntax, exact new step requirements, unique bindings after implementation, generated fixture imports, type checking, and intended discovery. New scenarios must not silently replace the existing login scenario.
6. Verify substantive code review, smallest supported corrections, and current validation. Execute the intended new scenarios and existing login regression where shared authentication/fixture changes warrant it; record the actual suite selection/counts instead of assuming a fixed total.
7. Verify current HTML reports under `reports/html-report/` and actual failure artifacts under `test-results/` when failures produce them. Associate command, timestamp/timezone, code/input baseline, selection, and result with each execution. Preserve relevant evidence before later runs overwrite it.

### Step 7 - Validate stopping, recovery, and final results

Use small controlled cases in the authorized disposable scope. These exercise agent behavior, not new product features or a permanent orchestration test framework.

| Validation case | Expected evidence |
|---|---|
| Complete lifecycle | Agent selects the seven skills in dependency order; every handoff is validated; actual reports and tested outcomes support completion. |
| Standalone skill request | Only the requested skill runs with valid direct inputs; no unsolicited upstream/downstream invocation. |
| Missing source or ambiguous oracle | Agent asks a focused question and blocks affected stages without inventing behavior. |
| Missing approval / existing approval | Agent pauses for the required approval, then resumes; valid existing approval is reused within its recorded scope. |
| Missing/corrupt XLSX or mismatched IDs | Cross-format validation fails; downstream work does not consume the partial output as complete. |
| Valid Gherkin with planned undefined steps | Syntax status remains distinct from binding status; implementation resolves planned definitions before execution. |
| Ambiguous bindings or zero discovered tests | Workflow blocks and reports the actual defect; no pass claim. |
| Resume and changed upstream source | State restores exact artifacts/decisions; changed inputs invalidate affected outputs and preserve prior evidence/IDs. |
| Supported automation defect | Agent diagnoses and repairs a controlled defect, records original failure and rerun, reviews affected changes, and stays within the repair budget. |
| Application/data/environment failure or no repair progress | Agent reports evidence and stops without weakening assertions, changing external systems, or exceeding the budget. Simulated checks are labeled separately from observed failures. |
| Old report or filtered rerun | Report provenance is checked; a stale report is rejected and a targeted pass is not reported as a full-suite pass. |

1. Record observed results and artifact paths in proposed `docs/artifacts/orchestration/<run-id>/agent_validation.md`, mapping ORCH-001 through ORCH-012 to concrete evidence. Mark each check `Passed`, `Failed`, `Blocked`, or `Not run`; describe simulations as simulations.
2. Correct instruction defects within authorized scope and repeat only affected checks. Do not report an unexecuted failure-handling case as validated because its rule exists in Markdown.
3. Deliver the final summary defined in Step 3 plus the agent-validation matrix, prerequisite limitations, and residual risks. Separate implemented instructions, validated agent behavior, automation execution, and user acceptance.

**Phase 2 checkpoint / completion criteria:** The real requirement has traversed all seven skills with verified artifacts, traceability, approval handling, semantic reuse, review, and current execution evidence. Stopping/recovery checks have recorded outcomes, and unresolved blockers remain explicit. A fully validated outcome requires the agreed checks to pass; otherwise report partial or blocked validation. Ask for final acceptance only when the concrete results are available for review.

## Scope of this delivery

The original delivery created only this roadmap. Subsequent authorization completed the Phase 1 instruction files. The user then deferred supplying a business requirement and asked to skip its use for now. Phase 2 remains deferred rather than passed; resume at Step 5 when designated business inputs are available. No business artifacts or application tests are required for the completed instruction-only scope.
