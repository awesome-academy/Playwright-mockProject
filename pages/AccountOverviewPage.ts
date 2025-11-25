import { Page, Locator, expect } from '@playwright/test';

export class AccountOverviewPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
    
  }

  async goto() {
    await this.page.goto('https://parabank.parasoft.com/parabank/overview.htm');

    const tableRows = this.page.locator('#accountTable tbody tr');
    await tableRows.first().waitFor({ state: 'visible', timeout: 5000 });
  }

  async getAccountNumbers() {
    const accounts = this.page.locator('#accountTable tbody tr td a');
    const count = await accounts.count();

    let list: string[] = [];
    for (let i = 0; i < count; i++) {
      list.push(await accounts.nth(i).innerText());
    }
    return list;
  }


}