class RecuritmentPage {
    constructor(page){
this.page = page;
this.recurimentBtn="//a[@class='oxd-main-menu-item active']";
this.addBtn="//div[@class='orangehrm-header-container']";
this.firstName="//input[@name='firstName']";
this.lastName="//input[@name='lastName']";
this.vacancy="//i[@class='oxd-icon bi-caret-down-fill oxd-select-text--arrow']";
this.email="(//div[@class='oxd-form-row']//input[@placeholder='Type here'])[1]";
this.saveBtn="//button[@type='submit']";
this.applicantName="(//p[@class='oxd-text oxd-text--p'])[1]";
this.applicationStatus="(//p[@class='oxd-text oxd-text--p oxd-text--subtitle-2'])";
    }
    async navigateToRecuritment(){
        await this.page.click(this.recurimentBtn);
         await this.page.waitForSelector(this.addBtn, { timeout: 10000 });
        
    }
    async addCandidateDetails(){
        this.page.click(this.addBtn);
        this.page.fill(this.firstName,"Sai");
        this.page.fill(this.lastName,"Sankar");
        this.page.click(this.vacancy);
    const options = this.page.locator("//div[@role='Listbox']");
    const optionCount = await options.count();
    for(let i=0;i<optionCount;i++){
        const role= await options.nth(i).innerText();
        if(role=="Senor QA Lead"){
            await options.nth(i).click();
            break;
        }
    }
    this.page.fill(this.email,"hfsdkjfhdkfj@gmail.com");
    this.page.click(this.saveBtn);

    }
    async isCandidateAdded(){
        await this.page.waitForSelector(this.applicantName,{timeout:60000});
        return this.page.isVisible(this.applicantName);
    }

}
module.exports = RecuritmentPage;