// @ts-check

/**
 * Reusable, page-object-driven flows shared by multiple specs.
 * Keeping these here avoids duplicating multi-step setup in every test.
 */

/**
 * Opens the home page, opens a product and adds it to the cart.
 *
 * @param {import('../pages/HomePage.js').HomePage} homePage
 * @param {import('../pages/ProductPage.js').ProductPage} productPage
 * @param {string} [productName] specific product to add; defaults to the first
 * @returns {Promise<string>} the name of the product added
 */
export async function addProductToCart(homePage, productPage, productName) {
  await homePage.open();
  const name = productName
    ? (await homePage.openProductByName(productName), productName)
    : await homePage.openFirstProduct();

  await productPage.waitForLoaded();
  const alertText = await productPage.addToCart();
  if (!alertText.includes('Product added')) {
    throw new Error(`Unexpected add-to-cart alert: "${alertText}"`);
  }
  return name;
}
