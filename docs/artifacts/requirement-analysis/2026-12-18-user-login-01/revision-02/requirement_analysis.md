# User Login requirement analysis — revision 02

Status: Draft - awaiting review. Business approval: not supplied.

## Scope

REQ_002 / US_003 customer login, High priority, Authentication. Includes login entry, controls, required fields, credential/format errors, masking, My Account redirect, navigation identity, and registration/recovery link destinations. Registration/recovery functionality, logout, admin login, API and performance testing excluded. Other 44 inventory requirements excluded.

The supplied story resolves FND-001 through FND-003. REQ-001 is retained and refined to successful customer login; REQ-002 through REQ-012 split the additional source-stated behavior into atomic records. Native business IDs remain REQ_002 / US_003; analysis REQ IDs are distinct. Source AC_01 through AC_11 map in order to AC-001 through AC-011. No proposed acceptance criteria or assumptions are adopted.

## Requirements

### REQ-001

- **Requirement ID:** REQ-001
- **Source requirement ID:** REQ_002 / US_003
- **Title:** Successful customer login
- **Statement:** Validate supplied email/password credentials and redirect a successfully authenticated registered customer to My Account.
- **Actor / Preconditions:** Registered customer account; application accessible; customer on Sign In page (SRC-002 P03). Entry navigation begins before this page precondition (P04).
- **Expected outcome:** My Account page after valid login.
- **Business rules and validations:** Source-stated rule: Validate supplied email/password credentials and redirect a successfully authenticated registered customer to My Account. Evidence: SRC-002 P02; SRC-002 P03; SRC-002 P08; SRC-002 P09; SRC-002 P11. Priority High (P01). Exact error text, exhaustive email grammar, length limits and timing thresholds are not specified.
- **Acceptance criterion IDs:** AC-001
- **Source references and evidence:** SRC-002 P02: User story: As a registered customer, I want to log in to the application using my email address and password so that I can access my account and perform authenticated activities.<br>SRC-002 P03: Preconditions: application accessible; registered customer account; user on Sign In page.<br>SRC-002 P08: Functional requirement: system validates provided credentials.<br>SRC-002 P09: Functional requirement: successful login redirects to My Account.<br>SRC-002 P11: AC_01: Login with valid credentials -> User is redirected to the My Account page.
- **Status:** Analyzed
- **Finding IDs:** None identified

### REQ-002

- **Requirement ID:** REQ-002
- **Source requirement ID:** REQ_002 / US_003
- **Title:** Sign in navigation
- **Statement:** Clicking Sign in opens the login page.
- **Actor / Preconditions:** Registered customer account; application accessible; customer on Sign In page (SRC-002 P03). Entry navigation begins before this page precondition (P04).
- **Expected outcome:** Login page reached.
- **Business rules and validations:** Source-stated rule: Clicking Sign in opens the login page. Evidence: SRC-002 P04. Priority High (P01). Exact error text, exhaustive email grammar, length limits and timing thresholds are not specified.
- **Acceptance criterion IDs:** Not supplied
- **Source references and evidence:** SRC-002 P04: Functional requirement: access login page by clicking Sign in.
- **Status:** Analyzed
- **Finding IDs:** FND-004

### REQ-003

- **Requirement ID:** REQ-003
- **Source requirement ID:** REQ_002 / US_003
- **Title:** Login controls
- **Statement:** Provide Email Address, Password and Login controls on the login page.
- **Actor / Preconditions:** Registered customer account; application accessible; customer on Sign In page (SRC-002 P03). Entry navigation begins before this page precondition (P04).
- **Expected outcome:** All three stated controls are present.
- **Business rules and validations:** Source-stated rule: Provide Email Address, Password and Login controls on the login page. Evidence: SRC-002 P05. Priority High (P01). Exact error text, exhaustive email grammar, length limits and timing thresholds are not specified.
- **Acceptance criterion IDs:** Not supplied
- **Source references and evidence:** SRC-002 P05: Functional requirement: login page contains Email Address, Password and Login controls.
- **Status:** Analyzed
- **Finding IDs:** FND-004

