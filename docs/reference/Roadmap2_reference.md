# Roadmap 2 – AI-Driven Reusable Skills

## Objective

Extend the existing automation framework by developing reusable AI skills to support the end-to-end automation development lifecycle.

## General Instructions

- Complete Roadmap 1 before starting Roadmap 2.

- Execute each phase sequentially.

- Follow the existing framework architecture and coding standards.

- Keep all skills generic, reusable and application-independent.

- Ask the user for missing inputs or clarifications.

- Validate each phase and obtain user approval before proceeding.

- Do not implement agent orchestration in this roadmap.

---

## Phase 1 – Understanding AI Skills

**Objective:** Understand AI skills and their usage.

- What are AI skills?

- What is `SKILL.md`?

- Purpose and benefits of reusable skills.

- Basic structure of a skill.

- How Codex discovers and invokes skills.

- Simple skill example using Codex.

**Outcome:** Understanding of reusable AI skills and their execution.

---

## Phase 2 – Create Skills Folder

**Objective:** Organize reusable skills within the framework.

- Create a central skills folder.

- Create a separate directory for each skill.

- Create a `SKILL.md` file for each skill.

- Define a standard skill structure.

- Validate skill discovery in Codex.

### Folder Structure

```
.agents/
└── skills/
    ├── requirement-analysis/
    │   └── SKILL.md
    ├── test-scenario/
    │   └── SKILL.md
    ├── framework-impact-analysis/
    │   └── SKILL.md
    ├── bdd-generation/
    │   └── SKILL.md
    ├── code-implementation/
    │   └── SKILL.md
    ├── code-review/
    │   └── SKILL.md
    └── run-and-fix/
        └── SKILL.md
```

### Standard Skill Structure

Each skill should define:

- Name and description.

- Objective.

- Required inputs.

- Execution instructions.

- Expected outputs.

- Validation rules.

- Error handling and completion criteria.

---

## Phase 3 – Requirement Analysis

**Skill:** `requirement-analysis`

**Objective:** Understand business requirements before starting testing.

**Input:** SRS, user stories, acceptance criteria and business documents.

### Activities

- Understand business requirements.

- Identify and validate acceptance criteria.

- Identify missing, incomplete or ambiguous requirements.

- Identify business rules and validations.

- Identify assumptions, dependencies and risks.

- Generate clarification questions.

- Assign unique requirement IDs.

**Output:**

- `requirement_analysis.md`

- `requirement_analysis.xlsx`

---

## Phase 4 – Test Scenario Generation

**Skill:** `test-scenario`

**Objective:** Generate test scenarios with sufficient requirement coverage.

**Input:** Approved requirement analysis and acceptance criteria.

### Activities

- Identify functional test scenarios.

- Identify positive and negative scenarios.

- Identify boundary conditions and edge cases.

- Identify business rule validations.

- Map scenarios to requirements.

- Identify test data requirements.

- Identify coverage gaps and duplicate scenarios.

**Output:**

- `test_scenarios.md`

- `test_scenarios.xlsx`

---

## Phase 5 – Framework Impact Analysis

**Skill:** `framework-impact-analysis`

**Objective:** Understand the impact on the existing automation framework.

**Input:** Test scenarios and existing automation framework.

### Activities

- Analyze the existing framework structure.

- Identify reusable components and methods.

- Identify impacted page objects and step definitions.

- Identify new components required.

- Identify test data and configuration changes.

- Identify files to create or modify.

- Define the implementation approach.

**Output:**

- `framework_impact_analysis.md`

---

## Phase 6 – BDD Generation

**Skill:** `bdd-generation`

**Objective:** Convert test scenarios into BDD feature files.

**Input:** Test scenarios, framework impact analysis and existing feature files.

### Activities

- Generate Gherkin scenarios.

- Follow Given–When–Then format.

- Reuse existing steps wherever possible.

- Use Scenario Outline and Examples where required.

- Apply appropriate tags.

- Identify new step definitions required.

- Validate Gherkin syntax and requirement coverage.

**Output:**

- New or updated `.feature` files.

- `bdd_generation.md` – Summary of changes.

---

## Phase 7 – Code Implementation

**Skill:** `code-implementation`

**Objective:** Implement automation code for BDD scenarios.

**Input:** Feature files, framework impact analysis and existing automation code.

### Activities

- Create or update page objects.

- Implement step definitions under `src/steps/`.

- Reuse existing methods and utilities.

- Implement reliable locators, waits and assertions.

- Manage test data.

- Follow existing framework and coding standards.

- Validate implemented code.

**Output:**

- New or updated automation code.

- `code_implementation.md` – Summary of changes.

---

## Phase 8 – Code Review

**Skill:** `code-review`

**Objective:** Ensure code quality, maintainability and reusability.

**Input:** Implemented automation code and coding standards.

### Activities

- Review coding standards and framework architecture.

- Identify duplicate code.

- Validate reusable components.

- Review locators, waits and assertions.

- Identify potential flaky tests.

- Review requirement and scenario coverage.

- Fix identified review issues.

- Validate corrected code.

**Output:**

- `code_review.md`

- Reviewed automation code.

---

## Phase 9 – Run and Fix

**Skill:** `run-and-fix`

**Objective:** Execute automation tests and resolve failures.

**Input:** Reviewed automation code, test environment and test data.

### Activities

- Execute automation scenarios.

- Analyze execution results.

- Identify root causes of failures.

- Classify application, automation, data and environment issues.

- Fix automation-related issues.

- Re-execute failed scenarios.

- Report unresolved failures and blockers.

- Generate the final execution report.

**Output:**

- `execution_report.md`

- Framework-generated execution reports.

- Updated automation code, if required.

---

## Phase 10 – Problem Identification

**Objective:** Identify challenges in connecting and executing seven independent reusable skills.

### Activities

- Validate each skill independently.

- Manually execute the complete skill workflow.

- Identify integration and coordination challenges.

### Problems Identified

- AI needs to understand which skill to use and when.

- Define the skill execution sequence.

- Identify dependencies between skills.

- Define approval checkpoints and validation rules.

- Pass the output of one skill as input to the next skill.

- Handle missing inputs, validation failures and re-execution.

- Maintain execution context and progress across skills.

**Output:**

- `orchestration_requirements.md`

**Outcome:** Identify the need for a centralized orchestration mechanism to manage and coordinate the end-to-end skill execution workflow.

**Solution:** Roadmap 3 – AI Agent Orchestration.

---

## Common Guidelines

- Each skill must be independently executable.

- Each skill must validate its inputs and outputs.

- Maintain requirement-to-scenario traceability.

- Do not invent missing requirements or application information.

- Do not hardcode credentials or environment-specific values.

- Store generated artifacts in an organized directory.

- Do not automatically invoke the next skill.

- Report completion status, validation results and blockers.

## Roadmap 2 Completion Criteria

- All seven reusable skills are created.

- Each skill is independently executed and validated.

- Expected outputs are generated successfully.

- Existing framework architecture is preserved.

- Complete skill workflow is manually demonstrated.

- Orchestration challenges are documented.

- User approval is obtained.

## Next Roadmap

Roadmap 3 – AI Agent Orchestration.
