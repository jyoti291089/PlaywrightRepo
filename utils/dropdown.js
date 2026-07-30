export async function dropdown(a, option) { 
    return a.selectOption(option)   //a is locator, option is value
}

//!syntax: await page.locator('').selectOption()