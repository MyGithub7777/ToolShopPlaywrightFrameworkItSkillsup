# User Login test scenarios

Draft - awaiting review

Approved US_003 / REQ_002 revision 02. Approval: user message "Approved procceed" after delivery of revision 02. All 12 atomic requirements and 11 ACs included; registration/recovery destinations only. Credentials use ignored .env variables; existing account configuration preserved. Execution data verification pending.

## Scenarios

### SCN-001

- **Scenario ID:** SCN-001
- **Title:** Open login from Sign in
- **Category:** positive
- **Requirement IDs:** REQ-002
- **Criterion IDs:** Not supplied
- **Source references:** SRC-002 P04
- **Actor:** Registered customer
- **Preconditions:** Application home page; unauthenticated customer
- **Action:** Click Sign in
- **Expected result:** Login page reached with Email Address, Password and Login controls.
- **Data IDs:** DATA-001
- **Status:** Designed
- **Related gap IDs:** None identified

### SCN-002

- **Scenario ID:** SCN-002
- **Title:** Login controls present
- **Category:** rule
- **Requirement IDs:** REQ-003
- **Criterion IDs:** Not supplied
- **Source references:** SRC-002 P05
- **Actor:** Registered customer
- **Preconditions:** Customer on login page
- **Action:** Inspect login controls
- **Expected result:** Email Address, Password and Login controls are visible.
- **Data IDs:** DATA-001
- **Status:** Designed
- **Related gap IDs:** None identified

### SCN-003

- **Scenario ID:** SCN-003
- **Title:** Successful customer login and identity
- **Category:** positive
- **Requirement IDs:** REQ-001; REQ-010
- **Criterion IDs:** AC-001; AC-009
- **Source references:** SRC-002 P11; P19
- **Actor:** Registered customer
- **Preconditions:** Registered customer on login page
- **Action:** Enter valid email and password and click Login
- **Expected result:** My Account destination reached and Jane Doe displayed in navigation.
- **Data IDs:** DATA-001; DATA-002
- **Status:** Designed
- **Related gap IDs:** GAP-001

### SCN-004

- **Scenario ID:** SCN-004
- **Title:** Incorrect password
- **Category:** negative
- **Requirement IDs:** REQ-007
- **Criterion IDs:** AC-002
- **Source references:** SRC-002 P12
- **Actor:** Registered customer
- **Preconditions:** Registered customer on login page
- **Action:** Enter registered email and supplied incorrect password; click Login
- **Expected result:** Authentication error displayed.
- **Data IDs:** DATA-001; DATA-002; DATA-003
- **Status:** Designed
- **Related gap IDs:** None identified

### SCN-005

- **Scenario ID:** SCN-005
- **Title:** Unregistered email
- **Category:** negative
- **Requirement IDs:** REQ-008
- **Criterion IDs:** AC-003
- **Source references:** SRC-002 P13
- **Actor:** Registered customer
- **Preconditions:** Supplied email is unregistered; customer on login page
- **Action:** Enter supplied unregistered email and password; click Login
- **Expected result:** Login unsuccessful and authentication error displayed.
- **Data IDs:** DATA-001; DATA-002; DATA-004
- **Status:** Designed
- **Related gap IDs:** GAP-001

### SCN-006

- **Scenario ID:** SCN-006
- **Title:** Empty email
- **Category:** negative; boundary
- **Requirement IDs:** REQ-004
- **Criterion IDs:** AC-004
- **Source references:** SRC-002 P14
- **Actor:** Registered customer
- **Preconditions:** Customer on login page
- **Action:** Leave email empty; enter password; click Login
- **Expected result:** Email required validation displayed.
- **Data IDs:** DATA-001; DATA-002; DATA-005
- **Status:** Designed
- **Related gap IDs:** None identified

### SCN-007

- **Scenario ID:** SCN-007
- **Title:** Empty password
- **Category:** negative; boundary
- **Requirement IDs:** REQ-005
- **Criterion IDs:** AC-005
- **Source references:** SRC-002 P15
- **Actor:** Registered customer
- **Preconditions:** Customer on login page
- **Action:** Enter registered email; leave password empty; click Login
- **Expected result:** Password required validation displayed.
- **Data IDs:** DATA-001; DATA-002; DATA-005
- **Status:** Designed
- **Related gap IDs:** None identified

### SCN-008

