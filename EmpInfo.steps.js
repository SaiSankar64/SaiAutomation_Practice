const{When,Then}=require("@cucumber/cucumber");
const EmpInfoPage = require("../pages/EmpInfoPage");


When("user navigate Myinfo tab and clicks on the option",async function(){
    this.EmpInfoPage = new EmpInfoPage(this.page);
    await this.EmpInfoPage.navigateToMyInfo();
})
// Then ("user captures the Employee details",{ timeout: 60000 },async function(){
//    const empDetails= await this.EmpInfoPage.getEmployeeDetails();
//    console.log("Employee Details:",empDetails);
// })
When ("user clicks on emegency contact button",async function(){
    await this.EmpInfoPage.clickEmergencyContact();
})
When ("user clicks on add details and fill all the mandatory details", async function(){
    await this.page.waitForTimeout(3000);
    await this.EmpInfoPage.addEmergencyContact();
})
Then("clicks on the save button and check the details",async function(){
    await this.page.waitForTimeout(3000);
    await this.EmpInfoPage.saveEmergencyContact();
})
