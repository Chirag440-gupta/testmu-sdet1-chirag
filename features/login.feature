# features/login.feature
# Generated using Claude (Anthropic) with structured prompt engineering
# Prompt documented in prompts.md — TC_LOGIN series

Feature: Login Module
  As a user of OrangeHRM
  I want to authenticate securely
  So that I can access the system with appropriate permissions

  Background:
    Given I am on the OrangeHRM login page

  # ─── Valid Login ───────────────────────────────────────────────

  Scenario: TC_LOGIN_001 - Valid login with correct credentials
    When I enter username "Admin" and password "admin123"
    And I click the Login button
    Then I should be redirected to the Dashboard page
    And I should see my username in the navigation bar

  Scenario: TC_LOGIN_002 - Login page displays all required UI elements
    Then I should see the username input field
    And I should see the password input field
    And I should see the Login button
    And I should see the company logo
    And I should see the "Forgot your password?" link

  Scenario: TC_LOGIN_003 - Password field masks input
    When I type in the password field
    Then the password characters should be masked as dots

  # ─── Invalid Credentials ───────────────────────────────────────

  Scenario: TC_LOGIN_006 - Login fails with wrong password
    When I enter username "Admin" and password "wrongpassword"
    And I click the Login button
    Then I should see an error message "Invalid credentials"
    And I should remain on the login page

  Scenario: TC_LOGIN_007 - Login fails with wrong username
    When I enter username "FakeUser999" and password "admin123"
    And I click the Login button
    Then I should see an error message "Invalid credentials"

  Scenario: TC_LOGIN_008 - Login fails with empty username
    When I leave the username field empty
    And I enter password "admin123"
    And I click the Login button
    Then I should see a required field validation error for username

  Scenario: TC_LOGIN_009 - Login fails with empty password
    When I enter username "Admin"
    And I leave the password field empty
    And I click the Login button
    Then I should see a required field validation error for password

  Scenario: TC_LOGIN_010 - Login fails with both fields empty
    When I leave both username and password fields empty
    And I click the Login button
    Then I should see 2 required field validation errors

  Scenario: TC_LOGIN_011 - SQL injection does not bypass authentication
    When I enter username "' OR 1=1 --" and password "' OR 1=1 --"
    And I click the Login button
    Then I should NOT be redirected to the Dashboard
    And I should see an error message

  # ─── Forgot Password ───────────────────────────────────────────

  Scenario: TC_LOGIN_012 - Forgot Password link is visible
    Then I should see the "Forgot your password?" link on the page

  Scenario: TC_LOGIN_013 - Clicking Forgot Password navigates to reset page
    When I click the "Forgot your password?" link
    Then I should be redirected to the password reset page

  Scenario: TC_LOGIN_015 - Submitting valid username sends reset confirmation
    Given I am on the password reset page
    When I enter username "Admin"
    And I click the Reset Password button
    Then I should see a password reset confirmation message

  Scenario: TC_LOGIN_016 - Submitting empty username on reset page shows validation
    Given I am on the password reset page
    When I leave the username field empty
    And I click the Reset Password button
    Then I should see a required field validation error

  Scenario: TC_LOGIN_017 - Cancel on reset page returns to login
    Given I am on the password reset page
    When I click the Cancel button
    Then I should be redirected back to the login page

  # ─── Session ───────────────────────────────────────────────────

  Scenario: TC_LOGIN_018 - Logout clears session
    Given I am logged in as "Admin"
    When I click on my username in the top navigation
    And I click Logout
    Then I should be redirected to the login page
    And my session should be invalidated

  Scenario: TC_LOGIN_019 - Back button after logout does not restore session
    Given I have just logged out
    When I press the browser Back button
    Then I should remain on the login page
    And I should NOT see the dashboard

  Scenario: TC_LOGIN_020 - Accessing dashboard without login redirects to login
    Given I am not logged in
    When I navigate directly to the Dashboard URL
    Then I should be redirected to the login page

  # ─── Brute Force ───────────────────────────────────────────────

  Scenario: TC_LOGIN_022 - Three failed logins show consistent errors
    When I attempt to login with wrong password 3 times
    Then each attempt should show "Invalid credentials" error

  Scenario: TC_LOGIN_023 - Five failed logins trigger lockout warning
    When I attempt to login with wrong password 5 consecutive times
    Then the system should display a lockout or security warning
    And I should not be able to login for a period of time

  Scenario: TC_LOGIN_024 - Valid login works after 2 failed attempts
    Given I have failed to login 2 times
    When I enter valid credentials "Admin" and "admin123"
    Then I should be redirected to the Dashboard page
