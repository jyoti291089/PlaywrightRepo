export async function window(page, action) {
    let [popup] = await Promise.all([
        page.waitForEvent('popup'),
        action
    ])
    return popup
}

/*Syntax:
let [popup] =Promise.all([
    page.waitForEvent('popup')
    locator
])
*/