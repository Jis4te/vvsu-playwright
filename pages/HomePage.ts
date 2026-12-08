import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object главной страницы сайта вуза.
 */
export class HomePage {
  readonly page: Page;
  readonly header: Locator;
  readonly newsBlock: Locator;
  readonly footer: Locator;
  readonly searchInput: Locator;
  readonly menuButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.locator('header');
    this.newsBlock = page.locator('[class*="news"]').first();
    this.footer = page.locator('footer');
    this.searchInput = page.locator('input[type="search"], input[name="q"]').first();
    this.menuButton = page.locator('button[aria-label*="еню"], .burger').first();
  }

  async open(): Promise<void> {
    await this.page.goto('/');
    await expect(this.header).toBeVisible();
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  async openNews(): Promise<void> {
    await this.newsBlock.locator('a').first().click();
  }

  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
    await this.searchInput.press('Enter');
  }

  async footerLinks(): Promise<Locator> {
    return this.footer.locator('a');
  }
}
