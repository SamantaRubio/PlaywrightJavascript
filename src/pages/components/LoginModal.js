// @ts-check
import { BasePage } from '../BasePage.js';

/** Login modal (#logInModal). */
export class LoginModal extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);

    this.modal = page.locator('#logInModal');
    this.title = page.locator('#logInModalLabel');
    this.usernameInput = page.locator('#loginusername');
    this.passwordInput = page.locator('#loginpassword');
    this.loginButton = this.modal.getByRole('button', { name: 'Log in' });
    this.closeButton = this.modal.locator('.modal-footer button.btn-secondary');
  }

  async waitForOpen() {
    await this.modal.waitFor({ state: 'visible' });
    await this.usernameInput.waitFor({ state: 'visible' });
  }

  /** Fills credentials without submitting. */
  async fill(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }

  /** Submits the form. On success Demoblaze updates the navbar (no alert). */
  async submit() {
    await this.loginButton.click();
  }

  /**
   * Submits expecting a validation/error native alert (wrong password,
   * unknown user, empty fields).
   * @returns {Promise<string>}
   */
  async submitExpectingAlert() {
    return this.captureDialog(async () => {
      await this.loginButton.click();
    });
  }

  /** Convenience: fill + submit a valid login and wait for the welcome label. */
  async login(username, password) {
    await this.fill(username, password);
    await this.submit();
    await this.welcomeUser.waitFor({ state: 'visible' });
  }
}
