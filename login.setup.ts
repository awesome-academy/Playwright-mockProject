import { chromium } from '@playwright/test';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  await page.fill('input[name="username"]', 'NhiTTT');
  await page.fill('input[name="password"]', 'Bb@123456');
  await page.click('input[value="Log In"]');

  await page.waitForURL(/overview/);

  await page.context().storageState({ path: 'auth.json' });

  await browser.close();

  console.log("auth.json created!");
})();