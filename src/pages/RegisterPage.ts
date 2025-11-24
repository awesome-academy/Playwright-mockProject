import { Page, Locator, expect } from "@playwright/test";
import { HeadPage } from "./HeadPage";

/**`
 * Mock Project Books Page Object
 */

export class RegisterPage extends HeadPage {
  //Elements of Register Page
  readonly gender: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly confirmPassword: Locator;
  readonly registerButton: Locator;

  constructor(page: Page) {
    super(page);
    // Khởi tạo các phần tử trong Register Page
    this.gender = page.getByRole("radio", { name: "Female" });
    this.firstName = page.getByRole("textbox", { name: "First name:" });
    this.lastName = page.getByRole("textbox", { name: "Last name:" });
    this.email = page.getByRole("textbox", { name: "Email:" });
    this.password = page.getByRole("textbox", {
      name: "Password:",
      exact: true,
    });
    this.confirmPassword = page.getByRole("textbox", {
      name: "Confirm password:",
    });
    this.registerButton = page.getByRole("button", { name: "Register" });
  }
}
