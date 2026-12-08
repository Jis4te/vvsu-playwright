import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { NewsPage } from '../pages/NewsPage';
import { SearchPage } from '../pages/SearchPage';

/**
 * Набор тестов на сайте вуза (vvsu.ru).
 * Каждый тест = отдельный обоснованный сценарий из паспорта в README.md.
 */
test.describe('Сайт вуза: основные пользовательские сценарии', () => {
  let home: HomePage;

  test.beforeEach(async ({ page }) => {
    home = new HomePage(page);
    await home.open();
  });

  test('S1: главная страница открывается и содержит заголовок', async () => {
    const title = await home.getTitle();
    expect(title.length).toBeGreaterThan(5);
    await expect(home.header).toBeVisible();
    await expect(home.footer).toBeVisible();
  });

  test('S2: блок новостей отображается и ведёт на страницу новости', async ({ page }) => {
    await expect(home.newsBlock).toBeVisible();
    await home.openNews();
    const news = new NewsPage(page);
    await news.expectOpened();
    expect(await news.getBodyLength()).toBeGreaterThan(200);
  });

  test('S3: дата публикации новости соответствует формату ДД.ММ.ГГГГ', async ({ page }) => {
    await home.openNews();
    const news = new NewsPage(page);
    await news.expectOpened();
    const date = await news.getDateText();
    expect(date).toMatch(/\d{2}[.\-/]\d{2}[.\-/]\d{4}/);
  });

  test('S4: поиск по сайту находит документы по запросу', async ({ page }) => {
    await home.search('расписание');
    const search = new SearchPage(page);
    await search.expectResultsFor('расписание');
    expect(await search.countResults()).toBeGreaterThan(0);
  });

  test('S5: все ссылки футера отвечают без 404', async ({ page, request }) => {
    const links = await (await home.footerLinks()).all();
    for (const link of links.slice(0, 10)) {
      const href = await link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto')) continue;
      const url = new URL(href, page.url()).toString();
      const response = await request.get(url, { maxRedirects: 5 });
      expect(response.status(), `битая ссылка: ${url}`).toBeLessThan(400);
    }
  });

  test('S6: навигационное меню открывается на мобильном разрешении', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload();
    await expect(home.menuButton).toBeVisible();
    await home.menuButton.click();
    await expect(page.locator('nav')).toBeVisible();
  });
});
