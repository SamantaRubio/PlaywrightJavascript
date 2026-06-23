// @ts-check
import { BasePage } from '../BasePage.js';

/** About us modal (#videoModal). */
export class AboutModal extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);

    this.modal = page.locator('#videoModal');
    this.title = page.locator('#videoModalLabel');
    this.body = this.modal.locator('.modal-body');
    this.video = this.modal.locator('video, .vjs-tech');
    // The footer "Close" button (the header also has an "×" with aria-label Close).
    this.closeButton = this.modal.locator('.modal-footer button.btn-secondary');
  }

  async waitForOpen() {
    await this.modal.waitFor({ state: 'visible' });
  }

  async isOpen() {
    return this.modal.isVisible();
  }

  async close() {
    await this.closeButton.click();
    await this.modal.waitFor({ state: 'hidden' });
  }
}
