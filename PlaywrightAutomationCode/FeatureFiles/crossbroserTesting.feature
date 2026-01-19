
Feature: playwright Locators
@regression
Scenario: Verify playwright Locators
Given I launch the browser
Then I launch the test automation practice
Then I Verify playwright Locators
And I close the browser
@regression
Scenario: Verify playwright Locators1
Given I launch the firefox browser
Then I launch the parabank  
Then I Verify playwright Locators1
And I close the browser

@regression
Scenario: Verify xpath and css selectors 
Given I launch the webkit browser
Then I launch the test automation practice
Then I Verify xpath and css selectors
And I close the browser

@regression
Scenario: Verify xpath and css selectors 
Given I launch the headless browser
Then I launch the test automation practice
Then I Verify xpath methods
And I close the browser
@regression
Scenario: Verify xpath axes
Given I launch the browser
Then I launch the test automation practice
Then I Verify xpath axes
