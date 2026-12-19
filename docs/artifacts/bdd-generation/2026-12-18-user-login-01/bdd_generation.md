# User Login BDD generation

Status: Draft - implementation required. Inputs: approved requirement analysis revision 02, scenario `records.json` and saved-file validation (12 scenarios), framework impact report IMP-001..006. Scope is all SCN-001..012. Authored path: `features/toolshop-login.feature`. Existing `features/login.feature` and its @smoke scenario preserved unchanged.

## Traceability and vocabulary

SCN-001..012 tags map one-to-one to the identically named scenario titles in the scenario register. REQ tags map the source-defined atomic requirements; AC tags map every supplied criterion. SCN-003 covers AC-001 and AC-009; SCN-008 covers both mandatory requirements and AC-006. No Examples rows/outlines: cases have distinct outcome intent and readable explicit scenarios. No extra smoke/regression classification added. @REQ_002 and @US_003 identify the approved business scope.

No current step is semantically reusable: the existing generic login vocabulary depends on the other application's LoginPage and authenticated inventory marker. The new expressions are distinct and use the Toolshop fixture. All parameter types below are `{string}` and fixture requirement is `toolshopLoginPage`; destination/name assertions additionally use the built-in `page` fixture. Target `src/steps/toolshopLoginSteps.ts`:

- Given `the customer is on the Toolshop home page`: navigate supplied origin.
- Given `the customer is on the Toolshop login page`: navigate login.
- When `the customer follows Toolshop Sign in`: click navigation link.
- Then `the Toolshop login controls are displayed`: assert login destination and three controls.
- When `the customer submits the Toolshop login case {string}`: resolve named source-supported data class and submit; unknown case fails explicitly.
- Then `the customer reaches Toolshop My Account with their navigation name`: assert destination and configured source-supported customer name.
- Then `a Toolshop authentication error is displayed`: assert visible nonempty authentication rejection semantically, without inventing exact text.
- Then `the customer remains on the Toolshop login page`: assert unsuccessful login destination.
- Then `the Toolshop email required validation is displayed`: assert required-email message semantics.
- Then `the Toolshop password required validation is displayed`: assert required-password message semantics.
- Then `the Toolshop email format validation is displayed`: assert malformed-email message semantics.
- Then `the Toolshop password input is masked`: assert password type before/after entry.
- When `the customer enters a Toolshop password`: use private supplied password data.
- When `the customer follows the Toolshop {string} link`: registration/recovery link actions only.
- Then `the Toolshop {string} destination is displayed`: assert named destination and identifying page marker from verified DOM.

## Actual validation

Installed @cucumber/gherkin Parser with AstBuilder and GherkinClassicTokenMatcher parsed the feature using @cucumber/messages IdGenerator: exit 0, 12 scenarios. Inspected expressions against the four existing generic steps: no textual overlap; implementation/generator will verify unique bindings. New steps deliberately undefined at delivery; no claim of executable bindings yet. No application test execution occurred in this skill. All 12 designed scenarios have authored coverage and no excluded/blocked business cases. Credentials do not appear in feature text.
