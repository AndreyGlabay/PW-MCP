import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('#search_query_top');
  }

  async goto() {
    await this.page.goto('http://www.automationpractice.pl/index.php');
    await this.page.waitForLoadState('networkidle');
  }

  async search(term: string) {
    await expect(this.searchInput).toBeVisible();
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
  }

  productLocator(name: string) {
    return this.page.locator('#center_column a.product-name', { hasText: name });
  }

  async expectProductVisible(name: string, timeout = 10000) {
    const product = this.productLocator(name);
    await expect(product).toBeVisible({ timeout });
  }
}
