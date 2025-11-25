import { Page, Locator, expect } from '@playwright/test';

export class BillPaymentServicePage {
  readonly page: Page;

  // Page elements
  readonly title: Locator;
  readonly text: Locator;
  readonly formBillPayment: Locator;
  
  // Form regist selectors
  readonly payeeNameInput: Locator;
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly zipCodeInput: Locator;
  readonly phoneInput: Locator;
  readonly accountInput: Locator;
  readonly verifyAccountInput: Locator;
  readonly amountInput: Locator;
  readonly fromAccountSelect: Locator;
  readonly sendPaymentButton: Locator;

  readonly successMessage: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // Initialize page elements
    this.title = page.locator('.title');
    this.text = page.locator('p', { hasText: 'Enter payee information' });
    this.formBillPayment = page.locator('.form2');
    
    // Form regist selectors
    this.payeeNameInput = page.locator('.input[name="payee.name"]');
    this.addressInput = page.locator('.input[name="payee.address.street"]');
    this.cityInput = page.locator('.input[name="payee.address.city"]');
    this.stateInput = page.locator('.input[name="payee.address.state"]');
    this.zipCodeInput = page.locator('.input[name="payee.address.zipCode"]');
    this.phoneInput = page.locator('.input[name="payee.phoneNumber"]');
    this.accountInput = page.locator('.input[name="payee.accountNumber"]');
    this.verifyAccountInput = page.locator('.input[name="verifyAccount"]');
    this.amountInput = page.locator('.input[name="amount"]');
    this.fromAccountSelect = page.locator('.input[name="fromAccountId"]');
    this.sendPaymentButton = page.locator('.button[value="Send Payment"]');

    this.successMessage = page.locator('.title', { hasText: 'Bill Payment Complete' });
    this.errorMessage = page.locator('.error');
  }

  // Navigation methods
    async goto() {
        await this.page.goto('https://parabank.parasoft.com/parabank/billpay.htm');
        await expect(this.formBillPayment).toBeVisible();
    }

  // Verify display elements on Register page
    async verifyElementsDisplay() {
        await expect(this.payeeNameInput).toBeVisible();
        await expect(this.addressInput).toBeVisible();
        await expect(this.addressInput).toBeVisible();
        await expect(this.cityInput).toBeVisible();
        await expect(this.stateInput).toBeVisible();
        await expect(this.zipCodeInput).toBeVisible();
        await expect(this.phoneInput).toBeVisible();
        await expect(this.accountInput).toBeVisible();
        await expect(this.verifyAccountInput).toBeVisible();
        await expect(this.fromAccountSelect).toBeVisible();
        await expect(this.amountInput).toBeVisible();
        await expect(this.sendPaymentButton).toBeVisible();
    }

    async getFromAccountList() {
        const options = this.page.locator('select[name="fromAccountId"] option');
        const count = await options.count();

        let list: string[] = [];
        for (let i = 0; i < count; i++) {
            list.push(await options.nth(i).innerText());
        }
        return list;
    }

   //Fill the registration form
    async payment(data: {
        payeeName: string;
        address: string;
        city: string;
        state: string;
        zipCode: string;
        phone: string;
        account: string;
        verifyAccount: string;
        amount: string;
        fromAccount: string;
    }) {
        await this.payeeNameInput.fill(data.payeeName);
        await this.addressInput.fill(data.address);
        await this.cityInput.fill(data.city);
        await this.stateInput.fill(data.state);
        await this.zipCodeInput.fill(data.zipCode);
        await this.phoneInput.fill(data.phone);
        await this.accountInput.fill(data.account);
        await this.verifyAccountInput.fill(data.verifyAccount);
        await this.fromAccountSelect.selectOption(data.fromAccount);
        await this.amountInput.fill(data.amount);

        await this.sendPaymentButton.click();
    }

    // Verify successful registration 
    async verifyPaymentSuccess() {
        //await this.successMessage.waitFor({ state: 'visible', timeout: 5000 });
        await expect(this.successMessage).toBeVisible();
    }

    // Verify error messages display when leave blank required fields
    async errorMsgRequiredField() {
        await expect(this.page.locator('#validationModel-name')).toHaveText('Payee name is required.');
        await expect(this.page.locator('#validationModel-address')).toHaveText('Address is required.');
        await expect(this.page.locator('#validationModel-city')).toHaveText('City is required.');
        await expect(this.page.locator('#validationModel-state')).toHaveText('State is required.');
        await expect(this.page.locator('#validationModel-zipCode')).toHaveText('Zip Code is required.');
        await expect(this.page.locator('#validationModel-phoneNumber')).toHaveText('Phone number is required.');
        await expect(this.page.locator('#validationModel-account-empty')).toHaveText('Account number is required.');
        await expect(this.page.locator('#validationModel-verifyAccount-empty')).toHaveText('Account number is required.');
        await expect(this.page.locator('#validationModel-amount-empty')).toHaveText('The amount cannot be empty. ');
    }

    // Verify error messages display when input account confirm not match with account
    async errorMsgNotMatchConfirmAccount() {
        await expect(this.page.locator('#validationModel-verifyAccount-mismatch')).toHaveText('The account numbers do not match.');
    }
}