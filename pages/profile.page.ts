import { type Page, type Locator, expect } from '@playwright/test';

export class ProfilePage {
  readonly page: Page;

  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly ageInput: Locator;
  readonly phoneInput: Locator;
  readonly hobbyDropdown: Locator;
  readonly cancelButton: Locator;
  readonly basicInfoSuccessMessage: Locator;

  readonly currentPasswordInput: Locator;
  readonly newPasswordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly passwordSuccessMessage: Locator;
  readonly passwordErrorMessage: Locator;

  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.firstNameInput = page.locator('input[name="firstName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');
    this.ageInput = page.locator('input[name="age"]');
    this.phoneInput = page.locator('input[name="phone"]');
    this.hobbyDropdown = page.locator('select[name="hobby"]');
    this.cancelButton = page.locator('//a[normalize-space()="Cancel"]');
    //     // Message của form 1
    this.basicInfoSuccessMessage = page.locator('div.result.alert-success:has-text("The profile has been saved successful")').first();


    this.currentPasswordInput = page.locator('input[name="currentPassword"]');
    this.newPasswordInput = page.locator('input[name="newPassword"]');
    this.confirmPasswordInput = page.locator('input[name="newPasswordConfirmation"]');
    this.passwordSuccessMessage = page.locator('div.result.alert-success:has-text("Password is changed")').first();
    this.passwordErrorMessage = page.locator('div.result.alert-danger').first();

    this.saveButton = page.locator('//button[@type="submit" and normalize-space()="Save"]');
  }

  async updateBasicInfo(firstName: string, lastName: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.saveButton.click();
  }
  async selectHobby(hobby: string) {
    await this.hobbyDropdown.selectOption(hobby);
    await this.saveButton.click();
  }
  async expectBasicInfoSuccessMessage() {
    await expect(this.basicInfoSuccessMessage).toBeVisible();
    await expect(this.basicInfoSuccessMessage).toContainText('The profile has been saved successful');
  }
}
