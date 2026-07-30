import {expect, test} from '@playwright/test'
import { contactclass } from '../../pom/contact'
import contact from '../../testdata/contact.json'
import { loginclass } from '../../pom/login'
import login from '../../testdata/login.json'
import { dropdown } from '../../utils/dropdown'
import { random } from '../../utils/random'

test('contactmodule', async({page})=>{
    //!Login to the application
    test.slow()
    await page.goto('http://localhost:8888/index.php?action=Login&module=Users')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Contacts'}).click()
    await page.getByAltText('Create Contact...').click()
    //await page.locator('//select[@name="salutationtype"]').selectOption({value:'Ms.'})
    //?instead of above line using below code


    await page.locator('//input[@name="firstname"]').fill('jyo')
    let firstname = await page.locator('//input[@name="firstname"]').inputValue()
    await page.locator('//input[@name="lastname"]').fill('shashet')
    let lastname = await page.locator('//input[@name="lastname"]').inputValue()
    let [popup]=await Promise.all([
        page.waitForEvent("popup"),
        page.getByRole('img',{name:'Select'}).first().click()
    ])
    await popup.getByRole('link',{name:'asd'}).click()

    await page.locator('#jscal_trigger_birthday').click()
    await page.locator('(//td[@class="button nav"])[1]').click({clickCount:10})
    await page.locator("//td[text()='July, 2016']/ancestor::table//td[text()='20']").click()
    
    // or await page.getByRole('cell',{name:'20'}).click()
    //or
    // let date=16
    // let month="July"
    // await page.locator(`//td[text()='${month}, 2026']/ancestor::table//td[text()=${date}]`).click()//used backtics
    // await page.bringToFront()
    //!or To get dynamic value of daily date using inbuilt methods
    // let today=new Date()
    // let date1=today.getDate()
    // let month1=today.toLocaleString('en-US',{month:'long'})
    // let year=today.getFullYear();
    // await page.locator(`//td[text()="${month1}, ${year}"]/ancestor::table//td[text()='${date1}']`).click()
    
    await page.locator('//input[@name="donotcall"]').check()
    await page.locator('//input[@value="T"]').check()
    await page.locator('//select[@name="assigned_group_id"]').selectOption('Marketing Group')

    //!file upload
    await page.getByRole('button',{name:'Choose file'}).scrollIntoViewIfNeeded()
    await page.getByRole('button',{name:'Choose file'}).setInputFiles("c:/Users/Santosh Biradar/Documents/Screenshot 2026-05-31 180041.png")

    
    await page.bringToFront()
    await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()

    //!validation
    await expect(page.locator('//span[@id="dtlview_First Name"]')).toContainText(firstname)
    await expect(page.locator('//span[@id="dtlview_Last Name"]')).toContainText(lastname)
    

    //!logout
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[text()="Sign Out"]').click()
})
//! Using POM
test.only('contactpom', async({page})=>{
    let sign = new loginclass(page) //Creating object of loginclass
    await sign.launchurl(login.url)
    await sign.details(login.username,login.password)

    let contactpage= new contactclass(page) //Creating object of contactclass
    let random_func = random()
    let name = contact.firstname + random_func
    let  lastName = contact.lastname + random_func
    await contactpage.contacts.click()
    await contactpage.contactplus.click()
    await contactpage.contactdetails(name, lastName)
})