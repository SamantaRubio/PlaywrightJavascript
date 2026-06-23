// @ts-check
import { test, expect } from '../src/fixtures/test-fixtures.js';

test.describe('Product details', () => {
  test('TC-008 - Open product details page @product @details @smoke', async ({
    homePage,
    productPage,
  }) => {
    await homePage.open();
    const name = await homePage.openFirstProduct();

    await productPage.waitForLoaded();
    await expect(productPage.title).toHaveText(name);
    await expect(productPage.price).toBeVisible();
    await expect(productPage.description).toBeVisible();
    await expect(productPage.addToCartButton).toBeVisible();
  });

  test('TC-009 - Product details show image @product @ui @regression', async ({
    homePage,
    productPage,
  }) => {
    await homePage.open();
    await homePage.openFirstProduct();
    await productPage.waitForLoaded();

    await expect(productPage.image).toBeVisible();

    const src = await productPage.image.getAttribute('src');
    expect(src, 'image should have a source').toBeTruthy();

    // The image is actually rendered (not broken).
    const naturalWidth = await productPage.image.evaluate(
      (img) => /** @type {HTMLImageElement} */ (img).naturalWidth
    );
    expect(naturalWidth).toBeGreaterThan(0);
  });

  test('TC-010 - Add product to cart from details page @cart @product @smoke @positive', async ({
    homePage,
    productPage,
    cartPage,
  }) => {
    await homePage.open();
    const name = await homePage.openFirstProduct();
    await productPage.waitForLoaded();

    const alertText = await productPage.addToCart();
    expect(alertText).toContain('Product added');

    await cartPage.open();
    await cartPage.waitForRows();
    expect(await cartPage.getItemNames()).toContain(name);
  });
});