### REQ-004

- **Requirement ID:** REQ-004
- **Source requirement ID:** REQ_002 / US_003
- **Title:** Mandatory email
- **Statement:** Require Email Address and display required validation when it is empty.
- **Actor / Preconditions:** Registered customer account; application accessible; customer on Sign In page (SRC-002 P03). Entry navigation begins before this page precondition (P04).
- **Expected outcome:** Email required validation displayed.
- **Business rules and validations:** Source-stated rule: Require Email Address and display required validation when it is empty. Evidence: SRC-002 P06; SRC-002 P14; SRC-002 P16. Priority High (P01). Exact error text, exhaustive email grammar, length limits and timing thresholds are not specified.
- **Acceptance criterion IDs:** AC-004; AC-006
- **Source references and evidence:** SRC-002 P06: Functional requirement: Email Address and Password are mandatory fields.<br>SRC-002 P14: AC_04: Login with an empty email -> Email required validation is displayed.<br>SRC-002 P16: AC_06: Login with both fields empty -> Validation messages are displayed for both fields.
- **Status:** Analyzed
- **Finding IDs:** None identified

### REQ-005

- **Requirement ID:** REQ-005
- **Source requirement ID:** REQ_002 / US_003
- **Title:** Mandatory password
- **Statement:** Require Password and display required validation when it is empty.
- **Actor / Preconditions:** Registered customer account; application accessible; customer on Sign In page (SRC-002 P03). Entry navigation begins before this page precondition (P04).
- **Expected outcome:** Password required validation displayed.
- **Business rules and validations:** Source-stated rule: Require Password and display required validation when it is empty. Evidence: SRC-002 P06; SRC-002 P15; SRC-002 P16. Priority High (P01). Exact error text, exhaustive email grammar, length limits and timing thresholds are not specified.
- **Acceptance criterion IDs:** AC-005
- **Source references and evidence:** SRC-002 P06: Functional requirement: Email Address and Password are mandatory fields.<br>SRC-002 P15: AC_05: Login with an empty password -> Password required validation is displayed.<br>SRC-002 P16: AC_06: Login with both fields empty -> Validation messages are displayed for both fields.
- **Status:** Analyzed
- **Finding IDs:** None identified

### REQ-006

- **Requirement ID:** REQ-006
- **Source requirement ID:** REQ_002 / US_003
- **Title:** Password masking
- **Statement:** Mask password characters by default, including when a password is entered.
- **Actor / Preconditions:** Registered customer account; application accessible; customer on Sign In page (SRC-002 P03). Entry navigation begins before this page precondition (P04).
- **Expected outcome:** Entered password characters are masked.
- **Business rules and validations:** Source-stated rule: Mask password characters by default, including when a password is entered. Evidence: SRC-002 P07; SRC-002 P18. Priority High (P01). Exact error text, exhaustive email grammar, length limits and timing thresholds are not specified.
- **Acceptance criterion IDs:** AC-008
- **Source references and evidence:** SRC-002 P07: Functional requirement: password masked by default.<br>SRC-002 P18: AC_08: Enter a password -> Password characters are masked.
- **Status:** Analyzed
- **Finding IDs:** None identified

### REQ-007

- **Requirement ID:** REQ-007
- **Source requirement ID:** REQ_002 / US_003
- **Title:** Incorrect password
- **Statement:** Validate an incorrect password and display an authentication error.
- **Actor / Preconditions:** Registered customer account; application accessible; customer on Sign In page (SRC-002 P03). Entry navigation begins before this page precondition (P04).
- **Expected outcome:** Authentication error displayed.
- **Business rules and validations:** Source-stated rule: Validate an incorrect password and display an authentication error. Evidence: SRC-002 P08; SRC-002 P12. Priority High (P01). Exact error text, exhaustive email grammar, length limits and timing thresholds are not specified.
- **Acceptance criterion IDs:** AC-002
- **Source references and evidence:** SRC-002 P08: Functional requirement: system validates provided credentials.<br>SRC-002 P12: AC_02: Login with an incorrect password -> An appropriate authentication error is displayed.
- **Status:** Analyzed
- **Finding IDs:** FND-005

