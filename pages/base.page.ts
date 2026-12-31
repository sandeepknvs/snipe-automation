import {type Locator, type Page} from '@playwright/test';
export class BasePage{
    readonly page:Page;
    readonly title:Locator;
    readonly cartBadge:Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.title = page.getByText('Swag Labs');
        this.cartBadge = page.locator('[data-test="shopping-cart-link"]');
    }

    
}