- **Scenario ID:** SCN-008
- **Title:** Both required fields empty
- **Category:** negative; edge; boundary
- **Requirement IDs:** REQ-004; REQ-005
- **Criterion IDs:** AC-006
- **Source references:** SRC-002 P16
- **Actor:** Registered customer
- **Preconditions:** Customer on login page
- **Action:** Leave both fields empty and click Login
- **Expected result:** Email and password required validations both displayed.
- **Data IDs:** DATA-001; DATA-005
- **Status:** Designed
- **Related gap IDs:** None identified

### SCN-009

- **Scenario ID:** SCN-009
- **Title:** Invalid email format
- **Category:** negative; rule
- **Requirement IDs:** REQ-009
- **Criterion IDs:** AC-007
- **Source references:** SRC-002 P17; P22
- **Actor:** Registered customer
- **Preconditions:** Customer on login page
- **Action:** Enter invalid-email and password; click Login
- **Expected result:** Email format validation displayed.
- **Data IDs:** DATA-001; DATA-002; DATA-006
- **Status:** Designed
- **Related gap IDs:** None identified

### SCN-010

- **Scenario ID:** SCN-010
- **Title:** Password masked by default
- **Category:** rule
- **Requirement IDs:** REQ-006
- **Criterion IDs:** AC-008
- **Source references:** SRC-002 P07; P18
- **Actor:** Registered customer
- **Preconditions:** Customer on login page; no visibility toggle used
- **Action:** Inspect default password field; enter password
- **Expected result:** Password field uses masking before and after entry.
- **Data IDs:** DATA-001; DATA-002
- **Status:** Designed
- **Related gap IDs:** None identified

### SCN-011

- **Scenario ID:** SCN-011
- **Title:** Registration navigation
- **Category:** positive
- **Requirement IDs:** REQ-011
- **Criterion IDs:** AC-010
- **Source references:** SRC-002 P20; P24
- **Actor:** Registered customer
- **Preconditions:** Customer on login page
- **Action:** Click registration link
- **Expected result:** Registration destination page reached; no registration submitted.
- **Data IDs:** DATA-001
- **Status:** Designed
- **Related gap IDs:** None identified

### SCN-012

- **Scenario ID:** SCN-012
- **Title:** Forgot password navigation
- **Category:** positive
- **Requirement IDs:** REQ-012
- **Criterion IDs:** AC-011
- **Source references:** SRC-002 P21; P24
- **Actor:** Registered customer
- **Preconditions:** Customer on login page
- **Action:** Click forgot password link
- **Expected result:** Forgot password destination page reached; no recovery submitted.
- **Data IDs:** DATA-001
- **Status:** Designed
- **Related gap IDs:** None identified

## Coverage

### REQ-001

- **Requirement ID:** REQ-001
- **Criterion ID:** AC-001
- **Behavior/rule:** Validate supplied email/password credentials and redirect a successfully authenticated registered customer to My Account.
- **Scenario IDs:** SCN-003
- **Coverage status:** Covered
- **Rationale:** Source-defined behavior designed; execution not yet performed. Empty values are the only specified boundary. No unspecified limits or extra email grammar cases inferred.
- **Related gap IDs:** GAP-001

### REQ-002

- **Requirement ID:** REQ-002
- **Criterion ID:** Not supplied
- **Behavior/rule:** Clicking Sign in opens the login page.
- **Scenario IDs:** SCN-001
- **Coverage status:** Covered
- **Rationale:** Source-defined behavior designed; execution not yet performed. Empty values are the only specified boundary. No unspecified limits or extra email grammar cases inferred.
- **Related gap IDs:** None identified

### REQ-003

- **Requirement ID:** REQ-003
- **Criterion ID:** Not supplied
- **Behavior/rule:** Provide Email Address, Password and Login controls on the login page.
- **Scenario IDs:** SCN-002
- **Coverage status:** Covered
- **Rationale:** Source-defined behavior designed; execution not yet performed. Empty values are the only specified boundary. No unspecified limits or extra email grammar cases inferred.
- **Related gap IDs:** None identified

### REQ-004

- **Requirement ID:** REQ-004
- **Criterion ID:** AC-004
- **Behavior/rule:** Require Email Address and display required validation when it is empty.
- **Scenario IDs:** SCN-006
- **Coverage status:** Covered
- **Rationale:** Source-defined behavior designed; execution not yet performed. Empty values are the only specified boundary. No unspecified limits or extra email grammar cases inferred.
- **Related gap IDs:** None identified

### REQ-004

- **Requirement ID:** REQ-004
- **Criterion ID:** AC-006
- **Behavior/rule:** Require Email Address and display required validation when it is empty.
- **Scenario IDs:** SCN-008
- **Coverage status:** Covered
- **Rationale:** Source-defined behavior designed; execution not yet performed. Empty values are the only specified boundary. No unspecified limits or extra email grammar cases inferred.
- **Related gap IDs:** None identified