### REQ-008

- **Requirement ID:** REQ-008
- **Source requirement ID:** REQ_002 / US_003
- **Title:** Unregistered email
- **Statement:** Reject login with an unregistered email and display an error.
- **Actor / Preconditions:** Registered customer account; application accessible; customer on Sign In page (SRC-002 P03). Entry navigation begins before this page precondition (P04).
- **Expected outcome:** Login unsuccessful and error displayed.
- **Business rules and validations:** Source-stated rule: Reject login with an unregistered email and display an error. Evidence: SRC-002 P08; SRC-002 P13. Priority High (P01). Exact error text, exhaustive email grammar, length limits and timing thresholds are not specified.
- **Acceptance criterion IDs:** AC-003
- **Source references and evidence:** SRC-002 P08: Functional requirement: system validates provided credentials.<br>SRC-002 P13: AC_03: Login with an unregistered email -> Login is unsuccessful and an error is displayed.
- **Status:** Analyzed
- **Finding IDs:** FND-005

### REQ-009

- **Requirement ID:** REQ-009
- **Source requirement ID:** REQ_002 / US_003
- **Title:** Email format validation
- **Statement:** Display email format validation for an invalid email format.
- **Actor / Preconditions:** Registered customer account; application accessible; customer on Sign In page (SRC-002 P03). Entry navigation begins before this page precondition (P04).
- **Expected outcome:** Email format validation displayed.
- **Business rules and validations:** Source-stated rule: Display email format validation for an invalid email format. Evidence: SRC-002 P17; SRC-002 P22. Priority High (P01). Exact error text, exhaustive email grammar, length limits and timing thresholds are not specified.
- **Acceptance criterion IDs:** AC-007
- **Source references and evidence:** SRC-002 P17: AC_07: Login with an invalid email format -> Email format validation is displayed.<br>SRC-002 P22: Test data: Login URL https://practicesoftwaretesting.com/auth/login; Valid Email [REDACTED credential]; Valid Password [REDACTED credential]; Invalid Email invalid-email; Unregistered Email unregistered@example.com; Invalid Password [REDACTED password input]; Customer Name Jane Doe. Supplied authentication data must use the ignored local environment/data mechanism; no local configuration change or account verification has been performed.
- **Status:** Analyzed
- **Finding IDs:** FND-005

### REQ-010

- **Requirement ID:** REQ-010
- **Source requirement ID:** REQ_002 / US_003
- **Title:** Authenticated customer name
- **Statement:** Display the authenticated user name in the navigation menu following successful login.
- **Actor / Preconditions:** Registered customer account; application accessible; customer on Sign In page (SRC-002 P03). Entry navigation begins before this page precondition (P04).
- **Expected outcome:** Authenticated customer name visible in navigation menu; supplied customer name Jane Doe.
- **Business rules and validations:** Source-stated rule: Display the authenticated user name in the navigation menu following successful login. Evidence: SRC-002 P19; SRC-002 P22. Priority High (P01). Exact error text, exhaustive email grammar, length limits and timing thresholds are not specified.
- **Acceptance criterion IDs:** AC-009
- **Source references and evidence:** SRC-002 P19: AC_09: Successful login -> The authenticated user's name is displayed in the navigation menu.<br>SRC-002 P22: Test data: Login URL https://practicesoftwaretesting.com/auth/login; Valid Email [REDACTED credential]; Valid Password [REDACTED credential]; Invalid Email invalid-email; Unregistered Email unregistered@example.com; Invalid Password [REDACTED password input]; Customer Name Jane Doe. Supplied authentication data must use the ignored local environment/data mechanism; no local configuration change or account verification has been performed.
- **Status:** Analyzed
- **Finding IDs:** None identified

