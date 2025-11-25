import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

    // Page elements
  readonly title: Locator;
  readonly userNameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // Initialize page elements
    this.title = page.locator('h2', { hasText: 'Customer Login' });
    this.userNameInput = page.locator('.input[name="username"]');
    this.passwordInput = page.locator('.input[name="password"]');
    this.loginButton = page.locator('.button[value="Log In"]');

    this.errorMessage = page.locator('.title', { hasText: 'Error!' });
  }

  // Navigation methods
    async goto() {
        await this.page.goto('https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC');
        await expect(this.title).toBeVisible();
    }

  // Verify display elements on Register page
    async verifyElementsDisplay() {
        await expect(this.userNameInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();
        await expect(this.loginButton).toBeVisible();
    }

   //Fill the registration form
    async login(data: {
        userName: string;
        password: string;
    }) {
        await this.userNameInput.fill(data.userName);
        await this.passwordInput.fill(data.password);

        await this.loginButton.click();
    }

    // Verify successful registration 
    async verifyLoginSuccess() {
        await expect(this.page).toHaveURL('https://parabank.parasoft.com/parabank/overview.htm');
    }

    // Verify error messages display when login unsuccessfully
    async verifyLoginError() {
        await expect(this.errorMessage).toBeVisible();
    }
}