import {test, expect} from '../fixtures/app.fixture';

test.describe('Inventory Page',{tag: '@inventory'},() => {
        test.beforeEach(async ({loginPage})=>{
            await loginPage.open();
            await loginPage.login('standard_user', 'secret_sauce')
        });

        test('user can add backpack to cart', { tag: '@smoke' }, async ({ inventoryPage }) => {
            await test.step('Add backpack', async () => {
            await inventoryPage.addToCart('Sauce Labs Backpack');
        });

        await test.step('Verify cart count', async () => {
        await expect(inventoryPage.cartBadge).toHaveText('1');
    });
  });

        test('products show correct prices',{tag:'@price'},async({inventoryPage})=>{
           await expect(inventoryPage.productPrice('Sauce Labs Backpack')).toHaveText('$29.99');
           await expect(inventoryPage.productPrice('Sauce Labs Bike Light')).toHaveText('$9.99');
        });

        

});
