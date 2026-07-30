import { expect, test } from "@playwright/test"
import { window } from "../utils/window_handles"
import { dropdown } from "../utils/dropdown"

export class opportunityclass{
    constructor(page){
        this.page = page
        this.opportunityopen = page.getByRole('link',{name:'Opportunities'})
        this.opportunityplus = page.getByAltText('Create Opportunity...')
        this.opportunityname = page.locator('//input[@name="potentialname"]')
        this.orgimage = page.getByRole('img',{name:'Select'}).first()
        this.type = page.locator('//select[@name="opportunity_type"]')
        this.lead_source = page.locator('//select[@name="leadsource"]')
        this.assignedto = page.locator('//input[@value="T"]')
        this.compaignimage = page.getByRole('img',{name:'Select'}).nth(1)
        this.calander = page.locator('#jscal_trigger_closingdate')
        this.selecteddate = page.locator("//td[text()='July, 2026']/ancestor::table//td[text()='22']")
        this.sales_stage = page.locator('//select[@name="sales_stage"]')
        this.opportbutton = page.locator('(//input[@title="Save [Alt+S]"])[1]')
        this.oppnamevalid = page.locator('//span[@id="dtlview_Opportunity Name"]')
    }

    async openopportunity(){
        await this.opportunityopen.click()
    }

    async createopportunity(){
        await this.opportunityplus.click()
    }

    async opportunitydetails(oppname){
        await this.opportunityname.fill(oppname)
        let popup1 = await window(this.page, this.orgimage.click())
        await popup1.getByRole('link',{name:'qspider'}).click()
        await dropdown(this.type, {index:1})
        await dropdown(this.lead_source, {value:"Existing Customer"})
        await this.assignedto.check()
        let popup2 = await window(this.page, this.compaignimage.click())
        await popup2.getByRole('link',{name:'TCS'}).first().click()
        await this.calander.click()
        await this.selecteddate.click()
        await this.sales_stage.selectOption('Value Proposition')
        await this.opportbutton.click()

        await expect(this.oppnamevalid).toContainText(oppname)
    }
}