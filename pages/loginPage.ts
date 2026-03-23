import { Page } from "@playwright/test";

export class LoginPage {
  constructor(private page: Page) {}

  phoneInput = () => this.page.locator('input[name="phone"]');
  passwordInput = () => this.page.locator('input[name="password"]');
  loginButton = () => this.page.getByRole("button", { name: "ĐĂNG NHẬP" });

  //   async goto() {
  //     await this.page.goto("https://example.com/login");
  //   }

  //   async login(phoneNumber: string, password: string) {
  //     await this.page.fill(this.phoneInput(), phoneNumber);
  //     await this.page.fill(this.passwordInput(), pass);
  //     await this.page.click(this.loginBtn);
  //   }
}
