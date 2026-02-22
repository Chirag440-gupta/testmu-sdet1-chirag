# features/dashboard.feature
# Generated using Claude (Anthropic) — prompt documented in prompts.md

Feature: Dashboard Module
  As an authenticated OrangeHRM admin
  I want to see an accurate, responsive dashboard
  So that I can manage HR activities efficiently

  Background:
    Given I am logged in as Admin with username "Admin" and password "admin123"
    And I am on the Dashboard page

  # ─── Widget Loading ────────────────────────────────────────────

  Scenario: TC_DASH_001 - Dashboard loads within acceptable time
    Then the dashboard should fully load within 8 seconds

  Scenario: TC_DASH_002 - Dashboard page title is visible
    Then I should see the main page header

  Scenario: TC_DASH_003 - Time at Work widget is visible
    Then I should see the "Time at Work" widget on the dashboard

  Scenario: TC_DASH_004 - My Actions widget is visible
    Then I should see the "My Actions" widget on the dashboard

  Scenario: TC_DASH_005 - Left sidebar navigation contains key menu items
    Then I should see "Admin" in the sidebar
    And I should see "PIM" in the sidebar
    And I should see "Leave" in the sidebar
    And I should see "Recruitment" in the sidebar

  Scenario: TC_DASH_006 - User profile dropdown shows Logout option
    When I click on my username in the top navigation bar
    Then I should see a dropdown with a "Logout" option

  # ─── Filter / Sort Behavior ────────────────────────────────────

  Scenario: TC_DASH_008 - Clicking Admin in sidebar navigates to Admin panel
    When I click on "Admin" in the left sidebar
    Then I should be redirected to the Admin module page

  Scenario: TC_DASH_009 - Admin User Management search by username works
    Given I am on the Admin User Management page
    When I search for username "Admin"
    And I click the Search button
    Then I should see search results in the table

  Scenario: TC_DASH_010 - PIM Employee List displays data
    Given I am on the PIM Employee List page
    Then I should see the employee list table header
    And I should see at least one employee record

  Scenario: TC_DASH_011 - PIM employee name search filters results
    Given I am on the PIM Employee List page
    When I search for employee by name "Admin"
    And I click the Search button
    Then I should see filtered results in the table

  Scenario: TC_DASH_012 - Leave module accessible from sidebar
    When I click on "Leave" in the sidebar
    Then I should be redirected to the Leave module
    And the page should display without errors

  # ─── Permission-Based Visibility ──────────────────────────────

  Scenario: TC_DASH_014 - Admin user sees Admin menu in sidebar
    Then the "Admin" menu item should be visible in the sidebar

  Scenario: TC_DASH_015 - Admin can access User Management without restriction
    When I navigate to the Admin User Management page directly
    Then the page should load successfully
    And I should NOT see an "Access Denied" message

  Scenario: TC_DASH_016 - Admin can access Job Titles configuration
    When I navigate to the Job Titles page
    Then the page should load successfully

  Scenario: TC_DASH_018 - Unauthenticated access to admin panel redirects to login
    Given I am NOT logged in
    When I navigate directly to the Admin User Management URL
    Then I should be redirected to the login page

  Scenario: TC_DASH_019 - Logged in user name is displayed in navbar
    Then I should see my username displayed in the top navigation bar
    And the name should not be empty
