import {expect, test} from '@playwright/test'
import login from '../../testdata/login.json'
import invoice from '../../testdata/invoice.json'
import { loginclass } from '../../pages/login'
import { invoiceclass } from '../../pages/invoice'
import { random } from '../../utils/random'

test('invoice', async({page})=>{
    //!Login to the application
    await page.goto(login.url)
    await page.locator('//input[@name="user_name"]').fill(login.username)
    await page.locator('//input[@name="user_password"]').fill(login.password)
    await page.getByRole('button',{name:'Login'}).click()

    await page.getByRole('link', {name:'More'}).first().hover()
    await page.locator('//a[@name="Invoice"]').click()
    await page.getByAltText('Create Invoice...').click()
    await page.locator('//input[@name="subject"]').fill(invoice.subject)
    let subname = await page.locator('//input[@name="subject"]').inputValue()
    await page.locator('//input[@name="customerno"]').fill(invoice.customerno)

    let [popup3] = await Promise.all([
        page.waitForEvent("popup"),
        page.getByRole('img',{name:'Select'}).nth(1).click() //indexing starts with zero
    ])
    await popup3.getByRole('link',{name:'Radha rani'}).first().click()

    await page.locator('#jscal_trigger_duedate').click()
    await page.locator("//td[text()='July, 2026']/ancestor::table//td[text()='22']").click()

    await page.locator('//textarea[@name="bill_street"]').fill(invoice.billing_address)

    await page.locator('//textarea[@name="ship_street"]').fill(invoice.shipping_address)

    
    // await page.locator('(//input[@name="cpy"])[1]').check()

    let [popup4]=await Promise.all([
        page.waitForEvent('popup'),
        page.locator('//img[@id="searchIcon1"]').click()       
    ])
    await popup4.getByRole('link',{name:"shampoo"}).first().click()
    await page.locator('//input[@id="qty1"]').fill(invoice.qty)
    await page.locator('(//td[@class="crmTableRow small lineOnTop"])[4]').click()

    await page.bringToFront()
    await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()
    

    //await expect(page.locator('//span[@id="dtlview_Subject"]')).toContainText(subname)

    //!logout
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[text()="Sign Out"]').click()
})

test.only('invoicepom', async({page})=>{
    let sign = new loginclass(page)
    await sign.launchurl(login.url)
    await sign.details(login.username, login.password)

    let inv = new invoiceclass(page)
    let random_func = random()
    let sub1 = invoice.subject + random_func
    let customer_number = invoice.customerno + random_func
    await inv.invoice_details(sub1, customer_number, invoice.billing_address, invoice.shipping_address, invoice.qty)
})