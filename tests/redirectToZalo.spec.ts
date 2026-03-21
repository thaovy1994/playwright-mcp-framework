import { expect, test } from "@playwright/test";
import { BasePage } from "../pages/basePage";

test("Click Zalo button opens Zalo page in new tab", async ({
  page,
  context,
}) => {
  const homePage = new BasePage(page);

  await homePage.goto();

  const zaloPage = await homePage.clickZalo(context);

  await expect(zaloPage).toHaveURL(/zalo/);
});
