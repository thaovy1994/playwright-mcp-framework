import { BrowserContext, Page } from "@playwright/test";

export class HomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // locator
  zaloButton = () => this.page.locator('a[href*="tel"]');

  async goto() {
    await this.page.goto("https://zalo.me/hadibeauty");
  }

  async clickZalo(context: BrowserContext) {
    const [newPage] = await Promise.all([
      context.waitForEvent("page"),
      this.zaloButton().click(),
    ]);

    await newPage.waitForLoadState();
    return newPage;
  }
}
