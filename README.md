# Toolshop Playwright BDD automation

TypeScript and Gherkin scenarios run through `playwright-bdd` and Playwright Test, with one headed Chromium worker. Page actions live in `src/pages`, assertions/bindings in `src/steps`, and scenario-scoped page objects in `src/config/fixtures.ts`.

- [Allure setup, execution, screenshots, generation and cleanup](docs/allure-reporting.md)
- [Framework conventions](docs/framework-guidelines.md)
- [Requirement-to-execution workflow](docs/requirement-to-execution-workflow.md)
- [Agent responsibilities](AGENTS.md)

Reporting commands and prerequisites are maintained in the Allure guide above. Business requirements and prior validation evidence live under `docs/`; generated tests and local runner reports are not authored source.
