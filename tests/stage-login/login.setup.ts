import { expect, test as setup } from "@playwright/test";
import fs from "fs";
import path from "path";

const authFile = "playwright/.auth/user.json";

setup("authenticate", async ({ page }) => {
  // Tạo thư mục auth nếu chưa có
  const authDir = path.dirname(authFile);
  if (!fs.existsSync(authDir)) {
    fs.mkdirSync(authDir, { recursive: true });
    console.log("📁 Created auth directory");
  }

  // Truy cập trang login
  await page.goto("https://demowebshop.tricentis.com/");
  console.log("✅ Navigated to Top page");
  //Thực hiện đăng nhập

  await page.getByRole("link", { name: "Log in" }).click();
  const email = page.getByRole("textbox", { name: "Email:" });
  const password = page.getByRole("textbox", { name: "Password:" });
  const buttonLogin = page.getByRole("button", { name: "Log in" });
  await email.fill("tra1@gmail.com");
  await password.fill("Aa@123456");
  await buttonLogin.click();

  // Đợi Toppage load
  await page.waitForURL(/tricentis.com/);
  console.log("✅ Page loaded successfully");
  // Verify đăng ký thành công
  await expect(page.getByText("Welcome to our store")).toBeVisible();

  // Lưu trạng thái vào file auth.json
  await page.context().storageState({ path: authFile });
  console.log("💾 Auth state saved to:", authFile);

  // Verify file được tạo
  if (fs.existsSync(authFile)) {
    console.log("✅ Auth file created successfully!");
  }
});
