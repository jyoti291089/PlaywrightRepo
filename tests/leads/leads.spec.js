import {expect, test} from '@playwright/test'
import login from '../../testdata/login.json' //custom files that why not using in curly braces
import lead from '../../testdata/lead.json'
import { loginclass } from '../../pom/login'
import { leadclass } from '../../pom/lead'

test('leads module', async({page})=>{

    //!Login to the application
    await page.goto('http://localhost:8888/index.php?action=Login&module=Users')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.waitForTimeout(3000)

    //!Creating the lead
    await page.getByRole('link', {name:'Leads'}).first().click()
    await page.getByAltText('Create Lead...').click()
    await page.locator('//select[@name="salutationtype"]').selectOption({value:'Ms.'})
    await page.locator('//input[@name="firstname"]').fill('jyoti')
    await page.locator('//input[@name="lastname"]').fill('shashette')
    let lastname = await page.locator('//input[@name="lastname"]').inputValue()
    await page.locator('//input[@name="company"]').fill('Infosys')
    let compname =  await page.locator('//input[@name="company"]').inputValue()
    await page.locator('//input[@class="crmButton small save"]').click()

    //!Validation
    let valid=await page.locator('//span[@id="dtlview_Last Name"]').textContent()
    let validname=await page.locator('//span[@id="dtlview_Company"]').textContent()
    if(lastname===valid){
        console.log('lead is created');    
    }else{
        console.log('lead is not created');    
    }
    if(compname===validname){
        console.log('company name is valid');    
    }else{
        console.log('company name is invalid');    
    }
    //!signout
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[text()="Sign Out"]').click()
})

test('ddt',async({page})=>{

    //!Login to the application
    await page.goto(login.url)
    await page.locator('//input[@name="user_name"]').fill(login.username)
    await page.locator('//input[@name="user_password"]').fill(login.password)
    await page.getByRole('button',{name:'Login'}).click()
    await page.waitForTimeout(3000)

    //!Creating the lead
    await page.getByRole('link', {name:'Leads'}).first().click()
    await page.getByAltText('Create Lead...').click()
    await page.locator('//select[@name="salutationtype"]').selectOption({value:'Ms.'})
    await page.locator('//input[@name="firstname"]').fill(lead.firstname)
    await page.locator('//input[@name="lastname"]').fill(lead.lastname)
    let lastname = await page.locator('//input[@name="lastname"]').inputValue()
    await page.locator('//input[@name="company"]').fill(lead.company_name)
    let compname =  await page.locator('//input[@name="company"]').inputValue()
    await page.locator('//input[@class="crmButton small save"]').click()

    //!Validation
    await expect(page.locator('//span[@id="dtlview_Last Name"]')).toContainText(lastname)
    await expect(page.locator('//span[@id="dtlview_Company"]')).toContainText(compname)
    // let valid=await page.locator('//span[@id="dtlview_Last Name"]').textContent()
    // let validname=await page.locator('//span[@id="dtlview_Company"]').textContent()
    // if(lastname===valid){
    //     console.log('lead is created');    
    // }else{
    //     console.log('lead is not created');    
    // }
    // if(compname===validname){
    //     console.log('company name is valid');    
    // }else{
    //     console.log('company name is invalid');    
    // }

    //!signout
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[text()="Sign Out"]').click()
})

//!pom creation using pom we may do code optimization
test('pom', async({page})=>{
    let signin=new loginclass(page)//creating object
    await page.goto(login.url)
    await signin.username.fill(login.username)
    await signin.password.fill(login.password)
    await signin.button.click()
})

test.only('pom2', async({page})=>{
    test.slow()
    let sign = new loginclass(page) //Creating object
    await sign.launchurl(login.url)
    await sign.details(login.username,login.password)

    let leadpage=new leadclass(page)
    await leadpage.leads.click()
    await leadpage.leadplus.click()
    await leadpage.leaddetails(lead.firstname, lead.lastname, lead.company_name)
    
})

