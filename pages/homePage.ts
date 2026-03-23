import { BrowserContext, Page, expect } from "@playwright/test";

export class HomePage {
  constructor(protected page: Page) {}

  carousel = () =>
    this.page.locator('[aria-roledescription="carousel"]').nth(0);
  nextButton = () =>
    this.page
      .locator('[aria-roledescription="carousel"]')
      .nth(0)
      .locator("button.-right-0");
  prevButton = () =>
    this.page
      .locator('[aria-roledescription="carousel"]')
      .nth(0)
      .locator("button.-left-0");
  header = () => this.page.locator("header");
  clickableElements = () => this.page.locator("a, button");
  zaloButton = () => this.page.locator('a[href*="zalo.me"]');

  async goto() {
    await this.page.goto("https://hadibeauty.com/home");
  }

  async clickNextCarousel() {
    await this.nextButton().click();
  }

  async clickPrevCarousel() {
    await this.prevButton().click();
  }

  async scrollPage() {
    await this.page.mouse.wheel(0, 1000);
  }

  async verifyHeaderSticky() {
    const position = await this.header().evaluate(
      (el) => window.getComputedStyle(el).position,
    );
    expect(position).toBe("sticky");
  }

  async verifyClickableElements() {
    const count = await this.clickableElements().count();

    for (let i = 0; i < count; i++) {
      const cursor = await this.clickableElements()
        .nth(i)
        .evaluate((el) => window.getComputedStyle(el).cursor);

      expect(cursor).toBe("pointer");
    }
  }

  async clickZalo(context: BrowserContext) {
    const zalo = this.zaloButton();
    await zalo.waitFor({ state: "visible", timeout: 10000 });
    const [newPage] = await Promise.all([
      context.waitForEvent("page"),
      zalo.click({ timeout: 10000 }),
    ]);

    await newPage.waitForLoadState("load");
    return newPage;
  }
}
