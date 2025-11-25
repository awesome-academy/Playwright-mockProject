import { test as base } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { BillPaymentServicePage } from '../pages/BillPaymentServicePage';
import { LoginPage } from '../pages/LoginPage';
import { AccountOverviewPage } from '../pages/AccountOverviewPage';

type TestFixtures = {
  registerPage: RegisterPage;
  billPaymentPage: BillPaymentServicePage;
  loginPage: LoginPage;
  accountOverviewPage: AccountOverviewPage;
};

/**
 * Extend base test with custom fixtures
 */
export const test = base.extend<TestFixtures>({

  registerPage: async ({ page }, use) => {
    const registerPage = new RegisterPage(page);
    await use(registerPage);
  },

  billPaymentPage: async ({ page }, use) => {
    const billPaymentPage = new BillPaymentServicePage(page);
    await use(billPaymentPage);
  },

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  accountOverviewPage: async ({ page }, use) => {
    const accountOverviewPage = new AccountOverviewPage(page);
    await use(accountOverviewPage);
  }
});

export { expect } from '@playwright/test';