### REQ-011

- **Requirement ID:** REQ-011
- **Source requirement ID:** REQ_002 / US_003
- **Title:** Registration navigation
- **Statement:** Registration link navigates from login to the registration page.
- **Actor / Preconditions:** Registered customer account; application accessible; customer on Sign In page (SRC-002 P03). Entry navigation begins before this page precondition (P04).
- **Expected outcome:** Registration page reached.
- **Business rules and validations:** Source-stated rule: Registration link navigates from login to the registration page. Evidence: SRC-002 P10; SRC-002 P20; SRC-002 P24. Priority High (P01). Exact error text, exhaustive email grammar, length limits and timing thresholds are not specified.
- **Acceptance criterion IDs:** AC-010
- **Source references and evidence:** SRC-002 P10: Functional requirement: login page provides navigation to registration and forgot password pages.<br>SRC-002 P20: AC_10: Click the registration link -> User is redirected to the registration page.<br>SRC-002 P24: Out of scope: user registration functionality; forgot password functionality; user logout; admin login; API and performance testing.
- **Status:** Analyzed
- **Finding IDs:** None identified

### REQ-012

- **Requirement ID:** REQ-012
- **Source requirement ID:** REQ_002 / US_003
- **Title:** Forgot password navigation
- **Statement:** Forgot password link navigates from login to the forgot password page.
- **Actor / Preconditions:** Registered customer account; application accessible; customer on Sign In page (SRC-002 P03). Entry navigation begins before this page precondition (P04).
- **Expected outcome:** Forgot password page reached.
- **Business rules and validations:** Source-stated rule: Forgot password link navigates from login to the forgot password page. Evidence: SRC-002 P10; SRC-002 P21; SRC-002 P24. Priority High (P01). Exact error text, exhaustive email grammar, length limits and timing thresholds are not specified.
- **Acceptance criterion IDs:** AC-011
- **Source references and evidence:** SRC-002 P10: Functional requirement: login page provides navigation to registration and forgot password pages.<br>SRC-002 P21: AC_11: Click the forgot password link -> User is redirected to the forgot password page.<br>SRC-002 P24: Out of scope: user registration functionality; forgot password functionality; user logout; admin login; API and performance testing.
- **Status:** Analyzed
- **Finding IDs:** None identified

## Acceptance Criteria

### AC-001

- **Criterion ID:** AC-001
- **Requirement ID:** REQ-001
- **Criterion:** AC_01: Login with valid credentials -> User is redirected to the My Account page.
- **Origin:** Supplied
- **Assessment:** Clear
- **Source references and evidence:** SRC-002 P11: AC_01: Login with valid credentials -> User is redirected to the My Account page.
- **Finding IDs:** None identified

### AC-002

- **Criterion ID:** AC-002
- **Requirement ID:** REQ-007
- **Criterion:** AC_02: Login with an incorrect password -> An appropriate authentication error is displayed.
- **Origin:** Supplied
- **Assessment:** Clear
- **Source references and evidence:** SRC-002 P12: AC_02: Login with an incorrect password -> An appropriate authentication error is displayed.
- **Finding IDs:** FND-005

### AC-003

- **Criterion ID:** AC-003
- **Requirement ID:** REQ-008
- **Criterion:** AC_03: Login with an unregistered email -> Login is unsuccessful and an error is displayed.
- **Origin:** Supplied
- **Assessment:** Clear
- **Source references and evidence:** SRC-002 P13: AC_03: Login with an unregistered email -> Login is unsuccessful and an error is displayed.
- **Finding IDs:** FND-005

### AC-004

