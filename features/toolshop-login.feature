@REQ_002 @US_003
Feature: Registered customer login to Toolshop

  @SCN-001 @REQ-002
  Scenario: Open login from Sign in
    Given the customer is on the Toolshop home page
    When the customer follows Toolshop Sign in
    Then the Toolshop login controls are displayed

  @SCN-002 @REQ-003
  Scenario: Login controls present
    Given the customer is on the Toolshop login page
    Then the Toolshop login controls are displayed

  @SCN-003 @REQ-001 @REQ-010 @AC-001 @AC-009
  Scenario: Successful customer login and identity
    Given the customer is on the Toolshop login page
    When the customer submits the Toolshop login case "valid"
    Then the customer reaches Toolshop My Account with their navigation name

  @SCN-004 @REQ-007 @AC-002
  Scenario: Incorrect password
    Given the customer is on the Toolshop login page
    When the customer submits the Toolshop login case "incorrect password"
    Then a Toolshop authentication error is displayed

  @SCN-005 @REQ-008 @AC-003
  Scenario: Unregistered email
    Given the customer is on the Toolshop login page
    When the customer submits the Toolshop login case "unregistered email"
    Then a Toolshop authentication error is displayed
    And the customer remains on the Toolshop login page

  @SCN-006 @REQ-004 @AC-004
  Scenario: Empty email
    Given the customer is on the Toolshop login page
    When the customer submits the Toolshop login case "empty email"
    Then the Toolshop email required validation is displayed

  @SCN-007 @REQ-005 @AC-005
  Scenario: Empty password
    Given the customer is on the Toolshop login page
    When the customer submits the Toolshop login case "empty password"
    Then the Toolshop password required validation is displayed

  @SCN-008 @REQ-004 @REQ-005 @AC-006
  Scenario: Both required fields empty
    Given the customer is on the Toolshop login page
    When the customer submits the Toolshop login case "both empty"
    Then the Toolshop email required validation is displayed
    And the Toolshop password required validation is displayed

  @SCN-009 @REQ-009 @AC-007
  Scenario: Invalid email format
    Given the customer is on the Toolshop login page
    When the customer submits the Toolshop login case "invalid email"
    Then the Toolshop email format validation is displayed

  @SCN-010 @REQ-006 @AC-008
  Scenario: Password masked by default
    Given the customer is on the Toolshop login page
    Then the Toolshop password input is masked
    When the customer enters a Toolshop password
    Then the Toolshop password input is masked

  @SCN-011 @REQ-011 @AC-010
  Scenario: Registration navigation
    Given the customer is on the Toolshop login page
    When the customer follows the Toolshop "registration" link
    Then the Toolshop "registration" destination is displayed

  @SCN-012 @REQ-012 @AC-011
  Scenario: Forgot password navigation
    Given the customer is on the Toolshop login page
    When the customer follows the Toolshop "forgot password" link
    Then the Toolshop "forgot password" destination is displayed
