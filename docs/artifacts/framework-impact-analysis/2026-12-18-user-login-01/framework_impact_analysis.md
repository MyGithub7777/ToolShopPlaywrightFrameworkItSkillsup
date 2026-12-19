# User Login framework impact analysis

Status: Draft - awaiting review. Scope: all SCN-001 through SCN-012 from the validated scenario register. Approved business baseline: US_003 / REQ_002 analysis revision 02, user response `Approved procceed`. Scenario/data versions are fixed by the scenario artifact manifest. No business oracle gap blocks design.

## Inspected framework and semantic reuse

`features/login.feature` contains one existing @smoke scenario with generic login steps. `src/pages/LoginPage.ts` uses username/login-button/inventory-container selectors belonging to a different application. Its `navigate`, `enterUsernameInInput`, `enterPasswordInInput`, `clickOnLogin` and authenticated-marker getter are not semantically compatible with the Toolshop email form and My Account/name outcomes. Preserve this page object, existing steps and feature as unrelated regression coverage. No reserved data/helper directory provides an implemented data layer.

Reuse the typed scenario-scoped fixture pattern and `Given`, `When`, `Then` exports in `src/config/fixtures.ts`. Add one Toolshop-specific page object because the applications differ. Keep actions/locators there, assertions in dedicated steps, construction in the fixture. All added step expressions use a Toolshop-specific vocabulary to avoid overlap with current generic expressions.

Discovery already covers `features/**/*.feature`, `src/steps/**/*.ts` and the fixture module. Existing strict TS configuration includes authored source. Scripts: typecheck, bddgen, test, test:smoke and report. Preserve dependency versions/scripts, headed Chromium, timeouts and reporting. No runtime orchestration or dependency changes needed.

## File-change matrix

| Impact | Scenarios | Requirements | Path and symbols | Operation / reason | Dependencies and validation |
|---|---|---|---|---|---|
| IMP-001 | SCN-001..012 | REQ-001..012 | proposed `features/toolshop-login.feature` | Create isolated traceable customer feature; existing smoke preserved | Scenario register; Gherkin parse; unique bindings; 12 targeted discoveries |
| IMP-002 | SCN-001..012 | REQ-001..012 | proposed `src/pages/ToolshopLoginPage.ts` | Create email/password actions, navigation, scoped validation and identity locators | Authorized DOM evidence; check unique selectors and typed getters |
| IMP-003 | SCN-001..012 | REQ-001..012 | proposed `src/steps/toolshopLoginSteps.ts` | Create Toolshop-specific steps and retrying assertions | IMP-002/004; semantic errors; source-defined success and destination assertions |
| IMP-004 | SCN-001..012 | REQ-001..012 | `src/config/fixtures.ts`: MyFixtures and test.extend | Add Toolshop page fixture while preserving loginPage and BDD exports | Scenario scope, fresh contexts; typecheck and generated custom fixture imports |
| IMP-005 | SCN-003..010 | Relevant REQ-001/004..010 | ignored `.env`: TOOLSHOP_LOGIN_EMAIL, TOOLSHOP_LOGIN_PASSWORD, TOOLSHOP_INVALID_PASSWORD, TOOLSHOP_CUSTOMER_NAME | Add dedicated supplied data without changing existing LOGIN_* or BASE_URL | Private readiness checks; no secret values in authored files/features/reports |
| IMP-006 | all | all | existing playwright.config.ts, package.json, LoginPage/loginSteps/login.feature | Reuse unchanged | Preserve discovery, reports, dependencies and original scenario |

Every scenario maps to IMP-001..004. SCN-001/002/011/012 need only URL/navigation data; other cases use the supplied classes in DATA-002..006. AC-006 is one scenario covering both required-field rules. SCN-003 combines redirect and name to avoid duplicate intent.

## Evidence, data and ordered implementation

Authorized live DOM inspection on the supplied login URL confirmed unique data-test attributes email, password, login-submit, nav-sign-in, register-link and forgot-password-link. Links expose `/auth/login`, `/auth/register`, `/auth/forgot-password`. Clicking an empty submission exposed email-error and password-error containing required-field validation. Password is type=password. Authenticated DOM and authentication-error evidence are being verified before implementing those selectors; do not invent them.

Use existing ignored `.env` for dedicated customer variables. Validate presence privately. Validate BASE_URL as absolute HTTP(S) and require the supplied Toolshop origin before navigation; no silent fallback to another site. Do not modify existing variables or create accounts. Each scenario receives a fresh browser context; no persistence/storage sharing or logout dependency. Navigation checks stop at destination pages. Invalid-email/unregistered-email examples come from approved source. Account and name must match; a mismatch is a data/application blocker, not permission to change assertions.

Order: validate scenarios -> author and parse feature -> verify remaining DOM -> implement page/fixture/steps -> typecheck -> generate -> targeted and full discovery -> scoped code review -> targeted headed execution. Planned commands: `npm.cmd run typecheck`, `npm.cmd run bddgen`, `npx.cmd playwright test --list`, and targeted `npx.cmd playwright test --grep @REQ_002 --project chromium --workers 1`. Existing smoke is unrelated to the new application and will be discovered/preserved, not asserted as passing from this scope. Shared fixture addition warrants inspecting its generated import and ensuring both fixtures remain isolated; existing application behavior/configured accounts are not rewritten to run it here.

## Validation and limitations

Read actual feature, page object, steps, fixture, package/configuration, ignore policy and strict TS settings. All existing-path and symbol claims above were checked. No framework code was changed by this skill. Missing authenticated/error selector evidence is an implementation prerequisite to collect through authorized application access, not an unsupported selector assumption. Native spreadsheet rendering remains unavailable; paired scenario content verification passed. No browser-test outcome is claimed by this plan.
