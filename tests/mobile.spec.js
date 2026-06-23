// @ts-check
import { test, expect } from '../src/fixtures/test-fixtures.js';
import { devices } from '@playwright/test';

// TC-040 runs under a mobile device profile. `test.use` must be top-level
// (not inside describe) because the device sets a browser type.
test.use({ ...devices['Pixel 5'] });

test('TC-040 - Responsive home page on mobile @mobile @responsive @home @ui', async ({
  homePage,
  productPage,
}) => {
  await homePage.open();

  // Navbar / brand is accessible.
  await expect(homePage.navbarBrand).toBeVisible();
  // Product cards render.
  await expect(homePage.productCards.first()).toBeVisible();
  // Categories are present and usable.
  await expect(homePage.categoryPhones).toBeVisible();

  // No significant horizontal overflow.
  const { scrollWidth, clientWidth } = await homePage.page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 5);

  // A product details page opens correctly.
  await homePage.openFirstProduct();
  await productPage.waitForLoaded();
  await expect(productPage.title).toBeVisible();
});
