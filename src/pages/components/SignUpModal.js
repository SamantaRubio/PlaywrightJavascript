// @ts-check
import { BasePage } from '../BasePage.js';

/** Sign up modal (#signInModal). All sign-up outcomes show a native alert. */
export class SignUpModal extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);

    this.modal = page.locator('#signInModal');
    this.title = page.locator('#signInModalLabel');
    this.usernameInput = page.locator('#sign-username');
    this.passwordInput = page.locator('#sign-password');
    this.signUpButton = this.modal.getByRole('button', { name: 'Sign up' });
    this.closeButton = this.modal.locator('.modal-footer button.btn-secondary');
  }

  async waitForOpen() {
    await this.modal.waitFor({ state: 'visible' });
    await this.usernameInput.waitFor({ state: 'visible' });
  }

  async fill(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }

  /**
   * Submits the form and returns the resulting native alert message
   * (success, "user already exist" or "please fill out…").
   * @returns {Promise<string>}
   */
  async submit() {
    return this.captureDialog(async () => {
      await this.signUpButton.click();
    });
  }

  /** Convenience: fill + submit, returning the alert message. */
  async signUp(username, password) {
    await this.fill(username, password);
    return this.submit();
  }
}
