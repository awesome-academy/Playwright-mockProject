import { test as setup, expect } from '@playwright/test';

const authFile = 'auth.json';

setup('Đăng nhập và lưu trạng thái', async ({ page }) => {
  console.log('Chạy setup: Đăng nhập để tạo auth.json...');
  await page.goto('https://buggy.justtestit.org/');
  await page.locator('input[name="login"]').fill('hoaly');
  await page.locator('input[name="password"]').fill('Aa@12345'); 
  await page.locator('button[type="submit"]').click();
  await expect(page.locator('span.nav-link.disabled')).toContainText('Hi,');
  console.log('Đăng nhập thành công. Đang lưu trạng thái...');
  await page.context().storageState({ path: authFile });
  console.log(`Đã lưu trạng thái đăng nhập vào file ${authFile}`);
});
