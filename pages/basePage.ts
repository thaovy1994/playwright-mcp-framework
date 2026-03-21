import { BrowserContext, Page } from "@playwright/test";

export class BasePage {
  constructor(protected page: Page) {}

  async navigate(url: string) {
    await this.page.goto(url);
  }

  async goto(url = "https://zalo.me/hadibeauty") {
    await this.page.goto(url);
  }

  async click(locator: string) {
    await this.page.click(locator);
  }

  async fill(locator: string, text: string) {
    await this.page.fill(locator, text);
  }

  async clickZalo(context: BrowserContext) {
    const newPage = await context.newPage();
    await newPage.goto("https://zalo.me/hadibeauty");
    return newPage;
  }
}
