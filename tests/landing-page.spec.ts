import { expect, test } from "@playwright/test";
import { HomePage } from "../pages/homePage";

test.describe("HomePage UI", () => {
  // test("TC01 - Carousel navigation works", async ({ page }) => {
  //   const homePage = new HomePage(page);

  //   await homePage.goto();
  //   await homePage.clickNextCarousel();
  //   await homePage.clickPrevCarousel();
  // });

  // test("TC02 - Sticky header when scrolling", async ({ page }) => {
  //   const homePage = new HomePage(page);

  //   await homePage.goto();
  //   await homePage.scrollPage();
  //   await homePage.verifyHeaderSticky();
  // });

  // test("TC03 - Clickable elements show pointer cursor", async ({ page }) => {
  //   const homePage = new HomePage(page);

  //   await homePage.goto();
  //   await homePage.verifyClickableElements();
  // });

  test("Click Zalo button opens Zalo page in new tab", async ({
    page,
    context,
  }) => {
    const homePage = new HomePage(page);

    await homePage.goto();
    const newZaloPage = await homePage.clickZalo(context);
    await expect(newZaloPage).toHaveURL("https://zalo.me/hadibeauty");
  });
});
