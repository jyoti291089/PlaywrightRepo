import {expect, test} from '@playwright/test'
import login from '../../testdata/login.json'
import product from '../../testdata/product.json'
import { loginclass } from '../../pom/login'
import { productclass } from '../../pom/product'

test('productmodule', async({page})=>{
    //!Login to the application
    await page.goto('http://localhost:8888/index.php?action=Login&module=Users')
    await page.locator('//input[@name="user_name"]').fill(login.username)
    await page.locator('//input[@name="user_password"]').fill(login.password)
    await page.getByRole('button',{name:'Login'}).click()

    await page.getByRole('link',{name:'Products'}).click()
    await page.getByAltText("Create Product...").click()
    await page.locator('//input[@name="productname"]').fill(product.productname)
    let prdname=await page.locator('//input[@name="productname"]').inputValue()

    await page.locator('#jscal_trigger_sales_start_date').click()
    await page.locator('//td[text()="July, 2026"]/ancestor::table//td[text()="1"]').click()
    await page.locator('//select[@name="productcategory"]').selectOption({value:'Software'})
    await page.locator('#jscal_trigger_sales_end_date').click()
    await page.locator('//td[text()="July, 2026"]/ancestor::table//td[text()="15"]').nth(1).click()
    await page.locator('//select[@name="glacct"]').selectOption('301-Sales-Hardware')
    

    await page.locator('//input[@id="my_file_element"]').setInputFiles("C:/Users/Santosh Biradar/Documents/Screenshot 2026-05-31 180041.png")
    await page.bringToFront()
    await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()

    //!validation
    await expect(page.locator('//span[@id="dtlview_Product Name"]')).toContainText(prdname)
        

    //!logout
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[text()="Sign Out"]').click()
})

test.only('productpom', async({page})=>{
    let sign=new loginclass(page)
    await sign.launchurl(login.url)
    await sign.details(login.username,login.password)
    

    let prd = new productclass(page)
    await prd.productdetails(product.productname)
    
})