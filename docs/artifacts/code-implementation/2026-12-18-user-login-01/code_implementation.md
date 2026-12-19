# User Login implementation

Delivery: implemented and statically validated; browser-run validation handed to run-and-fix after scoped review. Inputs: approved analysis revision 02, 12-scenario register and manifest, IMP-001..006 and parsed `features/toolshop-login.feature`.

## Changes and traceability

- `src/pages/ToolshopLoginPage.ts`: verified Toolshop locators/actions, typed getters and approved-origin validation. Covers all SCN-001..012 interactions. Existing LoginPage cannot be reused because its selectors and success marker target another application.
- `src/steps/toolshopLoginSteps.ts`: 15 uniquely worded fixture-exported expressions, source-supported data classes and retrying assertions. Covers the exact expressions listed in bdd_generation.md. Unsupported case/destination values fail explicitly. No selectors or browser interaction actions in steps.
- `src/config/fixtures.ts`: test-scoped toolshopLoginPage alongside unchanged loginPage; custom BDD exports retained. No global/shared authentication state.
- `features/toolshop-login.feature`: BDD-stage authored feature, 12 scenarios, all AC/REQ/SCN tags preserved. No credentials in Gherkin or shared data tables.
- ignored `.env`: dedicated TOOLSHOP_LOGIN_EMAIL, TOOLSHOP_LOGIN_PASSWORD, TOOLSHOP_INVALID_PASSWORD and TOOLSHOP_CUSTOMER_NAME. Original variables preserved. Supplied credentials/password inputs never copied into shared reports/source. No dependency, script, configuration, ignore-policy or generated-test hand edits.

## Locator/data evidence

Authorized live inspection verified unique email/password/login-submit/nav-sign-in/register-link/forgot-password-link data-test locators, password type=password, required error markers email-error/password-error, malformed email text `Email format is invalid`, destination URLs and heading names `Customer registration` and `Forgot Password`. Headed probe using supplied private data reached `/account`, rendered `nav-menu` text Jane Doe and exposed `login-error` text `Invalid email or password` for incorrect password. Sanitized `authenticated-dom.json` and `error-dom.json` preserved beside this report. These are evidence probes, not counted as runner scenarios. No account creation, recovery request, registration submission, logout or external data repair.

## Actual validation

PowerShell from repository root, 19 December 2026, Asia/Calcutta:

| Command/check | Observed outcome |
|---|---|
| Installed Gherkin parser | Exit 0; 12 parsed scenarios (BDD stage) |
| `npm.cmd run typecheck` | Exit 0 |
| `npm.cmd run bddgen` | Exit 0; all bindings resolved; no ambiguous steps |
| `npx.cmd playwright test --list` | 13 tests / 2 feature files; original smoke retained |
| unquoted `--grep @REQ_002` discovery | Failed selection: 0 tests; PowerShell argument handling; no execution permitted |
| `npx.cmd playwright test --grep '@REQ_002' --project chromium --list` | Exit 0; intended 12 tests / 1 feature file |
| Generated import inspection | `.features-gen/features/toolshop-login.feature.spec.js` imports `../../src/config/fixtures.ts`; requests toolshopLoginPage |
| `git diff --check` | Exit 0; LF/CRLF advisory only |

One correction to command quoting resolved discovery; original zero-selection result retained. No source defect repair or application rerun cycle consumed. Browser test executions at this delivery: 0. Runtime behavior is not claimed from static checks. Existing application-specific smoke preserved/discovered but not within this new customer-login execution scope. Account and name readiness confirmed by probe; unregistered-email rejection remains to validate in the actual scenario. No remaining implementation blocker.
