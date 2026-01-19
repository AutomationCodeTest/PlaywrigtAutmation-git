Feature: Testdata reading from feature file
@regression
Scenario: Verify data reading from the test data file
        Given I launch the browser
        Then I launch the test automation practice
        And I Verify test data reading from the feature file "<Name>","<Email>","<Phone>","<Address>","<Wikipedia>"
        And I close the browser
   Examples:
            | Name | Email | Phone | Address| Wikipedia|                        
            | Devi | devi@gmail.com        | 8908908908 | Hyderabad  | testing    |  
            | Kalyani     | Kalyani@gmail.com     | 1234567890 | Bangalore  | playwright | 
            | leela       | leela@gmail.com       | 5678956789 | Chennai    | Selenium   |  
            
@method
Scenario:verify data reading from json file2
Given I launch the browser
Then I Verify testdata reading from feature file2 "<username>", "<password>"

Examples:
     | username | password |
     | Admin    | admin123 |
     |Admin2| hello123|
