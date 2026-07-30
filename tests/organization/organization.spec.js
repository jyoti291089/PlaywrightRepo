import {expect, test} from '@playwright/test'
import login from '../../testdata/login.json'
import organization from '../../testdata/organization.json'

test('organization', async({page})=>{
    //!Login to the application
    await page.goto('http://localhost:8888/index.php?action=Login&module=Users')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()

    await page.getByRole('link', {name:'Organizations'}).click()
    await page.getByAltText('Create Organization...').click()
    await page.locator('//input[@name="accountname"]').fill('pyspider')
    let orgname=await page.locator('//input[@name="accountname"]').inputValue()
    await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()
   
   //!validation
   await expect(page.locator('//span[@id="dtlview_Organization Name"]')).toContainText(orgname)
    // let valid1=await page.locator('//span[@id="dtlview_Organization Name"]').textContent()
    // if(orgname===valid1){
    //     console.log('organization is created');
    // }else{
    //     console.log('organization is not created');    
    // }

    //!logout
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[text()="Sign Out"]').click()
})

test.only('organization1', async({page})=>{
    //!Login to the application
    test.slow()
    await page.goto('http://localhost:8888/index.php?action=Login&module=Users')
    await page.locator('//input[@name="user_name"]').fill(login.username)
    await page.locator('//input[@name="user_password"]').fill(login.password)
    await page.getByRole('button',{name:'Login'}).click()

    await page.getByRole('link', {name:'Organizations'}).click()
    await page.getByAltText('Create Organization...').click()
    await page.locator('//input[@name="accountname"]').fill(organization.orgname)
    let organizationname=await page.locator('//input[@name="accountname"]').inputValue()

    //handling windows
    let [popup]=await Promise.all([
        page.waitForEvent('popup'),
        page.locator('//img[@title="Select"]').click()
    ])
    await popup.getByRole('link',{name:'asd'}).click()
    await page.locator('//select[@name="industry"]').selectOption({value:"Banking"})
    await page.locator('//select[@name="accounttype"]').selectOption({value:'Customer'})
    await page.locator('//input[@value="T"]').check()

    await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()
   
   //!validation
   await expect(page.locator('//span[@id="dtlview_Organization Name"]')).toContainText(organizationname)


    //!logout
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[text()="Sign Out"]').click()
})