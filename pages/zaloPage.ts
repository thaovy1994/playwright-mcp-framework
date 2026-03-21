import { BrowserContext, Page } from "@playwright/test";

export class ZaloPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  zaloButton = () => this.page.locator('a[href*="zalo.me"]');

  async clickZalo(context: BrowserContext) {
    const [newPage] = await Promise.all([
      context.waitForEvent("page"),
      this.zaloButton().click(),
    ]);

    await newPage.waitForLoadState();
    return newPage;
  }
}
