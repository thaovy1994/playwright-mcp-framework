import { expect, test } from "@playwright/test";
import { BasePage } from "../pages/basePage";
import { ZaloPage } from "../pages/zaloPage";

test("Click Zalo button opens Zalo page in new tab", async ({
  page,
  context,
}) => {
  const homePage = new BasePage(page);
  const zaloPage = new ZaloPage(page);

  await homePage.navigate("https://hadibeauty.com");

  const newZaloPage = await zaloPage.clickZalo(context);

  await expect(newZaloPage).toHaveURL(/zalo/);
});
