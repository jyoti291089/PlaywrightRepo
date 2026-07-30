import {expect, test} from '@playwright/test'
import login from '../../testdata/login.json'
import compaign from '../../testdata/compaign.json'

test('compaign', async({page})=>{
    //!Login to the application
    await page.goto(login.url)
    await page.locator('//input[@name="user_name"]').fill(login.username)
    await page.locator('//input[@name="user_password"]').fill(login.password)
    await page.getByRole('button',{name:'Login'}).click()

    await page.getByRole('link', {name:'More'}).hover()
    await page.locator('//a[@name="Campaigns"]').click()
    await page.getByAltText("Create Campaign...").click()
    await page.locator('//input[@name="campaignname"]').fill(compaign.compaignname)
    let compname = await page.locator('//input[@name="campaignname"]').inputValue()
    await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()

    //!validation
    await expect(page.locator('//span[@id="dtlview_Campaign Name"]')).toContainText(compname)

    //!logout
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[text()="Sign Out"]').click()
})