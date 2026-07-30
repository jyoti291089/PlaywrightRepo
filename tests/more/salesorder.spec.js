import {expect, test} from '@playwright/test'
import login from '../../testdata/login.json'
import salesorder from '../../testdata/salesorder.json'

test('salesorder', async({page})=>{
    await page.goto(login.url)
    await page.locator('//input[@name="user_name"]').fill(login.username)
    await page.locator('//input[@name="user_password"]').fill(login.password)
    await page.getByRole('button',{name:'Login'}).click()

    await page.getByRole('link', {name:'More'}).first().hover()
    await page.locator('//a[@name="Sales Order"]').click()
    await page.getByAltText('Create Sales Order...').click()
    await page.locator('//input[@name="subject"]').fill(salesorder.subject)
    let subject1= await page.locator('//input[@name="subject"]').inputValue()
    await page.locator('//input[@id="customerno"]').fill(salesorder.contactno)
    let [popup5]= await Promise.all([
        page.waitForEvent('popup'),
        page.getByRole('img',{name:'Select'}).nth(2).click()
    ])
    await popup5.getByRole('link',{name:'ram sita'}).click()
    await page.locator('//select[@name="sostatus"]').selectOption({value:'Delivered'})
    await page.locator('//input[@value="T"]').check()
    await page.locator('//input[@name="enable_recurring"]').check()
    await page.locator('//img[@id="jscal_trigger_start_period"]').click()
    await page.locator("//td[text()='July, 2026']/ancestor::table//td[text()='6']").click()
    await page.locator('//select[@name="payment_duration"]').selectOption({index:1})
    await page.locator('(//input[@name="cpy"])[2]').check()
    await page.locator('//textarea[@name="bill_street"]').fill(salesorder.billingaddress)
    await page.locator('//textarea[@name="ship_street"]').fill(salesorder.shippingaddress)
    let [popup6] = await Promise.all([
        page.waitForEvent('popup'),
        page.getByRole('img',{name:'Products'}).click()
    ])   
    await popup6.getByRole('link',{name:'shampoo'}).first().click()
    await page.locator('//input[@id="qty1"]').fill('10')
    let [popup7]=await Promise.all([
        page.waitForEvent('popup'),
        page.getByRole('img',{name:'Select'}).nth(3).click()
    ])
    await popup7.getByRole('link',{name:'asd'}).click()

    await page.bringToFront()
    await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()
    await page.waitForTimeout(5000)

    //await expect(page.locator('//span[@id="dtlview_Subject"]')).toContainText(subject1)

    //!logout
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[text()="Sign Out"]').click()
})