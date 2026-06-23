// @ts-check
import { BasePage } from './BasePage.js';
import { PlaceOrderModal } from './components/PlaceOrderModal.js';

/**
 * Cart page (cart.html): the product table, total and "Place Order" entry
 * point into the checkout modal.
 */
export class CartPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);

    this.cartTable = page.locator('.table');
    this.rows = page.locator('#tbodyid tr');
    this.rowTitles = page.locator('#tbodyid tr td:nth-child(2)');
    this.rowPrices = page.locator('#tbodyid tr td:nth-child(3)');
    this.totalPrice = page.locator('#totalp');
    this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });

    /** The checkout modal opened from this page. */
    this.placeOrderModal = new PlaceOrderModal(page);
  }

  async open() {
    await this.page.goto('/cart.html');
    await this.cartTable.waitFor({ state: 'visible' });
  }

  /** Waits until the cart has at least one product row. */
  async waitForRows() {
    await this.rows.first().waitFor({ state: 'visible' });
  }

  async getItemCount() {
    return this.rows.count();
  }

  /** Returns the product names currently in the cart. */
  async getItemNames() {
    return (await this.rowTitles.allTextContents()).map((t) => t.trim());
  }

  async getTotal() {
    return (await this.totalPrice.textContent())?.trim() ?? '';
  }

  /** Removes a product from the cart by its name and waits for the row to go. */
  async deleteItem(name) {
    const row = this.rows.filter({ hasText: name });
    await row.getByRole('link', { name: 'Delete' }).click();
    await row.waitFor({ state: 'detached' });
  }

  /** Opens the Place Order (checkout) modal. */
  async openPlaceOrder() {
    await this.placeOrderButton.click();
    await this.placeOrderModal.waitForOpen();
    return this.placeOrderModal;
  }
}
