import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  /* cho phép các test chạy song song để tăng tốc độ */
  forbidOnly: !!process.env.CI,
  /* chạy trên CI: fail khi có test.only */
  retries: process.env.CI ? 2 : 0,
  /* chạy CI thì retry test fail tối đa 2 lần */
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  // tạo report HTML sau khi chạy test
  use: {
    trace: "on-first-retry", //ghi lại trace khi test fail và retry
    // trace:"retain-on-failure", //giữ lại khi thất bại
    headless: true,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },

    // {
    //   name: "firefox",
    //   use: { ...devices["Desktop Firefox"] },
    // },

    // {
    //   name: "webkit",
    //   use: { ...devices["Desktop Safari"] },
    // },
  ],
});
