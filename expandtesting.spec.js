const {test, expect}= require('@playwright/test');

test('Expand Testing validation',async({page})=>
{

    await page.goto('https://practice.expandtesting.com/login');
    await expect(page).toHaveURL('https://practice.expandtesting.com/login');
    await page.getByLabel('Username').fill('practice');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', {name:'Login'}).click();

    page.on('dialog',async dialog =>
    {
        await dialog.accept();
    }
    )

    await page.getByText('You logged into a secure area!',{exact : true});
    const coreElement = await page.locator('#core').nth(0);
    await expect(coreElement.locator('li').nth(1)).toHaveText('Secure Area');

await expect(page.locator('.icon-signout')).toBeVisible();
})
test('Invalid username',async({page})=>
{
    await page.goto('https://practice.expandtesting.com/login');
    await page.getByLabel('Username').fill('wronguser');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', {name:'Login'}).click();
    await expect(page.locator('.alert-danger')).toBeVisible();
    await expect(page).toHaveURL('https://practice.expandtesting.com/login');

})

test('Invalid password',async({page})=>
{
    await page.goto('https://practice.expandtesting.com/login');
    await page.getByLabel('Username').fill('practice');
    await page.getByLabel('Password').fill('wrongpassword');
    await page.getByRole('button', {name:'Login'}).click();
    await expect(page.locator('.alert-danger')).toBeVisible();
    await expect(page).toHaveURL('https://practice.expandtesting.com/login');

})

test('Multiple windows',async({page})=>
{

    await page.goto('https://practice.expandtesting.com/login');
    await page.getByLabel('Username').fill('practice');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', {name:'Login'}).click();
    await page.getByRole('link', { name : 'Home' }).click();
    await page.getByRole('link', { name : 'Multiple Windows' }).click();
    await expect(page.locator('.page-title')).toBeVisible();
    await page.getByText('Click Here').click();

    const [newPage] = await Promise.all([
        page.waitForEvent('popup'),
        expect(page.locator('h1')).toBeVisible()
    ]);


})