- **Criterion ID:** AC-004
- **Requirement ID:** REQ-004
- **Criterion:** AC_04: Login with an empty email -> Email required validation is displayed.
- **Origin:** Supplied
- **Assessment:** Clear
- **Source references and evidence:** SRC-002 P14: AC_04: Login with an empty email -> Email required validation is displayed.
- **Finding IDs:** None identified

### AC-005

- **Criterion ID:** AC-005
- **Requirement ID:** REQ-005
- **Criterion:** AC_05: Login with an empty password -> Password required validation is displayed.
- **Origin:** Supplied
- **Assessment:** Clear
- **Source references and evidence:** SRC-002 P15: AC_05: Login with an empty password -> Password required validation is displayed.
- **Finding IDs:** None identified

### AC-006

- **Criterion ID:** AC-006
- **Requirement ID:** REQ-004
- **Criterion:** AC_06: Login with both fields empty -> Validation messages are displayed for both fields.
- **Origin:** Supplied
- **Assessment:** Clear
- **Source references and evidence:** SRC-002 P16: AC_06: Login with both fields empty -> Validation messages are displayed for both fields.
- **Finding IDs:** FND-006

### AC-007

- **Criterion ID:** AC-007
- **Requirement ID:** REQ-009
- **Criterion:** AC_07: Login with an invalid email format -> Email format validation is displayed.
- **Origin:** Supplied
- **Assessment:** Clear
- **Source references and evidence:** SRC-002 P17: AC_07: Login with an invalid email format -> Email format validation is displayed.
- **Finding IDs:** FND-005

### AC-008

- **Criterion ID:** AC-008
- **Requirement ID:** REQ-006
- **Criterion:** AC_08: Enter a password -> Password characters are masked.
- **Origin:** Supplied
- **Assessment:** Clear
- **Source references and evidence:** SRC-002 P18: AC_08: Enter a password -> Password characters are masked.
- **Finding IDs:** None identified

### AC-009

- **Criterion ID:** AC-009
- **Requirement ID:** REQ-010
- **Criterion:** AC_09: Successful login -> The authenticated user's name is displayed in the navigation menu.
- **Origin:** Supplied
- **Assessment:** Clear
- **Source references and evidence:** SRC-002 P19: AC_09: Successful login -> The authenticated user's name is displayed in the navigation menu.
- **Finding IDs:** None identified

### AC-010

- **Criterion ID:** AC-010
- **Requirement ID:** REQ-011
- **Criterion:** AC_10: Click the registration link -> User is redirected to the registration page.
- **Origin:** Supplied
- **Assessment:** Clear
- **Source references and evidence:** SRC-002 P20: AC_10: Click the registration link -> User is redirected to the registration page.
- **Finding IDs:** None identified

### AC-011

- **Criterion ID:** AC-011
- **Requirement ID:** REQ-012
- **Criterion:** AC_11: Click the forgot password link -> User is redirected to the forgot password page.
- **Origin:** Supplied
- **Assessment:** Clear
- **Source references and evidence:** SRC-002 P21: AC_11: Click the forgot password link -> User is redirected to the forgot password page.
- **Finding IDs:** None identified

## Findings

### FND-001

- **Finding ID:** FND-001
- **Type:** Ambiguous
- **Requirement IDs:** REQ-001
- **Description:** The source distinguishes User Login from Admin Login, while the earlier application setup supplied an admin account. The intended login role is unresolved.
- **Impact / Rationale:** Analyst assessment: using an admin account could validate the separate admin requirement rather than the requested regular-user behavior.
- **Source references and evidence:** SRC-001 line 4 lists REQ_002 User Login; line 40 lists REQ_037 Admin Login as a separate feature. Earlier conversation supplies admin credentials as execution context, not business approval.
- **Clarification question:** Should this run cover regular-user login (REQ_002), admin login (REQ_037), or both? For regular-user scope, provide the required account locally through an agreed environment mechanism.
- **Status:** Resolved
- **Resolution / Evidence:** SRC-002 P02-P03 and P24: registered customer only; admin login excluded.

