import { expect } from "@playwright/test"

export class leadclass{
    constructor(page){
        this.page=page
        this.leadsopen=page.getByRole('link', {name:'Leads'}).first()
        this.leadplus=page.getByAltText('Create Lead...')
        this.salutation=page.locator('//select[@name="salutationtype"]')
        this.firstname=page.locator('//input[@name="firstname"]')
        this.lastname=page.locator('//input[@name="lastname"]')
        this.company=page.locator('//input[@name="company"]')
        this.leadbutton=page.locator('//input[@class="crmButton small save"]')
        this.lsnamevalid=page.locator('//span[@id="dtlview_Last Name"]')
    }

    async openleads(){
        await this.leadsopen.click()
    }
    async clickcreatelead(){
        await this.leadplus.click()
    }

    async leaddetails(firstname,lastname,companyname){
        await this.salutation.selectOption({value:'Ms.'})
        await this.firstname.fill(firstname)
        await this.lastname.fill(lastname)
        await this.company.fill(companyname)
        await this.leadbutton.click()
        await expect(this.lsnamevalid).toContainText(lastname)
    }
    
}