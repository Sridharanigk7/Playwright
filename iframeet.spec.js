
const {test, expect} = require('@playwright/test');

test('IFrame validation',async({page})=>
{
    page.on('dialog',async dialog =>
    {
        await dialog.dismiss();
    }
    )
    //to block ads 
    await page.route('**/*doubleclick.net/*',route => route.abort());

    await page.goto('https://practice.expandtesting.com/login');
    await page.getByLabel('Username').fill('practice');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', {name:'Login'}).click();
    await page.getByRole('link', { name : 'Home' }).click();
    await page.getByRole('link', { name : 'IFrame' }).click();
    //await page.getByLabel('button', {name: 'Close ad'}).click();
    // const adiframe = await page.frameLocator('[id*=ad_iframe],[title*=Advertisement],[name*=ad_iframe]');
    //adiframe.locator('button',{name: 'Close ad'}).click();
    //const iframelocator = await page.getByRole('link', { name : 'Watch on YouTube'});
    
    const youtubeframe = await page.frameLocator('#iframe-youtube');
    await youtubeframe.getByRole('link', { name : 'Watch on YouTube'}).click();


})