const { When, Then } = require("@cucumber/cucumber");
const RecruitmentPage = require("../pages/recruitmentPage");
const { expect } = require("@playwright/test");

When("user navigate Recruitment and navigate to add Candidate",{timeout:10000}, async function () {
    this.recruitmentPage = new RecruitmentPage(this.page);
    await this.recruitmentPage.navigateToRecuritment();
});

When("user enters mandatory Candidate details and save the details",{timeout:10000}, async function () {
    await this.recruitmentPage.addCandidateDetails();
});

Then("verify added Candidate details", async function () {
    const isAdded = await this.recruitmentPage.isCandidateAdded();
    expect(isAdded).toBeTruthy();
});
