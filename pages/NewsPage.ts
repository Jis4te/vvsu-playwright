import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object страницы новости.
 */
export class NewsPage {
  readonly page: Page;
  readonly title: Locator;
  readonly date: Locator;
  readonly body: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('h1').first();
    this.date = page.locator('time, [class*="date"]').first();
    this.body = page.locator('article, [class*="content"]').first();
  }

  async expectOpened(): Promise<void> {
    await expect(this.page).toHaveURL(/news/i);
    await expect(this.title).toBeVisible();
  }

  async getDateText(): Promise<string> {
    return (await this.date.textContent())?.trim() ?? '';
  }

  async getBodyLength(): Promise<number> {
    return ((await this.body.textContent()) ?? '').length;
  }
}
