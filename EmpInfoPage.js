class EmpInfoPage{
    constructor(page) {
        this.page = page;
        this.MyinfoBtn="//span[normalize-space()='My Info']";
        this.Fullname="//input[@name='firstName']";
        this.EmployeeId="//label[text()='Employee Id']/following::span[1]";
        this.ECbtn="//a[contains(text(),'Emergency Contacts')]";
        this.Addbtn="(//button[@type='button'])[4]";
        this.Name="(//input[@class='oxd-input oxd-input--active'])[2]";
        this.Relationship="(//input[@class='oxd-input oxd-input--active'])[2]";
        this.contactdetails ="(//input[@class='oxd-input oxd-input--active'])[4]";
        this.Savebtn="//button[@type='submit']";
        this.getECDetails="(//div[@class='oxd-table-row oxd-table-row--with-border'])[2]";

    }
    async navigateToMyInfo(){
        await this.page.click(this.MyinfoBtn);
    }
    async getEmployeeDetails(){
    await this.page.waitForSelector(this.Fullname,{timeout:60000});
    const name= await this.page.getAttribute(this.Fullname,"value");
    // const EmployeeId= await this.page.getAttribute(this.EmployeeId,"value");
     const EmployeeId=await this.page.textContent(this.EmployeeId);
        return {name,EmployeeId};
    }
    async clickEmergencyContact(){
        await this.page.click(this.ECbtn);
    }
    async addEmergencyContact(){
        await this.page.click(this.Addbtn);
        // await this.page.waitForSelector(this.employeeReslt,{timeout:60000});
        await this.page.fill(this.Name,"RamKumar");
        await this.page.fill(this.Relationship,"Brother");
        await this.page.fill(this.contactdetails,"1234567890");
        
    }
    async saveEmergencyContact(){
        await this.page.click(this.Savebtn);
        const ECDetails= await this.page.textContent(this.getECDetails,"value");
        console.log("Emergency Contact Details:",ECDetails);
        return ECDetails;
}
}
module.exports = EmpInfoPage;