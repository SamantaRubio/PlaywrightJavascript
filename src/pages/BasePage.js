// @ts-check

/**
 * BasePage holds functionality shared by every page:
 *  - the navbar (present on all screens)
 *  - a helper to capture native JS dialogs (alert/confirm), which Demoblaze
 *    uses heavily for sign-up, login, contact and "add to cart" feedback.
 */
export class BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;

    // ── Navbar (shared across the whole app) ──────────────────────────
    this.navbarBrand = page.locator('#nava');
    this.homeLink = page.locator('.navbar-nav .nav-item a', { hasText: 'Home' });
    this.cartLink = page.locator('#cartur');
    this.loginLink = page.locator('#login2');
    this.signUpLink = page.locator('#signin2');
    this.logoutLink = page.locator('#logout2');
    this.contactLink = page.locator('a[data-target="#exampleModal"]');
    this.aboutUsLink = page.locator('a[data-target="#videoModal"]');
    this.welcomeUser = page.locator('#nameofuser');
  }

  /**
   * Runs an action that triggers a native dialog (alert), returning its
   * message and accepting it. Demoblaze fires alerts for many flows.
   *
   * The dialog is accepted BEFORE awaiting the action. This matters because
   * some Demoblaze alerts fire *synchronously* inside the click handler (e.g.
   * empty-field validation, contact "send"), which blocks the click until the
   * dialog is dismissed. Awaiting the click first would deadlock.
   *
   * @param {() => Promise<void>} action
   * @returns {Promise<string>} the dialog message
   */
  async captureDialog(action) {
    const dialogPromise = this.page.waitForEvent('dialog');
    const actionPromise = Promise.resolve().then(action);
    try {
      const dialog = await dialogPromise;
      const message = dialog.message();
      await dialog.accept();
      return message;
    } finally {
      // Let the (possibly blocked) action settle without masking dialog errors.
      await actionPromise.catch(() => {});
    }
  }

  // ── Shared navbar navigation ────────────────────────────────────────
  async goToCart() {
    await this.cartLink.click();
  }

  async goToHome() {
    await this.homeLink.click();
  }

  async openLoginModal() {
    await this.loginLink.click();
  }

  async openSignUpModal() {
    await this.signUpLink.click();
  }

  async openContactModal() {
    await this.contactLink.click();
  }

  async openAboutUsModal() {
    await this.aboutUsLink.click();
  }

  async logout() {
    await this.logoutLink.click();
  }
}
