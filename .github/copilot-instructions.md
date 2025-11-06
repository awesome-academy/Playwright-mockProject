# Playwright Test Automation Project Instructions

## Project Architecture

This is a **Vietnamese educational Playwright project** focused on profile management testing for `buggy.justtestit.org`. The codebase uses a **Page Object Model (POM)** with authentication setup and organized test workflows.

### Key Architectural Patterns

**Page Object Model Structure:**
- `pages/` - Page classes with locators and methods (e.g., `ProfilePage`)
- `tests/` - Test specs that import and use page objects
- `setup/` - Authentication setup files that generate `auth.json`

**Authentication Flow:**
```typescript
// setup/auth.setup.ts creates auth.json for reuse
await page.locator('input[name="login"]').fill('nguyen.nu.hoa.ly');
await page.locator('input[name="password"]').fill('Aa@12345');
```

**Locator Conventions:**
- Use specific attributes: `input[name="firstName"]`, `select[name="hobby"]`
- XPath for complex elements: `//form[@action="/profile"]/div[contains(@class, "result")]`
- Normalize space for text matching: `a[normalize-space()="Cancel"]`

## Essential Workflows

### Test Development Cycle
1. **Authentication First**: All tests depend on `auth.setup.ts` project
2. **Page Object Creation**: Define locators and action methods in `pages/`
3. **Test Implementation**: Use page objects in `tests/` with proper assertions
4. **Validation**: Tests automatically use `auth.json` for authenticated state

### Running Tests
```bash
# Setup authentication and run tests
npx playwright test

# The config automatically runs 'setup' project first, then 'chromium-tests'
```

### AI-Guided Development
This project includes comprehensive AI prompts in `prompts/`:
- `1_project_setup_workflow.md` - Initial project scaffolding
- `2_test_generation_workflow.md` - Test creation from specs/exploration
- `3_code_review_standards.md` - Code quality validation

## Project-Specific Conventions

### Page Object Methods
```typescript
// Action methods that interact with elements
async updateBasicInfo(firstName: string, lastName: string) {
  await this.firstNameInput.fill(firstName);
  await this.lastNameInput.fill(lastName);
  await this.saveButton.click();
}

// Assertion methods for validation
async expectBasicInfoSuccessMessage() {
  await expect(this.basicInfoSuccessMessage).toBeVisible();
  await expect(this.basicInfoSuccessMessage).toContainText('The profile has been saved successful');
}
```

### Test Structure Pattern
```typescript
// Always use beforeEach for page object initialization
test.beforeEach(async ({ page }) => {
  profilePage = new ProfilePage(page);
  await page.goto('https://buggy.justtestit.org/profile');
});

// Group related tests in describe blocks
test.describe('Profile Management - Basic Information', () => {
  test('TC01: Update basic information (First Name, Last Name)', async ({ page }) => {
    // Use page object methods
    await profilePage.updateBasicInfo(newFirstName, newLastName);
    await profilePage.expectBasicInfoSuccessMessage();
    // Verify state with assertions
    await expect(profilePage.firstNameInput).toHaveValue(newFirstName);
  });
});
```

### Configuration Details
- **Test timeout**: 60 seconds (`timeout: 60 * 1000`)
- **Storage state**: `auth.json` for authenticated sessions
- **Dependencies**: Setup project must run before test projects
- **Target site**: `https://buggy.justtestit.org` (educational testing site)

## Vietnamese Comments & Localization
The codebase includes Vietnamese comments for educational purposes:
```typescript
// Message của form 1 (Form 1 message)
this.basicInfoSuccessMessage = page.locator('...');
// Message thành công của form 2 (Form 2 success message)
this.passwordSuccessMessage = page.locator('...');
```

## Critical Integration Points

### Authentication Dependency
All functional tests depend on the `setup` project completing successfully. The authentication state is shared via `auth.json` file.

### Page Object Locator Strategy
- Use form-specific XPath when multiple forms exist: `//form[@action="/profile"]//div[...]`
- Leverage normalize-space() for consistent text matching
- Target specific form actions to avoid element conflicts

### Test File Naming
- Specs follow pattern: `{feature}.spec.ts` (e.g., `profile.spec.ts`)
- Page objects: `{feature}.page.ts` (e.g., `profile.page.ts`)
- Setup files: `{purpose}.setup.ts` (e.g., `auth.setup.ts`)

## Development Hints

When creating new tests:
1. **Start with page objects** - Define locators and actions first
2. **Use the authentication setup** - Don't create new login flows
3. **Follow the assertion pattern** - Separate action methods from expectation methods
4. **Group by functionality** - Use `test.describe()` for logical test organization
5. **Leverage the prompts** - Use existing AI workflows in `prompts/` directory for consistent code generation