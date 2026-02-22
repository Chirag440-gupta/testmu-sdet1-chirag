# features/api.feature
# Generated using Claude (Anthropic) — prompt documented in prompts.md

Feature: REST API Module
  As a developer and QA engineer
  I want to validate the OrangeHRM REST API
  So that I can ensure backend reliability, security and data integrity

  # ─── Auth Token Validation ─────────────────────────────────────

  Scenario: TC_API_001 - Valid credentials return successful response
    Given the API base URL is "https://opensource-demo.orangehrmlive.com"
    When I send a POST request to "/web/index.php/api/v2/auth/login"
    With body: username "Admin", password "admin123"
    Then the response status should be 200 or 302

  Scenario: TC_API_002 - Employee list API requires authentication
    When I send a GET request to "/web/index.php/api/v2/pim/employees" without auth token
    Then the response status should be 401 or 403

  Scenario: TC_API_003 - API with fake token returns unauthorized
    When I send a GET request to "/web/index.php/api/v2/pim/employees"
    With header Authorization: "Bearer fake_invalid_token_12345"
    Then the response status should be 401 or 403

  Scenario: TC_API_004 - API base URL is reachable
    When I send a GET request to the base URL
    Then the response status should be 200

  Scenario: TC_API_005 - Response has valid Content-Type header
    When I send a GET request to the login page
    Then the response headers should contain "content-type"
    And the content-type should match "html" or "json"

  # ─── CRUD Operations ──────────────────────────────────────────

  Scenario: TC_API_006 - Create new job title successfully
    Given I am authenticated as Admin
    When I navigate to Job Titles and click Add
    And I fill in a unique job title name
    And I submit the form
    Then I should see a success toast notification

  Scenario: TC_API_007 - Read employee list returns records
    Given I am authenticated as Admin
    When I navigate to the Employee List page
    Then I should see the table header
    And at least one employee row should be present

  Scenario: TC_API_008 - Read single employee profile
    Given I am authenticated as Admin
    When I click on an employee from the list
    Then I should be redirected to the employee's personal details page

  Scenario: TC_API_009 - Admin user list is not empty
    Given I am authenticated as Admin
    When I navigate to Admin User Management
    Then the user table should contain at least 1 row

  Scenario: TC_API_010 - Cancel delete keeps record intact
    Given I am authenticated as Admin
    When I click delete on a user record
    And I click "No, Cancel" on the confirmation dialog
    Then the record count should remain unchanged

  # ─── Error Handling 4xx/5xx ───────────────────────────────────

  Scenario: TC_API_011 - Non-existent page does not return 500
    When I send a GET request to a non-existent endpoint "/fake/page"
    Then the response status should NOT be 500

  Scenario: TC_API_012 - Non-existent API resource returns 404 or 401
    When I send a GET request to "/web/index.php/api/v2/fake/endpoint/9999"
    Then the response status should be 401, 403, 404, or 405

  Scenario: TC_API_013 - Wrong HTTP method on endpoint returns appropriate error
    When I send a DELETE request to the login endpoint
    Then the response status should be 404 or 405

  Scenario: TC_API_015 - Server does not expose internal stack trace on error
    When I request a non-existent API resource
    Then the response body should NOT contain "Fatal error"
    And the response body should NOT contain "Stack trace"

  Scenario: TC_API_016 - Invalid employee ID is handled gracefully
    When I request employee with ID "99999999"
    Then the response status should be 401, 403, or 404
    And the response status should NOT be 500

  Scenario: TC_API_017 - API response time is under 5 seconds
    When I send a GET request to the login page
    Then the response time should be less than 5000 milliseconds

  # ─── Rate Limiting ────────────────────────────────────────────

  Scenario: TC_API_018 - 5 concurrent requests do not crash server
    When I send 5 simultaneous GET requests to the API
    Then none of the responses should have status 500

  Scenario: TC_API_019 - Server stays responsive under repeated requests
    When I send 3 sequential GET requests
    Then each response should be 200 or 302

  # ─── Schema Validation ────────────────────────────────────────

  Scenario: TC_API_020 - Response has valid Content-Type header
    When I call any API endpoint
    Then the "content-type" header should be present and non-empty

  Scenario: TC_API_022 - HTTPS is enforced
    When I access the application over HTTPS
    Then the connection should succeed with status 200, 301, or 302
