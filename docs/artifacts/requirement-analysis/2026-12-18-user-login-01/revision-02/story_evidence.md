# US_003 supplied user story — credential-redacted evidence

Version not supplied. Captured from the user message in this session. Numbered paragraphs preserve supplied business meaning; credentials/password inputs are intentionally omitted. No application inspection or documentation verification performed.

P01. Metadata: Story ID US_003; Requirement ID REQ_002; Feature User Login; Application https://practicesoftwaretesting.com/; Priority High; Module Authentication.

P02. User story: As a registered customer, I want to log in to the application using my email address and password so that I can access my account and perform authenticated activities.

P03. Preconditions: application accessible; registered customer account; user on Sign In page.

P04. Functional requirement: access login page by clicking Sign in.

P05. Functional requirement: login page contains Email Address, Password and Login controls.

P06. Functional requirement: Email Address and Password are mandatory fields.

P07. Functional requirement: password masked by default.

P08. Functional requirement: system validates provided credentials.

P09. Functional requirement: successful login redirects to My Account.

P10. Functional requirement: login page provides navigation to registration and forgot password pages.

P11. AC_01: Login with valid credentials -> User is redirected to the My Account page.

P12. AC_02: Login with an incorrect password -> An appropriate authentication error is displayed.

P13. AC_03: Login with an unregistered email -> Login is unsuccessful and an error is displayed.

P14. AC_04: Login with an empty email -> Email required validation is displayed.

P15. AC_05: Login with an empty password -> Password required validation is displayed.

P16. AC_06: Login with both fields empty -> Validation messages are displayed for both fields.

P17. AC_07: Login with an invalid email format -> Email format validation is displayed.

P18. AC_08: Enter a password -> Password characters are masked.

P19. AC_09: Successful login -> The authenticated user's name is displayed in the navigation menu.

P20. AC_10: Click the registration link -> User is redirected to the registration page.

P21. AC_11: Click the forgot password link -> User is redirected to the forgot password page.

P22. Test data: Login URL https://practicesoftwaretesting.com/auth/login; Valid Email [REDACTED credential]; Valid Password [REDACTED credential]; Invalid Email invalid-email; Unregistered Email unregistered@example.com; Invalid Password [REDACTED password input]; Customer Name Jane Doe. Supplied authentication data must use the ignored local environment/data mechanism; no local configuration change or account verification has been performed.

P23. Source claim: valid customer credentials are available in official application documentation. The supplied text says GitHub but gives no documentation URL. This claim has not been independently verified and is not a second evidence source.

P24. Out of scope: user registration functionality; forgot password functionality; user logout; admin login; API and performance testing.

P25. Definition of Done: all acceptance criteria validated; positive and negative test scenarios automated; all automated scenarios execute successfully; test execution results available in automation report.
