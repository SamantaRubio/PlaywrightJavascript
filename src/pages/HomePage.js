// @ts-check
import { BasePage } from './BasePage.js';

/**
 * Home page: product catalog, category filters, pagination and the carousel.
 */
export class HomePage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);

    // ── Catalog ─────────────────────────────────────────────────────
    this.productCards = page.locator('#tbodyid .card');
    this.productTitles = page.locator('#tbodyid .card .card-title a');
    this.productPrices = page.locator('#tbodyid .card h5');
    this.productDescriptions = page.locator('#tbodyid .card .card-text');
    this.productImages = page.locator('#tbodyid .card img');

    // ── Categories ──────────────────────────────────────────────────
    this.categoriesContainer = page.locator('.list-group');
    this.categoryPhones = page.getByRole('link', { name: 'Phones', exact: true });
    this.categoryLaptops = page.getByRole('link', { name: 'Laptops', exact: true });
    this.categoryMonitors = page.getByRole('link', { name: 'Monitors', exact: true });

    // ── Pagination ──────────────────────────────────────────────────
    this.nextButton = page.locator('#next2');
    this.previousButton = page.locator('#prev2');

    // ── Carousel ────────────────────────────────────────────────────
    this.carousel = page.locator('#carouselExampleIndicators');
    this.carouselActiveSlide = page.locator('.carousel-item.active');
    this.carouselNext = page.locator('.carousel-control-next');
    this.carouselPrevious = page.locator('.carousel-control-prev');
  }

  async open() {
    await this.page.goto('/index.html');
    await this.waitForCatalog();
  }

  /** Waits until at least one product card has rendered. */
  async waitForCatalog() {
    await this.productCards.first().waitFor({ state: 'visible' });
  }

  /** Returns the visible product names as an array of strings. */
  async getProductNames() {
    await this.productTitles.first().waitFor({ state: 'visible' });
    return (await this.productTitles.allTextContents()).map((t) => t.trim());
  }

  /** @param {'Phones'|'Laptops'|'Monitors'} category */
  async filterByCategory(category) {
    const map = {
      Phones: this.categoryPhones,
      Laptops: this.categoryLaptops,
      Monitors: this.categoryMonitors,
    };
    // The category click fires an AJAX /bycat request that empties and rebuilds
    // the grid. Capture the current names first so we can wait until the grid
    // has actually been replaced (avoids reading the unfiltered list).
    const before = await this.getProductNames();
    await Promise.all([
      this.page.waitForResponse((r) => r.url().includes('/bycat')),
      map[category].click(),
    ]);
    await this.waitForGridToChangeFrom(before);
  }

  /**
   * Waits until the catalog grid no longer matches a previous set of names
   * (and has rendered at least one product).
   * @param {string[]} previousNames
   */
  async waitForGridToChangeFrom(previousNames) {
    await this.page.waitForFunction(
      (prev) => {
        const names = Array.from(
          document.querySelectorAll('#tbodyid .card .card-title a')
        ).map((a) => (a.textContent || '').trim());
        return names.length > 0 && names.join('|') !== prev;
      },
      previousNames.join('|'),
      { timeout: 15_000 }
    );
  }

  /** Opens a product details page by its visible title. */
  async openProductByName(name) {
    await this.productTitles.filter({ hasText: name }).first().click();
  }

  /** Opens the first product in the grid and returns its name. */
  async openFirstProduct() {
    await this.productTitles.first().waitFor({ state: 'visible' });
    const name = (await this.productTitles.first().textContent())?.trim() ?? '';
    await this.productTitles.first().click();
    return name;
  }

  async goToNextPage() {
    await this.nextButton.click();
  }

  async goToPreviousPage() {
    await this.previousButton.click();
  }

  async clickCarouselNext() {
    await this.carouselNext.click();
  }

  async clickCarouselPrevious() {
    await this.carouselPrevious.click();
  }
}
