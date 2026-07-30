import { expect } from "@playwright/test"
import { dropdown } from "../utils/dropdown"

export class productclass{
    constructor(page){
        this.page = page
        this.productsopen = page.getByRole('link',{name:'Products'})
        this.productplus = page.getByAltText("Create Product...")
        this.productname1 = page.locator('//input[@name="productname"]')
        this.startcalander = page.locator('#jscal_trigger_sales_start_date')
        this.salesstartdate = page.locator('//td[text()="July, 2026"]/ancestor::table//td[text()="1"]')
        this.productcategary = page.locator('//select[@name="productcategory"]')
        this.endcalander = page.locator('#jscal_trigger_sales_end_date')
        this.salesenddate = page.locator('//td[text()="July, 2026"]/ancestor::table//td[text()="15"]').nth(1)
        this.glaccount = page.locator('//select[@name="glacct"]')
        this.uploadfile = page.locator('//input[@id="my_file_element"]')
        this.productbutton = page.locator('(//input[@title="Save [Alt+S]"])[1]')
        this.productnamevalid = page.locator('//span[@id="dtlview_Product Name"]')
    }

    async openproduct(){
        await this.productsopen.click()
    }

    async createproduct(){
        await this.productplus.click()
    }

    async productdetails(prdname){
        await this.productname1.fill(prdname)
        await this.startcalander.click()
        await this.salesstartdate.click()
        await dropdown(this.productcategary, {value:'Software'})
        await this.endcalander.click()
        await this.salesenddate.click()
        await this.glaccount.selectOption('301-Sales-Hardware')
        await this.uploadfile.setInputFiles("C:/Users/Santosh Biradar/Documents/Screenshot 2026-05-31 180041.png")
        await this.productbutton.click()

        await expect(this.productnamevalid).toContainText(prdname)
    }
}