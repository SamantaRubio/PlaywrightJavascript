// @ts-check
import { test, expect } from '../src/fixtures/test-fixtures.js';
import { knownProducts } from '../src/utils/test-data.js';

test.describe('Catalog - category filters', () => {
  test('TC-003 - Filter products by Phones @catalog @category @phones @regression', async ({
    homePage,
  }) => {
    await homePage.open();
    await homePage.filterByCategory('Phones');

    const names = await homePage.getProductNames();
    expect(names.length).toBeGreaterThan(0);
    expect(names).toContain(knownProducts.phones[0]);
    // No laptop / monitor products leak into the phones view.
    for (const laptop of knownProducts.laptops) {
      expect(names).not.toContain(laptop);
    }
    for (const monitor of knownProducts.monitors) {
      expect(names).not.toContain(monitor);
    }
  });

  test('TC-004 - Filter products by Laptops @catalog @category @laptops @regression', async ({
    homePage,
  }) => {
    await homePage.open();
    await homePage.filterByCategory('Laptops');

    const names = await homePage.getProductNames();
    expect(names.length).toBeGreaterThan(0);
    expect(names).toContain(knownProducts.laptops[0]);
    for (const phone of knownProducts.phones) {
      expect(names).not.toContain(phone);
    }
  });

  test('TC-005 - Filter products by Monitors @catalog @category @monitors @regression', async ({
    homePage,
  }) => {
    await homePage.open();
    await homePage.filterByCategory('Monitors');

    const names = await homePage.getProductNames();
    expect(names.length).toBeGreaterThan(0);
    expect(names).toContain(knownProducts.monitors[0]);
    for (const phone of knownProducts.phones) {
      expect(names).not.toContain(phone);
    }
    for (const laptop of knownProducts.laptops) {
      expect(names).not.toContain(laptop);
    }
  });
});

test.describe('Catalog - pagination', () => {
  test('TC-006 - Navigate product pagination next @catalog @pagination @regression', async ({
    homePage,
  }) => {
    await homePage.open();
    const initial = await homePage.getProductNames();

    await homePage.goToNextPage();

    // Wait until the product list actually changes.
    await expect
      .poll(async () => (await homePage.getProductNames()).join('|'))
      .not.toBe(initial.join('|'));

    await expect(homePage.productCards.first()).toBeVisible();
    await expect(homePage.previousButton).toBeVisible();
  });

  test('TC-007 - Navigate product pagination previous @catalog @pagination @regression', async ({
    homePage,
  }) => {
    await homePage.open();
    const initial = await homePage.getProductNames();

    await homePage.goToNextPage();
    await expect
      .poll(async () => (await homePage.getProductNames()).join('|'))
      .not.toBe(initial.join('|'));
    const nextPage = (await homePage.getProductNames()).join('|');

    // Demoblaze's pagination uses a cursor (/pagination), so "Previous" returns
    // a valid earlier set of products rather than the exact same ordering — the
    // key expectation is that we navigate back to products without errors.
    await homePage.goToPreviousPage();
    await expect
      .poll(async () => (await homePage.getProductNames()).join('|'))
      .not.toBe(nextPage);

    await expect(homePage.productCards.first()).toBeVisible();
    expect((await homePage.getProductNames()).length).toBeGreaterThan(0);
  });
});
