@Candidate
Feature: Add new Candidate

Background:
Given the user is on the OrangeHRM login page
When the user enters valid username and password

Scenario: TC_01_ Add a new Candidate sucessfully 
When user navigate Recruitment and navigate to add Candidate
When user enters mandatory Candidate details and save the details
Then verify added Candidate details
