const{test} = require('@playwright/test');

test('Saucedemo login validation',async({page})=>
{
const URL = await page.goto('https://www.saucedemo.com');

await page.getByPlaceholder('Username').fill('standard_user');
await page.getByPlaceholder('Password').fill('secret_sauce');
await page.getByRole('button',{name:'Login'}).click();


})

test('@web e-commerce cart validation', async({page})=>
{

const URL = await page.goto('https://www.saucedemo.com');

const productName = 'Sauce Labs Backpack';
const product = page.locator('.inventory_list');
//const product = page.locator('.inventory_item_name');
await page.getByPlaceholder('Username').fill('standard_user');
await page.getByPlaceholder('Password').fill('secret_sauce');
await page.getByRole('button',{name:'Login'}).click();
await page.waitForLoadState('networkidle');
await page.locator('div.inventory_item_name ').first().waitFor();
const items = await page.locator('div.inventory_item_name ').allTextContents();
console.log(items);

const itemCount =  await product.locator('.inventory_item_name').count();
console.log('Total items in the page are : '+ itemCount);

for(let i =0; i<itemCount; ++i)
{

    if (await product.locator('.inventory_item_name').nth(i).textContent() === productName){
            await product.locator('.pricebar').nth(i).getByRole('button', {name:'Add to cart'}).click();
            //
            
            break;
}
}

  await page.locator('#shopping_cart_container').click();

});