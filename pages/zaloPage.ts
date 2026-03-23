import { Page } from "@playwright/test";

export class ZaloPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }
}