### REQ-005

- **Requirement ID:** REQ-005
- **Criterion ID:** AC-005
- **Behavior/rule:** Require Password and display required validation when it is empty.
- **Scenario IDs:** SCN-007
- **Coverage status:** Covered
- **Rationale:** Source-defined behavior designed; execution not yet performed. Empty values are the only specified boundary. No unspecified limits or extra email grammar cases inferred.
- **Related gap IDs:** None identified

### REQ-005

- **Requirement ID:** REQ-005
- **Criterion ID:** AC-006
- **Behavior/rule:** Require Password and display required validation when it is empty.
- **Scenario IDs:** SCN-008
- **Coverage status:** Covered
- **Rationale:** Source-defined behavior designed; execution not yet performed. Empty values are the only specified boundary. No unspecified limits or extra email grammar cases inferred.
- **Related gap IDs:** None identified

### REQ-006

- **Requirement ID:** REQ-006
- **Criterion ID:** AC-008
- **Behavior/rule:** Mask password characters by default, including when a password is entered.
- **Scenario IDs:** SCN-010
- **Coverage status:** Covered
- **Rationale:** Source-defined behavior designed; execution not yet performed. Empty values are the only specified boundary. No unspecified limits or extra email grammar cases inferred.
- **Related gap IDs:** None identified

### REQ-007

- **Requirement ID:** REQ-007
- **Criterion ID:** AC-002
- **Behavior/rule:** Validate an incorrect password and display an authentication error.
- **Scenario IDs:** SCN-004
- **Coverage status:** Covered
- **Rationale:** Source-defined behavior designed; execution not yet performed. Empty values are the only specified boundary. No unspecified limits or extra email grammar cases inferred.
- **Related gap IDs:** None identified

### REQ-008

- **Requirement ID:** REQ-008
- **Criterion ID:** AC-003
- **Behavior/rule:** Reject login with an unregistered email and display an error.
- **Scenario IDs:** SCN-005
- **Coverage status:** Covered
- **Rationale:** Source-defined behavior designed; execution not yet performed. Empty values are the only specified boundary. No unspecified limits or extra email grammar cases inferred.
- **Related gap IDs:** GAP-001

### REQ-009

- **Requirement ID:** REQ-009
- **Criterion ID:** AC-007
- **Behavior/rule:** Display email format validation for an invalid email format.
- **Scenario IDs:** SCN-009
- **Coverage status:** Covered
- **Rationale:** Source-defined behavior designed; execution not yet performed. Empty values are the only specified boundary. No unspecified limits or extra email grammar cases inferred.
- **Related gap IDs:** None identified

### REQ-010

- **Requirement ID:** REQ-010
- **Criterion ID:** AC-009
- **Behavior/rule:** Display the authenticated user name in the navigation menu following successful login.
- **Scenario IDs:** SCN-003
- **Coverage status:** Covered
- **Rationale:** Source-defined behavior designed; execution not yet performed. Empty values are the only specified boundary. No unspecified limits or extra email grammar cases inferred.
- **Related gap IDs:** GAP-001

### REQ-011

- **Requirement ID:** REQ-011
- **Criterion ID:** AC-010
- **Behavior/rule:** Registration link navigates from login to the registration page.
- **Scenario IDs:** SCN-011
- **Coverage status:** Covered
- **Rationale:** Source-defined behavior designed; execution not yet performed. Empty values are the only specified boundary. No unspecified limits or extra email grammar cases inferred.
- **Related gap IDs:** None identified

### REQ-012

- **Requirement ID:** REQ-012
- **Criterion ID:** AC-011
- **Behavior/rule:** Forgot password link navigates from login to the forgot password page.
- **Scenario IDs:** SCN-012
- **Coverage status:** Covered
- **Rationale:** Source-defined behavior designed; execution not yet performed. Empty values are the only specified boundary. No unspecified limits or extra email grammar cases inferred.
- **Related gap IDs:** None identified

## Test Data

### DATA-001

- **Data ID:** DATA-001
- **Scenario IDs:** SCN-001; SCN-002; SCN-003; SCN-004; SCN-005; SCN-006; SCN-007; SCN-008; SCN-009; SCN-010; SCN-011; SCN-012
- **Field/entity:** Application URLs
- **Valid or invalid class:** valid
- **Source-supported constraints/boundaries:** Supplied HTTPS application and login URL
- **Illustrative values:** https://practicesoftwaretesting.com/ and /auth/login
- **Provenance:** SRC-002 P01/P22
- **Setup/reset needs:** No state setup; fresh browser context each scenario
- **Availability:** Confirmed
- **Related gap IDs:** None identified

