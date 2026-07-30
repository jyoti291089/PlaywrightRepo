import { expect, test } from "@playwright/test"
import { lstat } from "node:fs"
import { dropdown } from "../utils/dropdown"
import { window } from "../utils/window_handles"
import { random } from "../utils/random"

export class contactclass{
    constructor(page){
        this.page = page
        this.contactsopen = page.getByRole('link',{name:'Contacts'})
        this.contactplus = page.getByAltText('Create Contact...')
        this.salutation = page.locator('//select[@name="salutationtype"]')
        this.firstname = page.locator('//input[@name="firstname"]')
        this.lastname = page.locator('//input[@name="lastname"]')
        this.image = page.getByRole('img',{name:'Select'}).first()
        this.calander = page.locator('#jscal_trigger_birthday')
        this.leftarrow = page.locator('(//td[@class="button nav"])[1]')
        this.current_date = page.locator("//td[text()='July, 2016']/ancestor::table//td[text()='20']")
        this.donotcall = page.locator('//input[@name="donotcall"]')
        this.assignedto = page.locator('//input[@value="T"]')
        this.fileupload = page.getByRole('button',{name:'Choose file'})
        this.contactbutton = page.locator('(//input[@title="Save [Alt+S]"])[1]')
        this.fsnamevalid = page.locator('//span[@id="dtlview_First Name"]')
        this.lsnamevalid = page.locator('//span[@id="dtlview_Last Name"]')
        
    }

    async opencontacts(){
        await this.contactsopen.click()
    }

    async createcontacts(){
        await this.contactplus.click()
    }
    

    async contactdetails(fstname, lstname){
        await dropdown(this.salutation,{value:'Mr.'})
        await this.firstname.fill(fstname)
        await this.lastname.fill(lstname)    
        let popup = await window(this.page, this.image.click())
        await popup.getByRole('link',{name:'asd'}).click()
        await this.calander.click()
        await this.leftarrow.click({clickCount:10})
        await this.current_date.click()
        await this.donotcall.check()
        await this.assignedto.check()
        await this.fileupload.scrollIntoViewIfNeeded()
        await this.fileupload.setInputFiles("c:/Users/Santosh Biradar/Documents/Screenshot 2026-05-31 180041.png")
        await this.contactbutton.click()

        await expect(this.fsnamevalid).toContainText(fstname)
        await expect(this.lsnamevalid).toContainText(lstname)
    }
}