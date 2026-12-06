Feature: RetroMagaz Store E2E Scenarios

  Background:
    Given I open the RetroMagaz home page

  @smoke
  Scenario: Home page displays main layout elements
    Then the current URL should contain "retromagaz.com"
    And the header and logo should be displayed
    And the footer should exist on the page

  @categories
  Scenario: PlayStation category displays products
    When I navigate to the "playstation" category
    Then products should be displayed on the category page
    And the page heading should be displayed

  @categories @product
  Scenario: Open first product from PlayStation category
    When I navigate to the "playstation" category
    And I open the first product from the category
    Then the page heading should be displayed and not empty

  @search
  Scenario Outline: Search for gaming products
    When I search for "<query>"
    Then the search results page should be displayed

    Examples:
      | query       |
      | PlayStation |
      | Nintendo    |
      | Xbox        |

  @categories
  Scenario Outline: Navigate to gaming console categories
    When I navigate to the "<category>" category
    Then the page heading should be displayed and not empty
    And the current URL should contain "<expectedUrl>"

    Examples:
      | category    | expectedUrl |
      | playstation | playstation |
      | nintendo    | nintendo    |
      | xbox        | xbox        |