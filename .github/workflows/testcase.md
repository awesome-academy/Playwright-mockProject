# Test Specification: Profile Management

# Test Scenarios 1: Update Profile Successful
Description: Verify user can update their profile information successfully.

### TC01: Update basic information (First Name, Last Name)
**Steps:**
1. Login with a valid user.
2. Navigate to the /profile page.
3. Input a new value into "First Name" field
4. Input a new value into "Last Name" field
5. Click button "Save".

**Expected Results:**
1. Display a success message "The profile has been saved successful".
2. The "First Name" field correctly displays the new value.
3. The "Last Name" field correctly displays the new value.

### TC02: Update additional information (Age, Address, Phone)
**Steps:**
1. Login with a valid user.
2. Navigate to the /profile page.
3. Input a valid value into "Age" field
5. Input a valid value into "Address" field
6. Input a valid value into "Phone" field
7. Click button "Save".

**Expected Results:**
1. Display a success message "The profile has been saved successful".
2. The "Age" field correctly displays the new value.
4. The "Address" field correctly displays the new value.
5. The "Phone" field correctly displays the new value.

### TC03: Update hobby (dropdown selection)
**Steps:**
1. Login with a valid user.
2. Navigate to the /profile page.
3. Select a new value from the "Hobby" dropdown.
4. Click button "Save".

**Expected Results:**
1. Display a success message "The profile has been saved successful".
2. The "Hobby" dropdown correctly shows the selected value.

# Test Scenarios 2: Form Functionality
Description: Verify other form actions work as expected.

### TC04: Cancel button functionality
**Steps:**
1. Login with a valid user.
2. Navigate to the /profile page.
3. Note the current "First Name".
4. Input a new value into "First Name" field.
5. Click button "Cancel".

**Expected Results:**
1. The "First Name" field reverts back to its original value.
2. No success message is displayed.

### TC05: Data persistence after page reload
**Steps:**
1. Login with a valid user.
2. Navigate to the /profile page.
3. Update "First Name" to "Persistent" and click "Save".
4. Verify the success message appears.
5. Reload the page.

**Expected Results:**
1. The "First Name" field still displays "Persistent".

# Test Scenarios 3: Password Change Validation
Description: Verify validation rules for the "Change Password" form.

### TC06: Mismatched new passwords validation
**Steps:**
1. Login with a valid user.
2. Navigate to the /profile page.
3. Input the valid "Current password".
4. Input a "New password".
5. Input a different "Confirm password".
6. Click button "Save".

**Expected Results:**
1. Display an error message "Passwords do not match".
2. The password is not changed.
