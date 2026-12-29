import { test, expect } from '@playwright/test';
import {LoginPage} from '../pages/login.page';

test('wrong password shows error', async ({ page }) => {
  const loginPage =  new LoginPage(page);
  await loginPage.open();
  await loginPage.login('standard_user', 'wrong_password');
  await expect(loginPage.errorMessage).toContainText('Epic sadface: Username and password do not match any user in this service');
});


test('standard user can log in', async ({ page }) => {
    const loginPage =  new LoginPage(page);
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});

test('standard user can add backpack to cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

});