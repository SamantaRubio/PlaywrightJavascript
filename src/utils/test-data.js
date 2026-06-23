// @ts-check
import dotenv from 'dotenv';

dotenv.config();

/**
 * Centralised, environment-driven test data.
 * Sensitive values live in .env; non-sensitive fixtures (like known product
 * names per category) live here so specs stay declarative and readable.
 */

export const credentials = {
  username: process.env.TEST_USERNAME || 'magma_qa_demoblaze',
  password: process.env.TEST_PASSWORD || 'Password123!',
};

export const checkoutData = {
  name: process.env.CHECKOUT_NAME || 'Test User',
  country: process.env.CHECKOUT_COUNTRY || 'Mexico',
  city: process.env.CHECKOUT_CITY || 'Guadalajara',
  creditCard: process.env.CHECKOUT_CARD || '4111111111111111',
  month: process.env.CHECKOUT_MONTH || '12',
  year: process.env.CHECKOUT_YEAR || '2028',
};

export const contactData = {
  email: process.env.CONTACT_EMAIL || 'test@example.com',
  name: process.env.CONTACT_NAME || 'Test User',
  message: process.env.CONTACT_MESSAGE || 'This is a test message.',
};

/** Product catalog categories as exposed by the Demoblaze UI. */
export const categories = {
  phones: 'Phones',
  laptops: 'Laptops',
  monitors: 'Monitors',
};

/**
 * A few well-known products per category. Demoblaze's catalog is stable, so
 * these are safe anchors for "only X products are shown" assertions.
 */
export const knownProducts = {
  phones: ['Samsung galaxy s6', 'Nokia lumia 1520', 'Nexus 6'],
  laptops: ['Sony vaio i5', 'MacBook air', 'Dell i7 8gb'],
  monitors: ['Apple monitor 24', 'ASUS Full HD'],
};

/** Generates a unique username so sign-up tests never collide. */
export function uniqueUsername(prefix = 'pwuser') {
  const stamp = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  return `${prefix}_${stamp}`;
}

/** Standard password used for newly-created sign-up users. */
export const defaultPassword = 'Password123!';