### FND-002

- **Finding ID:** FND-002
- **Type:** Missing
- **Requirement IDs:** REQ-001
- **Description:** No successful-login acceptance criteria or observable success outcome are supplied.
- **Impact / Rationale:** Analyst assessment: a feature label cannot establish valid input conditions, expected destination, or an authenticated identity/marker to assert.
- **Source references and evidence:** SRC-001 line 4 contains only REQ_002, User Login, and login.feature; no acceptance-criteria section appears in the 49-line inventory.
- **Clarification question:** For the selected role, what inputs/preconditions define valid login, and what destination or visible authenticated identity/marker must confirm success?
- **Status:** Resolved
- **Resolution / Evidence:** SRC-002 P11 and P19: My Account redirect and navigation name confirm success; P22 names Jane Doe.

### FND-003

- **Finding ID:** FND-003
- **Type:** Incomplete
- **Requirement IDs:** REQ-001
- **Description:** The login inventory entry does not state whether invalid credentials, blank fields, email validation, or other failure behavior belongs to this scope, or what outcomes those cases require.
- **Impact / Rationale:** Analyst assessment: negative and boundary scenarios cannot be derived with reliable oracles without the approved rules. These examples are questions, not added requirements.
- **Source references and evidence:** SRC-001 line 4 supplies no field rules, limits, error conditions, or messages. The remaining inventory entries provide feature names rather than login rules.
- **Clarification question:** Is this first run valid-login only, or should it also cover login validation/failures? For included failure cases, specify the triggering input/condition and expected behavior or message.
- **Status:** Resolved
- **Resolution / Evidence:** SRC-002 P12-P18: incorrect password, unregistered email, empty fields, invalid email format and password masking are explicitly covered.

### FND-004

- **Finding ID:** FND-004
- **Type:** Missing
- **Requirement IDs:** REQ-002; REQ-003
- **Description:** Sign in access and login control presence are functional requirements without separately numbered acceptance criteria.
- **Impact / Rationale:** They remain in coverage and require scenarios from functional requirements after approval; absence of an AC number does not exclude them.
- **Source references and evidence:** SRC-002 P04: Functional requirement: access login page by clicking Sign in.<br>SRC-002 P05: Functional requirement: login page contains Email Address, Password and Login controls.
- **Clarification question:** No question required
- **Status:** Resolved
- **Resolution / Evidence:** Recorded as analysis information; no new business rule adopted. Baseline remains awaiting user review.

### FND-005

- **Finding ID:** FND-005
- **Type:** Incomplete
- **Requirement IDs:** REQ-007; REQ-008; REQ-009
- **Description:** Exact error wording and exhaustive email syntax are not supplied. The provided criteria define semantic error categories and one malformed email example.
- **Impact / Rationale:** Tests may check the supplied semantic error outcomes without inventing exact messages or additional email boundary rules. No decision blocks the stated examples.
- **Source references and evidence:** SRC-002 P12: AC_02: Login with an incorrect password -> An appropriate authentication error is displayed.<br>SRC-002 P13: AC_03: Login with an unregistered email -> Login is unsuccessful and an error is displayed.<br>SRC-002 P17: AC_07: Login with an invalid email format -> Email format validation is displayed.
- **Clarification question:** No question required
- **Status:** Resolved
- **Resolution / Evidence:** Recorded as analysis information; no new business rule adopted. Baseline remains awaiting user review.

### FND-006

- **Finding ID:** FND-006
- **Type:** Dependency
- **Requirement IDs:** REQ-004; REQ-005
- **Description:** AC-006 has primary parent REQ-004 and also verifies mandatory password REQ-005.
- **Impact / Rationale:** Both validations must be covered together without duplicating the supplied acceptance criterion.
- **Source references and evidence:** SRC-002 P16: AC_06: Login with both fields empty -> Validation messages are displayed for both fields.
- **Clarification question:** No question required
- **Status:** Resolved
- **Resolution / Evidence:** Recorded as analysis information; no new business rule adopted. Baseline remains awaiting user review.

