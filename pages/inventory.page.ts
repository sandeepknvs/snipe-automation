import {type Locator, type Page} from '@playwright/test';   

export class InventoryPage {
  // readonly: page, title, sortDropdown, cartBadge
  readonly page: Page;
  readonly title: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;


  constructor(page: Page) {
    // LoginPage laage: this.____ = page.locator('...')
    this.page = page;
    this.title = page.getByText('Swag Labs');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-link"]');
  }

  productCard(name: string): Locator {
    return this.page.locator('[data-test="inventory-item"]').filter({ hasText: name });
  }

  productPrice(name: string): Locator {
    // return: card lopala price locator
    return this.productCard(name).locator('[class="inventory_item_price"]');
  }

  async addToCart(name: string): Promise<void> {
    // await: card lopala button, tarvata clickawa
    await this.productCard(name).locator('[data-test^="add-to-cart"]').click();
  }
}