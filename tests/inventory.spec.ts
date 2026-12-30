import {test, expect} from '../fixtures/app.fixture';

test('standard user login and add to cart', async({inventoryPage, page, loginPage}) =>{
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
    

})

test('products show correct prices',async({inventoryPage, page, loginPage})=>{
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');


    const price = await inventoryPage.productPrice('Sauce Labs Backpack').innerText();
    await expect(inventoryPage.productPrice('Sauce Labs Backpack')).toHaveText('$29.99');
    await expect(inventoryPage.productPrice('Sauce Labs Backpack')).toHaveText('$29.99');

    
})