Feature: API testing

  Scenario: Get a post using test data
    Given I send a GET request using test data "getPost" from "posts"
    Then the API response status should match test data "getPost" from "posts"
    And the API response should contain all expected keys from test data "getPost" in "posts"

  Scenario: Create a post using test data
    When I send a POST request using test data "createPost" from "posts"
    Then the API response status should match test data "createPost" from "posts"
    And the API response should contain all expected keys from test data "createPost" in "posts"

  Scenario: Get a comment using test data
    Given I send a GET request using test data "getComment" from "comments"
    Then the API response status should match test data "getComment" from "comments"
    And the API response should contain all expected keys from test data "getComment" in "comments"

  Scenario: Get a user using test data
    Given I send a GET request using test data "getUser" from "users"
    Then the API response status should match test data "getUser" from "users"
    And the API response should contain all expected keys from test data "getUser" in "users"

  Scenario Outline: API endpoints validation from test data
    Given I send a GET request using test data "<testCase>" from "<category>"
    Then the API response status should match test data "<testCase>" from "<category>"
    Examples:
      | category | testCase   |
      | posts    | getPost    |
      | comments | getComment |
      | users    | getUser    |