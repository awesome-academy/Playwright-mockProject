import { Page, Locator, expect } from '@playwright/test';

export class RegisterPage {
  readonly page: Page;

  // Page elements
  readonly title: Locator;
  readonly text: Locator;
  readonly formRegist: Locator;
  
  // Form regist selectors
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly zipCodeInput: Locator;
  readonly phoneInput: Locator;
  readonly ssnInput: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly passwordConfirmInput: Locator;
  readonly registerButton: Locator;

  readonly successMessage: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // Initialize page elements
    this.title = page.locator('.title');
    this.text = page.locator('p', { hasText: 'If you have an account with us you can sign-up for free instant online access. You will have to provide some personal information.' });
    this.formRegist = page.locator('.form2');
    
    // Form regist selectors
    this.firstNameInput = page.locator('#customer\\.firstName');
    this.lastNameInput = page.locator('#customer\\.lastName');
    this.addressInput = page.locator('#customer\\.address\\.street');
    this.cityInput = page.locator('#customer\\.address\\.city');
    this.stateInput = page.locator('#customer\\.address\\.state');
    this.zipCodeInput = page.locator('#customer\\.address\\.zipCode');
    this.phoneInput = page.locator('#customer\\.phoneNumber');
    this.ssnInput = page.locator('#customer\\.ssn');
    this.usernameInput = page.locator('#customer\\.username');
    this.passwordInput = page.locator('#customer\\.password');
    this.passwordConfirmInput = page.locator('#repeatedPassword');
    this.registerButton = page.locator('.button[value="Register"]');

    this.successMessage = page.locator('#rightPanel p');
    this.errorMessage = page.locator('.error');
  }

  // Navigation methods
    async goto() {
        await this.page.goto('https://parabank.parasoft.com/parabank/register.htm');
        await expect(this.formRegist).toBeVisible();
    }

  // Verify display elements on Register page
    async verifyElementsDisplay() {
        await expect(this.firstNameInput).toBeVisible();
        await expect(this.lastNameInput).toBeVisible();
        await expect(this.addressInput).toBeVisible();
        await expect(this.cityInput).toBeVisible();
        await expect(this.stateInput).toBeVisible();
        await expect(this.zipCodeInput).toBeVisible();
        await expect(this.phoneInput).toBeVisible();
        await expect(this.ssnInput).toBeVisible();
        await expect(this.usernameInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();
        await expect(this.passwordConfirmInput).toBeVisible();
        await expect(this.registerButton).toBeVisible();
    }

   //Fill the registration form
    async register(data: {
        firstName: string;
        lastName: string;
        address: string;
        city: string;
        state: string;
        zipCode: string;
        phone: string;
        ssn: string;
        username: string;
        password: string;
        paswordConfirm: string;
    }) {
        await this.firstNameInput.fill(data.firstName);
        await this.lastNameInput.fill(data.lastName);
        await this.addressInput.fill(data.address);
        await this.cityInput.fill(data.city);
        await this.stateInput.fill(data.state);
        await this.zipCodeInput.fill(data.zipCode);
        await this.phoneInput.fill(data.phone);
        await this.ssnInput.fill(data.ssn);
        await this.usernameInput.fill(data.username);
        await this.passwordInput.fill(data.password);
        await this.passwordConfirmInput.fill(data.paswordConfirm);

        await this.registerButton.click();
    }

    // Verify successful registration 
    async verifyRegisterSuccess() {
        await expect(this.successMessage).toBeVisible();
    }

    // Verify error messages display when leave blank required fields
    async errorMsgRequiredField() {
        await expect(this.page.locator('#customer\\.firstName\\.errors')).toHaveText('First name is required.');
        await expect(this.page.locator('#customer\\.lastName\\.errors')).toHaveText('Last name is required.');
        await expect(this.page.locator('#customer\\.address\\.street\\.errors')).toHaveText('Address is required.');
        await expect(this.page.locator('#customer\\.address\\.city\\.errors')).toHaveText('City is required.');
        await expect(this.page.locator('#customer\\.address\\.state\\.errors')).toHaveText('State is required.');
        await expect(this.page.locator('#customer\\.address\\.zipCode\\.errors')).toHaveText('Zip Code is required.');
        await expect(this.page.locator('#customer\\.ssn\\.errors')).toHaveText('Social Security Number is required.');
        await expect(this.page.locator('#customer\\.username\\.errors')).toHaveText('Username is required.');
        await expect(this.page.locator('#customer\\.password\\.errors')).toHaveText('Password is required.');
        await expect(this.page.locator('#repeatedPassword\\.errors')).toHaveText('Password confirmation is required.');
    }

    // Verify error messages display when input password confirm not match with password
    async errorMsgNotMatchConfirmPassword() {
        await expect(this.page.locator('#repeatedPassword\\.errors')).toHaveText('Passwords did not match.');
    }
}