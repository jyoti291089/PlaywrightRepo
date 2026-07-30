import loginddt from '../testdata/login.json'  //we are giving name to json file as loginddt

export class loginclass{
    //this constructor for first POM
    constructor(page){
        this.page=page
        this.username=page.locator('//input[@name="user_name"]')
        this.password= page.locator('//input[@name="user_password"]')
        this.button= page.getByRole('button',{name:'Login'})

        // this.signoutimage = page.locator('//span[@id="dtlview_Last Name"]')
        // this.signout = page.locator('//a[text()="Sign Out"]')
    }

    
    async launchurl(){
        await this.page.goto(loginddt.url) //url taking from json file
    }
    async details(){
        await this.username.fill(loginddt.username)
        await this.password.fill(loginddt.password)
        await this.button.click()
    }
    // async logout(){
    //     await this.signoutimage.hover()
    //     await this.signout.click()
    // }
}