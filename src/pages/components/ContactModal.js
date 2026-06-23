// @ts-check
import { BasePage } from '../BasePage.js';

/** Contact modal (#exampleModal). Sending shows a native alert. */
export class ContactModal extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);

    this.modal = page.locator('#exampleModal');
    this.title = page.locator('#exampleModalLabel');
    this.emailInput = page.locator('#recipient-email');
    this.nameInput = page.locator('#recipient-name');
    this.messageInput = page.locator('#message-text');
    this.sendButton = this.modal.getByRole('button', { name: 'Send message' });
    this.closeButton = this.modal.locator('.modal-footer button.btn-secondary');
  }

  async waitForOpen() {
    await this.modal.waitFor({ state: 'visible' });
    await this.emailInput.waitFor({ state: 'visible' });
  }

  /**
   * @param {{email?: string, name?: string, message?: string}} data
   */
  async fillForm({ email, name, message } = {}) {
    if (email !== undefined) await this.emailInput.fill(email);
    if (name !== undefined) await this.nameInput.fill(name);
    if (message !== undefined) await this.messageInput.fill(message);
  }

  /**
   * Clicks Send message and returns the resulting native alert text.
   * @returns {Promise<string>}
   */
  async send() {
    return this.captureDialog(async () => {
      await this.sendButton.click();
    });
  }
}
