import {test, expect} from '../fixtures/app.fixture';
const expectedProducts = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
   'Sauce Labs Fleece Jacket',
    'Sauce Labs Onesie',
    'Test.allTheThings() T-Shirt (Red)',
  // read the other 4 from the site, in the same order
];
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
        test('shows all products',{tag:'@Products'},async({inventoryPage})=>{
            await expect(inventoryPage.productNames).toHaveText(expectedProducts);
        })
        

});
