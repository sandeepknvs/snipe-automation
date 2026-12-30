import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';

type Pages = {                                // 1. menu: em dorukutayi
  loginPage: LoginPage;
  // inventoryPage meeru
  inventoryPage: InventoryPage;
};

export const test = base.extend<Pages>({      // 2. Playwright test + mana pages
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));           // 3. create chesi test ki ivvu
  },
  // inventoryPage meeru
  inventoryPage : async({page}, use) =>{
    await use(new InventoryPage(page));
  }
});

export { expect };