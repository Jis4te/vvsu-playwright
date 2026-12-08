import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object страницы результатов поиска по сайту.
 */
export class SearchPage {
  readonly page: Page;
  readonly results: Locator;
  readonly emptyMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.results = page.locator('[class*="search-result"], .search-item, li.result');
    this.emptyMessage = page.locator('text=/ничего не найдено|нет результатов/i');
  }

  async expectResultsFor(query: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp('search|poisk', 'i'));
    await expect(this.page.locator('body')).toContainText(query, { timeout: 5000 });
  }

  async countResults(): Promise<number> {
    return this.results.count();
  }
}
