import { test, expect } from "@playwright/test";
import TestData from "../src/data/testData";
import { RegisterPage } from "../src/pages/RegisterPage";

test.describe("Register Unsuccess", () => {
  let registerPage: RegisterPage;

  test.beforeEach(async ({ page }) => {
    //Khởi tạo
    registerPage = new RegisterPage(page);
    // Truy cập Toppage, click button Register
    await registerPage.openTopPage();
    await registerPage.openRegister();
    console.log("✅ Navigated to Register page");
  });

  test("TC01: Không nhập vào trường nào, click button Register", async ({
    page,
  }) => {
    //Thực hiện đăng ký
    await registerPage.registerButton.click();

    // Verify đăng ký thất bại
    await expect(page.getByText("First name is required.")).toBeVisible();
    await expect(page.getByText("Last name is required.")).toBeVisible();
    await expect(page.getByText("Email is required.")).toBeVisible();
    await expect(
      page.locator('span.field-validation-error[data-valmsg-for="Password"]')
    ).toHaveText("Password is required.");
    await expect(
      page.locator(
        'span.field-validation-error[data-valmsg-for="ConfirmPassword"]'
      )
    ).toHaveText("Password is required.");
  });

  test("TC02: Nhập vào Email sai định dạng", async ({ page }) => {
    //Thực hiện đăng ký
    await registerPage.gender.check();
    await registerPage.firstName.fill(TestData.testUser.invalidEmail.firstName);
    await registerPage.lastName.fill(TestData.testUser.invalidEmail.lastName);
    await registerPage.email.fill(TestData.testUser.invalidEmail.email);
    await registerPage.password.fill(TestData.testUser.invalidEmail.password);
    await registerPage.confirmPassword.fill(
      TestData.testUser.invalidEmail.confirmPassword
    );
    await registerPage.registerButton.click();

    // Verify đăng ký thất bại
    await expect(page.getByText("Wrong email")).toBeVisible();
    console.log("✅ Register unsuccess");
  });

  test("TC03: Nhập vào Password nhỏ hơn 6 ký tự", async ({ page }) => {
    //Thực hiện đăng ký
    await registerPage.gender.check();
    await registerPage.firstName.fill(
      TestData.testUser.invalidPassword.firstName
    );
    await registerPage.lastName.fill(
      TestData.testUser.invalidPassword.lastName
    );
    await registerPage.email.fill(TestData.testUser.invalidPassword.email);
    await registerPage.password.fill(
      TestData.testUser.invalidPassword.password
    );
    await registerPage.confirmPassword.fill(
      TestData.testUser.invalidPassword.confirmPassword
    );
    await registerPage.registerButton.click();

    // Verify đăng ký thất bại
    await expect(
      page.getByText("The password should have at least 6 characters.")
    ).toBeVisible();
    console.log("✅ Register unsuccess");
  });

  test("TC04: Nhập  Password và Confirm Password không khớp", async ({
    page,
  }) => {
    //Thực hiện đăng ký
    await registerPage.gender.check();
    await registerPage.firstName.fill(
      TestData.testUser.invalidPasswordNotMatch.firstName
    );
    await registerPage.lastName.fill(
      TestData.testUser.invalidPasswordNotMatch.lastName
    );
    await registerPage.email.fill(
      TestData.testUser.invalidPasswordNotMatch.email
    );
    await registerPage.password.fill(
      TestData.testUser.invalidPasswordNotMatch.password
    );
    await registerPage.confirmPassword.fill(
      TestData.testUser.invalidPasswordNotMatch.confirmPassword
    );
    await registerPage.registerButton.click();

    // Verify đăng ký thất bại
    await expect(
      page.getByText("The password and confirmation password do not match.")
    ).toBeVisible();
    console.log("✅ Register unsuccess");
  });

  test("TC05: Nhập Email đã tồn tại", async ({ page }) => {
    //Thực hiện đăng ký
    await registerPage.gender.check();
    await registerPage.firstName.fill(
      TestData.testUser.invalidEmailExist.firstName
    );
    await registerPage.lastName.fill(
      TestData.testUser.invalidEmailExist.lastName
    );
    await registerPage.email.fill(TestData.testUser.invalidEmailExist.email);
    await registerPage.password.fill(
      TestData.testUser.invalidEmailExist.password
    );
    await registerPage.confirmPassword.fill(
      TestData.testUser.invalidEmailExist.confirmPassword
    );
    await registerPage.registerButton.click();

    // Verify đăng ký thất bại
    await expect(
      page.getByText("The specified email already exists")
    ).toBeVisible();
    console.log("✅ Register unsuccess");
  });
});

test.describe("Register Success", () => {
  test("TC05: Đăng ký user thành công", async ({ page }) => {
    //Khởi tạo
    const registerPage = new RegisterPage(page);
    // Truy cập Toppage, click button Register
    await registerPage.openTopPage();
    await registerPage.openRegister();
    console.log("✅ Navigated to Register page");

    //Thực hiện đăng ký
    await registerPage.gender.check();
    await registerPage.firstName.fill(TestData.testUser.valid.firstName);
    await registerPage.lastName.fill(TestData.testUser.valid.lastName);
    await registerPage.email.fill(TestData.testUser.valid.email);
    await registerPage.password.fill(TestData.testUser.valid.password);
    await registerPage.confirmPassword.fill(
      TestData.testUser.valid.confirmPassword
    );
    await registerPage.registerButton.click();

    // Đợi trang Register thành công load
    await page.waitForURL(/registerresult\/1/);
    console.log("✅ Register Result page loaded");

    // Verify đăng ký thành công
    await expect(page.getByText("Your registration completed")).toBeVisible();
  });
});
