import { Page, Locator, expect } from "@playwright/test";

/**
 * Mock Project Manu Page Object
 */

export class HeadPage {
  // Page elements
  readonly page: Page;
  readonly url: string; //thêm này
  readonly logo: Locator;
  readonly register: Locator;
  readonly login: Locator;
  readonly cartLink: Locator;
  readonly cartQty: Locator;
  readonly wishlistLink: Locator;
  readonly wishlistQty: Locator;
  readonly textboxSearch: Locator;
  readonly buttonSearch: Locator;

  //Top Menu
  readonly menuBooks: Locator;
  readonly menuComputer: Locator;
  readonly menuElectronics: Locator;
  readonly menuApparelShoes: Locator;
  readonly menuDigitalDownloads: Locator;
  readonly menuJewelry: Locator;
  readonly menuGiftCards: Locator;

  constructor(page: Page, url: string = "") {
    this.page = page;
    this.url = "https://demowebshop.tricentis.com/";
    this.logo = page.locator(".header-logo");
    this.register = page.locator(".ico-register");
    this.login = page.locator(".ico-login");
    this.cartLink = page.locator("#topcartlink a.ico-cart");
    this.cartQty = page.locator("#topcartlink span.cart-qty");
    this.wishlistLink = page.locator(".header-links a.ico-wishlist");
    this.wishlistQty = page.locator(".header-links span.wishlist-qty");
    this.textboxSearch = page.locator(".search-box-text ui-autocomplete-input");
    this.buttonSearch = page.locator(".button-1 search-box-button");
    // Top Menu
    this.menuBooks = page.locator('.top-menu a[href="/books"]');
    this.menuComputer = page.locator('.top-menu a[href="/computers"]');
    this.menuElectronics = page.locator('.top-menu a[href="/electronics"]');
    this.menuApparelShoes = page.locator('.top-menu a[href="/apparel-shoes"]');
    this.menuDigitalDownloads = page.locator(
      '.top-menu a[href="/digital-downloads"]'
    );
    this.menuJewelry = page.locator('.top-menu a[href="/jewelry"]');
    this.menuGiftCards = page.locator('.top-menu a[href="/gift-cards"]');
  }

  async openTopPage(): Promise<void> {
    await this.page.goto(this.url);
    await expect(this.page).toHaveURL(/tricentis.com/);
  }

  async clickLogo(): Promise<void> {
    await this.logo.click();
    await expect(this.page).toHaveURL(/tricentis.com/);
  }

  async openRegister(): Promise<void> {
    await this.openTopPage();
    await this.register.click();
    await expect(this.page).toHaveURL(/register/);
  }

  async openLogin(): Promise<void> {
    await this.openTopPage();
    await this.login.click();
    await expect(this.page).toHaveURL(/login/);
  }

  async openCart(): Promise<void> {
    await this.openTopPage();
    await this.cartLink.click();
    await expect(this.page).toHaveURL(/cart/);
  }

  async openWishlist(): Promise<void> {
    await this.openTopPage();
    await this.wishlistLink.click();
    await expect(this.page).toHaveURL(/wishlist/);
  }

  async openBooks(): Promise<void> {
    await this.openTopPage();
    await this.menuBooks.click();
    await expect(this.page).toHaveURL(/books/);
  }

  async openComputers(): Promise<void> {
    await this.openTopPage();
    await this.menuComputer.click();
    await expect(this.page).toHaveURL(/computers/);
  }

  async openElectronics(): Promise<void> {
    await this.openTopPage();
    await this.menuElectronics.click();
    await expect(this.page).toHaveURL(/electronics/);
  }

  async openAparelShoes(): Promise<void> {
    await this.openTopPage();
    await this.menuApparelShoes.click();
    await expect(this.page).toHaveURL(/apparel-shoes/);
  }

  async openDigitalDownloads(): Promise<void> {
    await this.openTopPage();
    await this.menuDigitalDownloads.click();
    await expect(this.page).toHaveURL(/digital-downloads/);
  }

  async openJewelry(): Promise<void> {
    await this.openTopPage();
    await this.menuJewelry.click();
    await expect(this.page).toHaveURL(/jewelry/);
  }

  async openGiftCards(): Promise<void> {
    await this.openTopPage();
    await this.menuGiftCards.click();
    await expect(this.page).toHaveURL(/gift-cards/);
  }
}
