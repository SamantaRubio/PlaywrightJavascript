// @ts-check
import { test, expect } from '../src/fixtures/test-fixtures.js';
import { contactData } from '../src/utils/test-data.js';

test.describe('Contact form', () => {
  test('TC-029 - Open contact modal @contact @modal @smoke', async ({ homePage, contactModal }) => {
    await homePage.open();
    await homePage.openContactModal();
    await contactModal.waitForOpen();

    await expect(contactModal.title).toBeVisible();
    await expect(contactModal.emailInput).toBeVisible();
    await expect(contactModal.nameInput).toBeVisible();
    await expect(contactModal.messageInput).toBeVisible();
    await expect(contactModal.sendButton).toBeVisible();
  });

  test('TC-030 - Send contact message successfully @contact @positive @regression', async ({
    homePage,
    contactModal,
  }) => {
    await homePage.open();
    await homePage.openContactModal();
    await contactModal.waitForOpen();

    await contactModal.fillForm(contactData);
    const alertText = await contactModal.send();

    expect(alertText).toMatch(/Thanks for the message/i);
  });

  test('TC-031 - Contact form with empty fields @contact @validation @negative', async ({
    homePage,
    contactModal,
  }) => {
    await homePage.open();
    await homePage.openContactModal();
    await contactModal.waitForOpen();

    // Demoblaze does not enforce client-side validation here; it still responds
    // with the "thanks" alert. The key expectation is graceful handling — an
    // alert appears and the app stays stable.
    const alertText = await contactModal.send();

    expect(alertText.length).toBeGreaterThan(0);
    await expect(homePage.navbarBrand).toBeVisible();
  });
});
