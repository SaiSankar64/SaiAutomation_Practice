@EmpInfo
Feature: Get Employee details

Background:
Given the user is on the OrangeHRM login page
When the user enters valid username and password
When user navigate Myinfo tab and clicks on the option

#Scenario: TC_01_ Get Employee Information from the application
#When user captures the Employee details

Scenario: TC_02_Add the Emergency contact details
When user clicks on emegency contact button
When user clicks on add details and fill all the mandatory details
Then clicks on the save button and check the details 