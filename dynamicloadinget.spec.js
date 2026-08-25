const {test,expect} = require ('@playwright/test');

test('Dynamic loading validation and javascript click handler', async({page})=>
{

    const browsererror = [];
    page.on('pageerrors', (exception) => {
        browsererror.push(exception);
    });

    await page.route(/(doubleclick|googleads|googlesyndication)/, async (route) => {
        // Fulfill with a clean response so the page JS does not crash or hang
        await route.fulfill({
            status: 200,
            contentType: 'application/javascript',
            body: 'console.log("Ad script mocked successfully");'
        });
    });

    await page.goto('https://practice.expandtesting.com/login');
    await page.getByLabel('Username').fill('practice');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', {name:'Login'}).click();
    await page.getByRole('link', { name : 'Home' }).click();
    await page.getByRole('link',{ name : 'Dynamic Loading'}).click();
    //case 1 
    await page.getByRole('link',{ name : 'Example 1: Element on page that is hidden'}).click();
    await expect(page.getByText('Hello world!')).not.toBeVisible();
    await page.locator('.btn-primary').click();
    const loadingindicator = await page.locator('#support-coffee').first();
    await loadingindicator.locator('#loading').waitFor({state:'hidden'});
    await expect(page.getByText('Hello world!')).toBeVisible();
    //case2 
    await page.getByRole('link',{ name : 'Dynamically Loaded Page Elements'}).click();
    await page.getByRole('link',{ name : 'Example 2: Element rendered after the fact'}).click();
    await expect(page.getByText('Hello world!')).not.toBeVisible();
    await page.locator('.btn-primary').click();
    const loadingindicator2 = await page.locator('#support-coffee').first();
    await loadingindicator2.locator('#loading').waitFor({state:'hidden'});
    await expect(page.getByText('Hello world!')).toBeVisible();
    //case 3 
    await page.getByRole('link',{ name : 'Dynamically Loaded Page Elements'}).click();
    await page.getByRole('link',{ name : 'Example 1: Element on page that is hidden'}).click();
    const startbutton = await page.locator('.btn-primary');

    
    for (let i=0; i<5; i++)
    {
        await startbutton.dispatchEvent('click');
  
    }
    expect(browsererror).toHaveLength(0);
})