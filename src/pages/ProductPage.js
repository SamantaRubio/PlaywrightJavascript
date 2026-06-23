// @ts-check
import { BasePage } from './BasePage.js';

/**
 * Product details page (prod.html): title, price, description, image and the
 * "Add to cart" action (which fires a native alert on success).
 */
export class ProductPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);

    this.title = page.locator('.name');
    this.price = page.locator('.price-container');
    this.description = page.locator('#more-information p').first();
    this.image = page.locator('#imgp img, .item.active img').first();
    this.addToCartButton = page.getByRole('link', { name: 'Add to cart' });
  }

  /** Waits for the details page to be ready. */
  async waitForLoaded() {
    await this.title.waitFor({ state: 'visible' });
    await this.addToCartButton.waitFor({ state: 'visible' });
  }

  async getTitle() {
    return (await this.title.textContent())?.trim() ?? '';
  }

  /**
   * Clicks "Add to cart" and returns the confirmation alert text.
   * @returns {Promise<string>}
   */
  async addToCart() {
    return this.captureDialog(async () => {
      await this.addToCartButton.click();
    });
  }
}
