// @ts-check
import { test, expect } from '../src/fixtures/test-fixtures.js';
import { addProductToCart } from '../src/utils/flows.js';
import { checkoutData } from '../src/utils/test-data.js';

test.describe('Checkout', () => {
  test('TC-015 - Open place order modal @checkout @cart @smoke', async ({
    homePage,
    productPage,
    cartPage,
  }) => {
    await addProductToCart(homePage, productPage);
    await cartPage.open();
    await cartPage.waitForRows();

    const modal = await cartPage.openPlaceOrder();

    await expect(modal.title).toBeVisible();
    await expect(modal.nameInput).toBeVisible();
    await expect(modal.countryInput).toBeVisible();
    await expect(modal.cityInput).toBeVisible();
    await expect(modal.cardInput).toBeVisible();
    await expect(modal.purchaseButton).toBeVisible();
  });

  test('TC-016 - Complete purchase successfully @checkout @purchase @e2e @smoke', async ({
    homePage,
    productPage,
    cartPage,
  }) => {
    await addProductToCart(homePage, productPage);
    await cartPage.open();
    await cartPage.waitForRows();

    const modal = await cartPage.openPlaceOrder();
    await modal.fillForm(checkoutData);
    await modal.purchase();

    await expect(modal.confirmation).toBeVisible();
    await expect(modal.confirmationTitle).toHaveText(/Thank you for your purchase/i);
    await expect(modal.confirmationDetails).not.toHaveText('');
    await expect(modal.confirmationOkButton).toBeVisible();
  });

  test('TC-017 - Purchase with empty required fields @checkout @validation @negative', async ({
    homePage,
    productPage,
    cartPage,
  }) => {
    await addProductToCart(homePage, productPage);
    await cartPage.open();
    await cartPage.waitForRows();

    const modal = await cartPage.openPlaceOrder();
    const alertText = await modal.purchaseExpectingAlert();

    expect(alertText).toMatch(/fill out Name and Creditcard/i);
    await expect(modal.confirmation).toBeHidden();
    await expect(modal.modal).toBeVisible();
  });

  test('TC-018 - Close place order modal @checkout @modal @ui', async ({
    homePage,
    productPage,
    cartPage,
  }) => {
    const name = await addProductToCart(homePage, productPage);
    await cartPage.open();
    await cartPage.waitForRows();

    const modal = await cartPage.openPlaceOrder();
    await modal.close();

    await expect(modal.modal).toBeHidden();
    await expect(cartPage.cartTable).toBeVisible();
    expect(await cartPage.getItemNames()).toContain(name);
  });

  test('TC-039 - Purchase confirmation can be closed @checkout @purchase @ui', async ({
    homePage,
    productPage,
    cartPage,
  }) => {
    await addProductToCart(homePage, productPage);
    await cartPage.open();
    await cartPage.waitForRows();

    const modal = await cartPage.openPlaceOrder();
    await modal.fillForm(checkoutData);
    await modal.purchase();
    await expect(modal.confirmation).toBeVisible();

    await modal.confirmPurchase();

    await expect(modal.confirmation).toBeHidden();
    // Back on the store; the navbar remains usable.
    await expect(cartPage.navbarBrand).toBeVisible();
  });
});
