import {type Locator, type Page} from '@playwright/test';   
import { BasePage } from './base.page';

export class InventoryPage extends BasePage{
  // readonly: page, title, sortDropdown, cartBadge
  
  readonly sortDropdown: Locator;
  readonly productNames: Locator;

  constructor(page: Page) {
    // LoginPage laage: this.____ = page.locator('...')
    super(page);
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.productNames = page.locator('[data-test="inventory-item-name"]');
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