### DATA-002

- **Data ID:** DATA-002
- **Scenario IDs:** SCN-003; SCN-004; SCN-005; SCN-006; SCN-007; SCN-009; SCN-010
- **Field/entity:** Customer account/password/name
- **Valid or invalid class:** valid
- **Source-supported constraints/boundaries:** Registered customer; supplied expected name Jane Doe
- **Illustrative values:** TOOLSHOP_LOGIN_EMAIL; TOOLSHOP_LOGIN_PASSWORD; TOOLSHOP_CUSTOMER_NAME
- **Provenance:** SRC-002 P22
- **Setup/reset needs:** Use ignored .env without replacing existing variables; verify through authorized login
- **Availability:** Required - unavailable
- **Related gap IDs:** GAP-001

### DATA-003

- **Data ID:** DATA-003
- **Scenario IDs:** SCN-004
- **Field/entity:** Incorrect password
- **Valid or invalid class:** invalid
- **Source-supported constraints/boundaries:** Supplied incorrect password for registered email
- **Illustrative values:** TOOLSHOP_INVALID_PASSWORD
- **Provenance:** SRC-002 P22
- **Setup/reset needs:** Use ignored .env; no password/account changes
- **Availability:** Required - unavailable
- **Related gap IDs:** None identified

### DATA-004

- **Data ID:** DATA-004
- **Scenario IDs:** SCN-005
- **Field/entity:** Unregistered email
- **Valid or invalid class:** invalid
- **Source-supported constraints/boundaries:** Supplied email must remain unregistered
- **Illustrative values:** unregistered@example.com
- **Provenance:** SRC-002 P22
- **Setup/reset needs:** No creation/reset; observe failed login
- **Availability:** Required - unavailable
- **Related gap IDs:** GAP-001

### DATA-005

- **Data ID:** DATA-005
- **Scenario IDs:** SCN-006; SCN-007; SCN-008
- **Field/entity:** Empty required fields
- **Valid or invalid class:** invalid boundary
- **Source-supported constraints/boundaries:** Empty string for email, password or both
- **Illustrative values:** Empty string
- **Provenance:** SRC-002 P14-P16
- **Setup/reset needs:** Fresh browser context
- **Availability:** Confirmed
- **Related gap IDs:** None identified

### DATA-006

- **Data ID:** DATA-006
- **Scenario IDs:** SCN-009
- **Field/entity:** Malformed email
- **Valid or invalid class:** invalid
- **Source-supported constraints/boundaries:** Supplied malformed email example
- **Illustrative values:** invalid-email
- **Provenance:** SRC-002 P17/P22
- **Setup/reset needs:** Fresh browser context
- **Availability:** Confirmed
- **Related gap IDs:** None identified

## Gaps

### GAP-001

- **Gap ID:** GAP-001
- **Type:** dependency
- **Requirement IDs:** REQ-001; REQ-008; REQ-010
- **Scenario IDs:** SCN-003; SCN-005
- **Evidence:** SRC-002 P22 supplies test data; current local LOGIN_USERNAME is a different account. No customer account/name or negative-data state verified yet.
- **Impact:** Execution prerequisite, not a missing business oracle. Design includes full approved scope.
- **Question:** No business question; privately provision supplied variables and verify account identity/negative data before execution.
- **Status:** Open
- **Resolution/evidence:** Pending authorized execution readiness check.

### GAP-002

- **Gap ID:** GAP-002
- **Type:** missing rule
- **Requirement IDs:** REQ-004; REQ-005; REQ-009
- **Scenario IDs:** SCN-006; SCN-007; SCN-008; SCN-009
- **Evidence:** Approved analysis FND-005: exact error strings, exhaustive email grammar and nonempty length limits unspecified.
- **Impact:** Coverage intentionally bounded to supplied semantic outcomes and examples. No unsupported boundary suite added.
- **Question:** No question required for approved scope.
- **Status:** Resolved
- **Resolution/evidence:** Approved revision permits semantic validation and empty-field boundaries; broader cases excluded.

## Validation and limits

12 distinct scenarios; positive, negative, empty-value boundary, both-empty edge and rule coverage considered. Success redirect and identity combined because their setup/action are identical; required-field cases remain distinct. No duplicates retired. Every atomic requirement and supplied AC represented in coverage. DATA availability denotes pre-execution state, not invented confirmed accounts. All scenarios designed with observable oracles; no business coverage blocked. Workbook reopening/cell comparisons recorded in validation.json. Visual/native Excel checks unavailable. No tests executed by this skill.
