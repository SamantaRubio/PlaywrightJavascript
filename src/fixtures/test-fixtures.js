// @ts-check
import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { ProductPage } from '../pages/ProductPage.js';
import { CartPage } from '../pages/CartPage.js';
import { LoginModal } from '../pages/components/LoginModal.js';
import { SignUpModal } from '../pages/components/SignUpModal.js';
import { ContactModal } from '../pages/components/ContactModal.js';
import { AboutModal } from '../pages/components/AboutModal.js';

/**
 * Custom test fixtures: every spec gets ready-to-use page objects injected,
 * so tests never instantiate pages by hand. This keeps specs declarative and
 * focused on behaviour.
 *
 * @typedef {Object} Fixtures
 * @property {HomePage} homePage
 * @property {ProductPage} productPage
 * @property {CartPage} cartPage
 * @property {LoginModal} loginModal
 * @property {SignUpModal} signUpModal
 * @property {ContactModal} contactModal
 * @property {AboutModal} aboutModal
 */

export const test = base.extend(/** @type {import('@playwright/test').Fixtures<Fixtures>} */ ({
  // Disable CSS animations/transitions on every page. Demoblaze relies on
  // Bootstrap modal fades and a carousel; without this, clicking a control
  // while it is still animating triggers Playwright "element is not stable"
  // timeouts. This keeps the suite deterministic.
  page: async ({ page }, use) => {
    await page.addInitScript(() => {
      const css = `*, *::before, *::after {
        animation-duration: 0s !important;
        animation-delay: 0s !important;
        transition-duration: 0s !important;
        transition-delay: 0s !important;
      }
      .modal.fade .modal-dialog { transition: none !important; transform: none !important; }
      .carousel-item { transition: none !important; }`;
      const style = document.createElement('style');
      style.appendChild(document.createTextNode(css));
      (document.head || document.documentElement).appendChild(style);
    });
    await use(page);
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  loginModal: async ({ page }, use) => {
    await use(new LoginModal(page));
  },
  signUpModal: async ({ page }, use) => {
    await use(new SignUpModal(page));
  },
  contactModal: async ({ page }, use) => {
    await use(new ContactModal(page));
  },
  aboutModal: async ({ page }, use) => {
    await use(new AboutModal(page));
  },
}));

export { expect };
