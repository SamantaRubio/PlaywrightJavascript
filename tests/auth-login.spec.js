// @ts-check
import { test, expect } from '../src/fixtures/test-fixtures.js';
import { credentials, uniqueUsername, defaultPassword } from '../src/utils/test-data.js';

test.describe('Authentication - Login & Logout', () => {
  test('TC-023 - Open login modal @login @auth @smoke', async ({ homePage, loginModal }) => {
    await homePage.open();
    await homePage.openLoginModal();
    await loginModal.waitForOpen();

    await expect(loginModal.title).toBeVisible();
    await expect(loginModal.usernameInput).toBeVisible();
    await expect(loginModal.passwordInput).toBeVisible();
    await expect(loginModal.loginButton).toBeVisible();
  });

  test('TC-024 - Login successfully @login @auth @smoke @positive', async ({
    homePage,
    loginModal,
  }) => {
    await homePage.open();
    await homePage.openLoginModal();
    await loginModal.waitForOpen();

    await loginModal.login(credentials.username, credentials.password);

    await expect(homePage.welcomeUser).toBeVisible();
    await expect(homePage.welcomeUser).toContainText(credentials.username);
    await expect(homePage.logoutLink).toBeVisible();
    await expect(homePage.loginLink).toBeHidden();
  });

  test('TC-025 - Login with invalid password @login @auth @negative', async ({
    homePage,
    loginModal,
  }) => {
    await homePage.open();
    await homePage.openLoginModal();
    await loginModal.waitForOpen();

    await loginModal.fill(credentials.username, 'WrongPassword123!');
    const alertText = await loginModal.submitExpectingAlert();

    expect(alertText).toMatch(/Wrong password/i);
    await expect(homePage.welcomeUser).toBeHidden();
  });

  test('TC-026 - Login with invalid username @login @auth @negative', async ({
    homePage,
    loginModal,
  }) => {
    await homePage.open();
    await homePage.openLoginModal();
    await loginModal.waitForOpen();

    await loginModal.fill(uniqueUsername('invalid_user'), defaultPassword);
    const alertText = await loginModal.submitExpectingAlert();

    expect(alertText).toMatch(/User does not exist/i);
    await expect(homePage.loginLink).toBeVisible();
  });

  test('TC-027 - Login with empty fields @login @auth @validation @negative', async ({
    homePage,
    loginModal,
  }) => {
    await homePage.open();
    await homePage.openLoginModal();
    await loginModal.waitForOpen();

    await loginModal.fill('', '');
    const alertText = await loginModal.submitExpectingAlert();

    expect(alertText).toMatch(/fill out Username and Password/i);
    await expect(homePage.welcomeUser).toBeHidden();
  });

  test('TC-028 - Logout successfully @logout @auth @smoke', async ({ homePage, loginModal }) => {
    await homePage.open();
    await homePage.openLoginModal();
    await loginModal.waitForOpen();
    await loginModal.login(credentials.username, credentials.password);
    await expect(homePage.welcomeUser).toBeVisible();

    await homePage.logout();

    await expect(homePage.loginLink).toBeVisible();
    await expect(homePage.signUpLink).toBeVisible();
    await expect(homePage.welcomeUser).toBeHidden();
  });
});
