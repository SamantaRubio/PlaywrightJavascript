// @ts-check
import { request } from '@playwright/test';
import dotenv from 'dotenv';
import { credentials } from './src/utils/test-data.js';

dotenv.config();

/**
 * Global setup.
 *
 * The login / logout tests need a user that already exists with a known
 * password. Demoblaze's frontend base64-encodes the password before sending
 * it to the API, so we mirror that here to register the user idempotently.
 * If the user already exists the API returns an "already exist" message,
 * which we simply ignore.
 *
 * Credentials come from .env locally and fall back to the defaults in
 * test-data.js, so the suite also runs out-of-the-box in CI (where .env is
 * not committed).
 */
async function globalSetup() {
  const baseApi = 'https://api.demoblaze.com';
  const { username, password } = credentials;

  const context = await request.newContext();
  try {
    const encodedPassword = Buffer.from(password).toString('base64');
    const response = await context.post(`${baseApi}/signup`, {
      data: { username, password: encodedPassword },
    });
    const body = await response.text();

    if (body.includes('already exist')) {
      console.log(`[global-setup] Test user "${username}" already exists.`);
    } else {
      console.log(`[global-setup] Test user "${username}" registered.`);
    }
  } catch (error) {
    // Don't block the whole suite if the public sandbox is briefly unavailable.
    console.warn(`[global-setup] Could not pre-register test user: ${error}`);
  } finally {
    await context.dispose();
  }
}

export default globalSetup;
