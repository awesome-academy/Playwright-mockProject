import { test, expect } from '@playwright/test';
import { ProfilePage } from '../pages/profile.page';

let profilePage: ProfilePage;

const ORIGINAL_PASSWORD = 'Aa@12345';

test.beforeEach(async ({ page }) => {
 await page.goto('https://buggy.justtestit.org/');
 await page.locator('a[href="/profile"]').click();
 profilePage = new ProfilePage(page);
 await expect(profilePage.firstNameInput).toBeVisible({ timeout: 10000 });
});

// Nhóm 1: Test các chức năng của form Basic Information
test.describe('Profile Management - Basic Information', () => {

  test('TC01: Update basic information (First Name, Last Name)', async ({ page }) => {
    const newFirstName = 'Hoa Ly';
    const newLastName = 'Nguyen Nu';
    await profilePage.updateBasicInfo(newFirstName, newLastName);
    await profilePage.expectBasicInfoSuccessMessage();
    await expect(profilePage.firstNameInput).toHaveValue(newFirstName);
    await expect(profilePage.lastNameInput).toHaveValue(newLastName);
  });

  test('TC02: Update additional information (Age, Phone)', async ({ page }) => {
    const newAge = '30';
    const newPhone = '0123456789';
    await profilePage.ageInput.fill(newAge);
    await profilePage.phoneInput.fill(newPhone);
    await profilePage.saveButton.click();
    await profilePage.expectBasicInfoSuccessMessage();
    await expect(profilePage.ageInput).toHaveValue(newAge);
    await expect(profilePage.phoneInput).toHaveValue(newPhone);
  });

  test('TC03: Update hobby (dropdown selection)', async ({ page }) => {
    const newHobby = 'Reading';
    await profilePage.selectHobby(newHobby);
    await profilePage.expectBasicInfoSuccessMessage
    await expect(profilePage.hobbyDropdown).toHaveValue(newHobby);
  });
  test('TC04: Cancel button functionality', async ({ page }) => {
    const originalFirstName = await profilePage.firstNameInput.inputValue();
    await profilePage.firstNameInput.fill('Temporary Name That Wont Be Saved');
    await profilePage.cancelButton.click()
    await page.waitForLoadState('networkidle');
    await page.locator('a[href="/profile"]').click();
    await page.waitForLoadState('networkidle');
    profilePage = new ProfilePage(page);
    await expect(profilePage.firstNameInput).toHaveValue(originalFirstName);
    await expect(profilePage.basicInfoSuccessMessage).not.toBeVisible();
  });
  
  test('TC05: Data persistence after page reload', async ({ page }) => {
    const persistentName = `Persistent_${Date.now()}`;
    await profilePage.updateBasicInfo(persistentName, 'User');
    await profilePage.expectBasicInfoSuccessMessage();
    await page.reload(); 
    await page.waitForLoadState('networkidle');
    await page.locator('a[href="/profile"]').click();
    await page.waitForLoadState('networkidle'); 
    profilePage = new ProfilePage(page);
    await expect(profilePage.firstNameInput).toHaveValue(persistentName);
  });
});

// Nhóm 2: Test các chức năng của form Change Password
test.describe('Profile Management - Change Password', () => {

 test('TC06: Mismatched new passwords validation', async ({ page }) => {
  await profilePage.currentPasswordInput.fill(ORIGINAL_PASSWORD);
  await profilePage.newPasswordInput.fill('NewPass123!');
  await profilePage.confirmPasswordInput.fill('Mismatched456!');
  await expect(profilePage.saveButton).toBeDisabled();
});

  // test('TC07: Invalid current password', async ({ page }) => {
  //   await profilePage.changePassword('WRONG_PASSWORD_123', 'NewPass123!', 'NewPass123!');
  //   await profilePage.expectPasswordErrorMessage('Invalid current password');
  // });

  // test('TC08: New password validation (missing requirements)', async ({ page }) => {
  //   await profilePage.changePassword(ORIGINAL_PASSWORD, 'newpass123!', 'newpass123!');
  //   await profilePage.expectPasswordErrorMessage('Password must contain at least one uppercase letter');
  // });

  // test('TC09: Change password successfully (and change back)', async ({ page }) => {
  //   const newPassword = `NewPassword_${Date.now()}!`;
  //   await profilePage.changePassword(ORIGINAL_PASSWORD, newPassword, newPassword);
  //   await profilePage.expectPasswordSuccessMessage();
  //   await page.waitForTimeout(500); 
  //   await page.reload();
  //   await profilePage.changePassword(newPassword, ORIGINAL_PASSWORD, ORIGINAL_PASSWORD);
  //   await profilePage.expectPasswordSuccessMessage();
  // });
});
