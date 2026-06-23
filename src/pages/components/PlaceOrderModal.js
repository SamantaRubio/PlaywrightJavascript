// @ts-check
import { BasePage } from '../BasePage.js';

/**
 * Place Order / checkout modal (#orderModal) and the SweetAlert confirmation
 * shown after a successful purchase.
 */
export class PlaceOrderModal extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);

    this.modal = page.locator('#orderModal');
    this.title = page.locator('#orderModalLabel');
    this.nameInput = page.locator('#name');
    this.countryInput = page.locator('#country');
    this.cityInput = page.locator('#city');
    this.cardInput = page.locator('#card');
    this.monthInput = page.locator('#month');
    this.yearInput = page.locator('#year');
    this.purchaseButton = page.getByRole('button', { name: 'Purchase' });
    this.closeButton = this.modal.locator('.modal-footer button.btn-secondary');

    // SweetAlert confirmation shown after a successful purchase.
    this.confirmation = page.locator('.sweet-alert');
    this.confirmationTitle = page.locator('.sweet-alert h2');
    this.confirmationDetails = page.locator('.sweet-alert .lead');
    this.confirmationOkButton = page.locator('.sweet-alert button.confirm');
  }

  async waitForOpen() {
    await this.modal.waitFor({ state: 'visible' });
    await this.nameInput.waitFor({ state: 'visible' });
  }

  async isOpen() {
    return this.modal.isVisible();
  }

  /**
   * Fills the order form.
   * @param {{name?: string, country?: string, city?: string,
   *          creditCard?: string, month?: string, year?: string}} data
   */
  async fillForm({ name, country, city, creditCard, month, year } = {}) {
    if (name !== undefined) await this.nameInput.fill(name);
    if (country !== undefined) await this.countryInput.fill(country);
    if (city !== undefined) await this.cityInput.fill(city);
    if (creditCard !== undefined) await this.cardInput.fill(creditCard);
    if (month !== undefined) await this.monthInput.fill(month);
    if (year !== undefined) await this.yearInput.fill(year);
  }

  /** Clicks Purchase. The success path renders a SweetAlert (no native dialog). */
  async purchase() {
    await this.purchaseButton.click();
  }

  /**
   * Clicks Purchase when a validation failure is expected (Demoblaze fires a
   * native alert when required fields are missing).
   * @returns {Promise<string>} the alert message
   */
  async purchaseExpectingAlert() {
    return this.captureDialog(async () => {
      await this.purchaseButton.click();
    });
  }

  async close() {
    await this.closeButton.click();
    await this.modal.waitFor({ state: 'hidden' });
  }

  async confirmPurchase() {
    await this.confirmationOkButton.click();
    await this.confirmation.waitFor({ state: 'hidden' });
  }
}
