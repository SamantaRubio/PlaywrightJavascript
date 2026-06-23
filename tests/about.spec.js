// @ts-check
import { test, expect } from '../src/fixtures/test-fixtures.js';

test.describe('About us', () => {
  test('TC-032 - Open about us modal @about @modal @ui', async ({ homePage, aboutModal }) => {
    await homePage.open();
    await homePage.openAboutUsModal();
    await aboutModal.waitForOpen();

    await expect(aboutModal.title).toBeVisible();
    await expect(aboutModal.body).toBeVisible();
    await expect(aboutModal.closeButton).toBeVisible();
  });

  test('TC-033 - Close about us modal @about @modal @ui', async ({ homePage, aboutModal }) => {
    await homePage.open();
    await homePage.openAboutUsModal();
    await aboutModal.waitForOpen();

    await aboutModal.close();

    await expect(aboutModal.modal).toBeHidden();
    await expect(homePage.productCards.first()).toBeVisible();
  });
});
