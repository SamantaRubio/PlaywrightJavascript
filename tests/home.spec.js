// @ts-check
import { test, expect } from '../src/fixtures/test-fixtures.js';

test.describe('Home page', () => {
  test('TC-001 - Load home page @home @smoke @ui', async ({ homePage }) => {
    await homePage.open();

    await expect(homePage.navbarBrand).toBeVisible();
    await expect(homePage.productCards.first()).toBeVisible();
    await expect(homePage.categoriesContainer).toBeVisible();
    await expect(homePage.cartLink).toBeVisible();
    expect(await homePage.productCards.count()).toBeGreaterThan(0);
  });

  test('TC-002 - Navigate to home from navbar @navigation @home @regression', async ({
    cartPage,
    homePage,
  }) => {
    await cartPage.open();
    await expect(cartPage.cartTable).toBeVisible();

    await homePage.goToHome();

    await homePage.waitForCatalog();
    await expect(homePage.productCards.first()).toBeVisible();
    await expect(homePage.categoriesContainer).toBeVisible();
  });

  test('TC-034 - Carousel next button @home @carousel @ui', async ({ homePage }) => {
    await homePage.open();
    await expect(homePage.carousel).toBeVisible();

    await homePage.clickCarouselNext();

    await expect(homePage.carouselActiveSlide).toHaveCount(1);
    await expect(homePage.carouselActiveSlide).toBeVisible();
    await expect(homePage.carousel).toBeVisible();
  });

  test('TC-035 - Carousel previous button @home @carousel @ui', async ({ homePage }) => {
    await homePage.open();
    await expect(homePage.carousel).toBeVisible();

    await homePage.clickCarouselNext();
    await homePage.clickCarouselPrevious();

    await expect(homePage.carouselActiveSlide).toHaveCount(1);
    await expect(homePage.carouselActiveSlide).toBeVisible();
    await expect(homePage.carousel).toBeVisible();
  });

  test('TC-036 - Product card displays required information @catalog @ui @validation', async ({
    homePage,
  }) => {
    await homePage.open();

    const firstCard = homePage.productCards.first();
    await expect(firstCard.locator('img')).toBeVisible();
    await expect(firstCard.locator('.card-title a')).toBeVisible();
    await expect(firstCard.locator('h5')).toBeVisible();
    await expect(firstCard.locator('.card-text')).not.toHaveText('');
  });
});
