import { expect } from "@playwright/test"
import { window } from "../utils/window_handles"

export class invoiceclass{
    constructor(page){
        this.page = page
        this.more = page.getByRole('link', {name:'More'}).first()
        this.invoices = page.locator('//a[@name="Invoice"]')
        this.invoiceplus = page.getByAltText('Create Invoice...')
        this.subject = page.locator('//input[@name="subject"]')
        this.customer_no = page.locator('//input[@name="customerno"]')
        this.contactname = page.getByRole('img',{name:'Select'}).nth(1)
        this.calander = page.locator('#jscal_trigger_duedate')
        this.duedate = page.locator("//td[text()='July, 2026']/ancestor::table//td[text()='22']")
        this.billing_address = page.locator('//textarea[@name="bill_street"]')
        this.shipping_address = page.locator('//textarea[@name="ship_street"]')
        this.item_name = page.locator('//img[@id="searchIcon1"]')
        this.quantity = page.locator('//input[@id="qty1"]')
        this.qtybox = page.locator('(//td[@class="crmTableRow small lineOnTop"])[4]')
        this.invoice_button = page.locator('(//input[@title="Save [Alt+S]"])[1]')
        this.subject_valid = page.locator('//span[@id="dtlview_Subject"]')
    }

    async invoice_details(sub, cust_no, bill_address, ship_address, quant){
        await this.more.hover()
        await this.invoices.click()
        await this.invoiceplus.click()
        await this.subject.fill(sub)
        await this.customer_no.fill(cust_no)
        let popup3 = await window(this.page, this.contactname.click())
        await popup3.getByRole('link',{name:'Radha rani'}).first().click()
        await this.calander.click()
        await this.duedate.click()
        await this.billing_address.fill(bill_address)
        await this.shipping_address.fill(ship_address)
        let popup4 = await window(this.page, this.item_name.click())      
        await popup4.getByRole('link',{name:"shampoo"}).first().click()
        await this.quantity.fill(quant)
        await this.qtybox.click()

        await this.invoice_button.click()

        //await expect(this.subject_valid).toContainText(sub) 
    }

}