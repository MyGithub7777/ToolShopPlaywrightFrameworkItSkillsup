Feature: Login Functionality

  @smoke
  Scenario: Login with valid credentials
    Given user navigates to login page
    When user enters valid username and password
    And user clicks on login button
    Then user should see the authenticated page
