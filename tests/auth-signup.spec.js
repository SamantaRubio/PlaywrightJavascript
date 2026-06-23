// @ts-check
import { test, expect } from '../src/fixtures/test-fixtures.js';
import { credentials, uniqueUsername, defaultPassword } from '../src/utils/test-data.js';

test.describe('Authentication - Sign up', () => {
  test('TC-019 - Open sign up modal @signup @auth @smoke', async ({ homePage, signUpModal }) => {
    await homePage.open();
    await homePage.openSignUpModal();
    await signUpModal.waitForOpen();

    await expect(signUpModal.title).toBeVisible();
    await expect(signUpModal.usernameInput).toBeVisible();
    await expect(signUpModal.passwordInput).toBeVisible();
    await expect(signUpModal.signUpButton).toBeVisible();
  });

  test('TC-020 - Sign up new user successfully @signup @auth @positive @regression', async ({
    homePage,
    signUpModal,
  }) => {
    await homePage.open();
    await homePage.openSignUpModal();
    await signUpModal.waitForOpen();

    const alertText = await signUpModal.signUp(uniqueUsername('testuser'), defaultPassword);
    expect(alertText).toMatch(/Sign up successful/i);
  });

  test('TC-021 - Sign up with existing user @signup @auth @negative @validation', async ({
    homePage,
    signUpModal,
  }) => {
    await homePage.open();
    await homePage.openSignUpModal();
    await signUpModal.waitForOpen();

    // credentials.username is guaranteed to exist (registered in global-setup).
    const alertText = await signUpModal.signUp(credentials.username, credentials.password);
    expect(alertText).toMatch(/already exist/i);
  });

  test('TC-022 - Sign up with empty fields @signup @validation @negative', async ({
    homePage,
    signUpModal,
  }) => {
    await homePage.open();
    await homePage.openSignUpModal();
    await signUpModal.waitForOpen();

    const alertText = await signUpModal.signUp('', '');
    expect(alertText).toMatch(/fill out Username and Password/i);
    // Modal remains available for another attempt.
    await expect(signUpModal.modal).toBeVisible();
  });
});
