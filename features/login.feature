Feature: Browser testing

  Scenario: Open the home page
    Given I open the UI home page
    Then the page title should contain "Playwright"
    Then I click on the button "Get Started"
    Then I verify "Installation"

  Scenario: Verify home page loads successfully
    Given I open the UI home page
    Then the page title should contain "Playwright"

  Scenario Outline: Navigate using buttons
    Given I open the UI home page
    When I click on the button "<buttonName>"
    Then the page should navigate <expectedNavigation>
    Examples:
      | buttonName | expectedNavigation |
      | Get Started | true               |