### FND-007

- **Finding ID:** FND-007
- **Type:** Risk
- **Requirement IDs:** REQ-001; REQ-008; REQ-010
- **Description:** Analyst assessment: supplied account, name and unregistered-email state have not been verified against the application. Documentation is mentioned without a link.
- **Impact / Rationale:** Execution readiness must verify account/name and negative-data state before running. No account creation, external changes or documentation claim validation is authorized by analysis.
- **Source references and evidence:** SRC-002 P22: Test data: Login URL https://practicesoftwaretesting.com/auth/login; Valid Email [REDACTED credential]; Valid Password [REDACTED credential]; Invalid Email invalid-email; Unregistered Email unregistered@example.com; Invalid Password [REDACTED password input]; Customer Name Jane Doe. Supplied authentication data must use the ignored local environment/data mechanism; no local configuration change or account verification has been performed.<br>SRC-002 P23: Source claim: valid customer credentials are available in official application documentation. The supplied text says GitHub but gives no documentation URL. This claim has not been independently verified and is not a second evidence source.
- **Clarification question:** No question required
- **Status:** Resolved
- **Resolution / Evidence:** Recorded as analysis information; no new business rule adopted. Baseline remains awaiting user review.

## Sources

### SRC-001

- **Source ID:** SRC-001
- **Title:** Proposed automation requirement inventory
- **Location:** docs/reference/requirement_list.md
- **Version:** Not supplied
- **Coverage:** Read all 49 nonempty lines: stack/context at line 1, repeated column headers at lines 2/19, 45 feature entries at lines 3-18/20-48, total at line 49. Analyze REQ_002 at line 4; inspect REQ_037 at line 40 for role ambiguity. Other 44 requirements excluded from implementation by User Login scope. No inaccessible sections.

### SRC-002

- **Source ID:** SRC-002
- **Title:** US_003 User Login story supplied in chat
- **Location:** docs/artifacts/requirement-analysis/2026-12-18-user-login-01/revision-02/story_evidence.md
- **Version:** Not supplied; credential-redacted evidence captured in this revision
- **Coverage:** All supplied sections: metadata P01; story P02; preconditions P03; functional requirements P04-P10; all eleven criteria P11-P21; data P22; documentation claim P23; exclusions P24; Definition of Done P25. Credential values excluded by repository policy. Application links identify context and destinations, not additional business documents.

## Rules, data and completion

Email and password mandatory; default masking; credential validation; email format validation; My Account and navigation name as success oracles. Rules are cited per requirement. Exact message strings, exhaustive email grammar, length boundaries and timing thresholds remain unspecified and are not added to scope. Registration and recovery link navigation are in scope despite the destination functionality being excluded. Sign in entry occurs before the on-login-page precondition. AC-006 verifies both REQ-004 and REQ-005.

Source data includes a malformed email, an unregistered email and customer name Jane Doe. Credential/password inputs are redacted from all shared artifacts. No .env change has been made. Account authenticity, expected name and unregistered-email state must be verified privately before execution. No GitHub documentation URL was supplied; its public-credentials claim remains unverified. No application or external documentation was consulted as a business source.

Definition of Done from SRC-002 P25 is a completion target, not an observed outcome. All eleven ACs and functional requirements need downstream coverage. No scenarios, automation changes, browser inspection or executions occurred; executed tests 0.

## Validation and review

12 atomic requirements, 11 supplied acceptance criteria, 7 findings (3 historical resolved questions and 4 informational findings), 2 sources. Shared records generate both formats. Verification results are in validation.json after export. Native Excel opening and visual rendering are unavailable and unverified. Review this revision and approve its scope before scenario design. No unresolved business question prevents review of the supplied cases.
