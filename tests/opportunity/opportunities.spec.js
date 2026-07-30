import {expect, test} from '@playwright/test'
import opportunity from '../../testdata/opportunity.json'
import login from '../../testdata/login.json'
import { loginclass } from '../../pom/login'
import { opportunityclass } from '../../pom/opportunity'

test('opportunities', async({page})=>{
    //!Login to the application
    test.slow()
    await page.goto(login.url)
    await page.locator('//input[@name="user_name"]').fill(login.username)
    await page.locator('//input[@name="user_password"]').fill(login.password)
    await page.getByRole('button',{name:'Login'}).click()

    await page.getByRole('link',{name:'Opportunities'}).click()
    await page.getByAltText('Create Opportunity...').click()
    await page.locator('//input[@name="potentialname"]').fill(opportunity.opportunityname)
    let oppname = await page.locator('//input[@name="potentialname"]').inputValue()
    let [popup1]=await Promise.all([
        page.waitForEvent('popup'),
        page.getByRole('img',{name:'Select'}).first().click()
    ])
    await popup1.getByRole('link',{name:'qspider'}).click()

    await page.locator('//select[@name="opportunity_type"]').selectOption({index:1})
    await page.locator('//select[@name="leadsource"]').selectOption({value:'Existing Customer'})
    await page.locator('//input[@value="T"]').check()

    let [popup2]=await Promise.all([
        page.waitForEvent('popup'),
        page.getByRole('img',{name:'Select'}).nth(1).click()   
    ])
    await popup2.getByRole('link',{name:'TCS'}).first().click()

    await page.locator('#jscal_trigger_closingdate').click()
    await page.locator("//td[text()='July, 2026']/ancestor::table//td[text()='22']").click()

    await page.locator('//select[@name="sales_stage"]').selectOption('Value Proposition')

    await page.bringToFront()
    await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()
    
    //!validation
    await expect(page.locator('//span[@id="dtlview_Opportunity Name"]')).toContainText(oppname)

    //!logout
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[text()="Sign Out"]').click()
})

test.only('opportunitypom', async({page})=>{
    let sign = new loginclass(page)
    await sign.launchurl(login.url)
    await sign.details(login.username, login.password)

    let opport = new opportunityclass(page)
    await opport.opportunities.click()
    await opport.opportunityplus.click()
    await opport.opportunitydetails(opportunity.opportunityname)

    
})