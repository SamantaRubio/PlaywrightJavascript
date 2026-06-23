// @ts-check
import { test, expect } from '../src/fixtures/test-fixtures.js';
import { addProductToCart } from '../src/utils/flows.js';

test.describe('Cart', () => {
  test('TC-011 - Add multiple products to cart @cart @regression @positive', async ({
    homePage,
    productPage,
    cartPage,
  }) => {
    // Add the first product.
    await homePage.open();
    const names = await homePage.getProductNames();
    const [first, second] = names;

    await addProductToCart(homePage, productPage, first);
    await addProductToCart(homePage, productPage, second);

    await cartPage.open();
    await cartPage.waitForRows();

    await expect(cartPage.rows).toHaveCount(2);
    const cartNames = await cartPage.getItemNames();
    expect(cartNames).toContain(first);
    expect(cartNames).toContain(second);
    expect(await cartPage.getTotal()).not.toBe('');
  });

  test('TC-012 - View cart page @cart @smoke @navigation', async ({ homePage, cartPage }) => {
    await homePage.open();
    await homePage.goToCart();

    await expect(cartPage.cartTable).toBeVisible();
    await expect(cartPage.placeOrderButton).toBeVisible();
    await expect(cartPage.navbarBrand).toBeVisible();
  });

  test('TC-013 - Verify product data in cart @cart @validation @regression', async ({
    homePage,
    productPage,
    cartPage,
  }) => {
    const name = await addProductToCart(homePage, productPage);

    await cartPage.open();
    await cartPage.waitForRows();

    const cartNames = await cartPage.getItemNames();
    expect(cartNames).toContain(name);
    await expect(cartPage.rowPrices.first()).not.toHaveText('');
    expect(await cartPage.getTotal()).not.toBe('');
  });

  test('TC-014 - Delete product from cart @cart @delete @regression', async ({
    homePage,
    productPage,
    cartPage,
  }) => {
    const name = await addProductToCart(homePage, productPage);

    await cartPage.open();
    await cartPage.waitForRows();
    await expect(cartPage.rows).toHaveCount(1);

    await cartPage.deleteItem(name);

    await expect(cartPage.rows).toHaveCount(0);
  });

  test('TC-037 - Cart persists after page refresh @cart @session @regression', async ({
    homePage,
    productPage,
    cartPage,
  }) => {
    const name = await addProductToCart(homePage, productPage);

    await cartPage.open();
    await cartPage.waitForRows();

    await cartPage.page.reload();
    await cartPage.waitForRows();

    expect(await cartPage.getItemNames()).toContain(name);
    expect(await cartPage.getTotal()).not.toBe('');
    await expect(cartPage.placeOrderButton).toBeVisible();
  });

  test('TC-038 - Cart is empty for new session @cart @session @regression', async ({
    homePage,
    cartPage,
  }) => {
    // Each Playwright test runs in a fresh, isolated browser context, so there
    // is no leftover storage from previous sessions.
    await homePage.open();
    await homePage.goToCart();
    await expect(cartPage.cartTable).toBeVisible();

    await expect(cartPage.rows).toHaveCount(0);
    expect(await cartPage.getTotal()).toBe('');
  });
});
