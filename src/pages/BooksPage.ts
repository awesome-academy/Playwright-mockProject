import { Locator, Page, expect } from "@playwright/test";
import { HeadPage } from "./HeadPage";

/**
 * Mock Project Books Page Object
 */

export class BooksPage extends HeadPage {
  // CATEGORIES list
  readonly labelCategories: Locator;
  readonly books: Locator;
  readonly computers: Locator;
  readonly electronics: Locator;
  readonly apparelShoes: Locator;
  readonly digitalDownloads: Locator;
  readonly jewelry: Locator;
  readonly giftCards: Locator;

  // MANUFACTURES list
  readonly lableManufactures: Locator;
  readonly tricentis: Locator;

  // NEWSLETTER
  readonly labelNewsletter: Locator;
  readonly labelSignUpForNewsletter: Locator;
  readonly newsletterEmail: Locator;
  readonly buttonSubscribe: Locator;

  // CONTENT OF PAGE
  //// Filter area
  readonly breadcrumbBooks: Locator;
  readonly pageTitle: Locator;

  readonly titleSortBy: Locator;
  readonly sortByDropdown: Locator;
  readonly sortByPosition: Locator;
  readonly sortByNameAZ: Locator;
  readonly sortByNameZA: Locator;
  readonly sortByPriceLowtoHight: Locator;
  readonly sortByCreateOn: Locator;

  readonly titleDisplay: Locator;
  readonly displayDropdown: Locator;

  readonly titleViewAs: Locator;
  readonly viewAsDropdown: Locator;

  readonly titlePriceFilter: Locator;
  readonly filterUnder25: Locator;
  readonly filter25To50: Locator;
  readonly filterOver50: Locator;

  //List product
  readonly listBooks: Locator;
  readonly productItem: Locator;
  readonly firstProductItem: Locator;
  readonly secondProductItem: Locator;
  readonly thirdProductItem: Locator;
  readonly fourthProductItem: Locator;
  readonly fifthProductItem: Locator;
  readonly sixthProductItem: Locator;

  constructor(page: Page) {
    super(page);
    // CATEGORIES list
    //this.books = page.locator('.listbox li a').filter({hasText:'Books'});
    this.labelCategories = page.locator(
      ".block.block-category-navigation .title strong",
      { hasText: "Categories" }
    );
    this.books = page.locator(
      ".block.block-category-navigation .listbox .active",
      { hasText: "Books" }
    );
    this.computers = page.locator(
      ".block.block-category-navigation .listbox .inactive",
      { hasText: "Computers" }
    );
    this.electronics = page.locator(
      ".block.block-category-navigation .listbox .inactive",
      { hasText: "Electronics" }
    );
    this.apparelShoes = page.locator(
      ".block.block-category-navigation .listbox .inactive",
      { hasText: "Apparel & Shoes" }
    );
    this.digitalDownloads = page.locator(
      ".block.block-category-navigation .listbox .inactive",
      { hasText: "Digital downloads" }
    );
    this.jewelry = page.locator(
      ".block.block-category-navigation .listbox .inactive",
      { hasText: "Jewelry" }
    );
    this.giftCards = page.locator(
      ".block.block-category-navigation .listbox .inactive",
      { hasText: "Gift Cards" }
    );

    // MANUFACTURES list

    this.lableManufactures = page.locator(
      ".block.block-manufacturer-navigation .title strong",
      { hasText: "Manufacturers" }
    );

    this.tricentis = page.locator(
      ".block.block-manufacturer-navigation .listbox .inactive",
      { hasText: "Tricentis" }
    );

    // NEWSLETTER
    this.labelNewsletter = page.locator(
      ".block.block-newsletter .title strong",
      { hasText: "Newsletter" }
    );
    this.labelSignUpForNewsletter = page.locator(
      "#newsletter-subscribe-block span",
      { hasText: "Sign up for our newsletter:" }
    );
    this.newsletterEmail = page.locator("#newsletter-email");
    this.buttonSubscribe = page.getByRole("button", { name: "Subscribe" });

    // CONTENT OF PAGE
    //// Breadcrum
    this.breadcrumbBooks = page.locator(".breadcrumb", {
      hasText: "Home / Books",
    });
    ////Page title
    this.pageTitle = page.locator(".page-title h1", { hasText: "Books" });

    //// Sort by
    this.titleSortBy = page.locator(".product-sorting span", {
      hasText: "Sort by",
    });
    this.sortByDropdown = page.locator("#products-orderby");
    this.sortByPosition = page.locator("#products-orderby option", {
      hasText: "Position",
    });
    this.sortByNameAZ = page.locator("#products-orderby option", {
      hasText: "Name: A to Z",
    });
    this.sortByNameZA = page.locator("#products-orderby option", {
      hasText: "Name: Z to A",
    });
    this.sortByPriceLowtoHight = page.locator("#products-orderby option", {
      hasText: "Price: Low to High",
    });
    this.sortByCreateOn = page.locator("#products-orderby option", {
      hasText: "Created on",
    });

    //// Display
    this.titleDisplay = page.locator(".product-page-size span", {
      hasText: "Display",
    });
    this.displayDropdown = page.locator("#products-pagesize");

    //// View as
    this.titleViewAs = page.locator(".product-viewmode span", {
      hasText: "View as",
    });
    this.viewAsDropdown = page.locator("#products-viewmode");
    //// Price Filter
    this.titlePriceFilter = page.locator(".filter-title", {
      hasText: "Filter by price",
    });
    this.filterUnder25 = page.locator(
      '.price-range-selector a[href*="/books?price=-25"]'
    );
    this.filter25To50 = page.locator(
      '.price-range-selector a[href*="/books?price=25-50"]'
    );
    this.filterOver50 = page.locator(
      '.price-range-selector a[href*="/books?price=50-"]'
    );
    //// List Books
    this.listBooks = page.locator(".item-box");
    this.productItem = page.locator(".product-item");
    this.firstProductItem = page.locator(".product-item").nth(0);
    this.secondProductItem = page.locator(".product-item").nth(1);
    this.thirdProductItem = page.locator(".product-item").nth(2);
    this.fourthProductItem = page.locator(".product-item").nth(3);
    this.fifthProductItem = page.locator(".product-item").nth(4);
    this.sixthProductItem = page.locator(".product-item").nth(5);
  }

  async navigateBooks(): Promise<void> {
    await this.page.goto(this.url + "books");
    await this.page.waitForLoadState("networkidle");
  }

  //Check Picture
  async checkPicture(productIndex: number): Promise<boolean> {
    const picture = this.productItem.nth(productIndex).locator(".picture img");
    return await picture.isVisible();
  }

  //Check Title
  async checkTitle(productIndex: number): Promise<string> {
    const title = this.productItem
      .nth(productIndex)
      .locator(".product-title a");
    return (await title.textContent()) || "";
  }

  //Check Rating
  async checkRating(productIndex: number): Promise<string> {
    const rating = this.productItem
      .nth(productIndex)
      .locator(".product-rating-box");
    const ratingTitle = await rating.getAttribute("title");
    return ratingTitle || "";
  }

  //Check Old Price
  async checkOldPrice(productIndex: number): Promise<string> {
    const oldPrice = this.productItem.nth(productIndex).locator(".old-price");
    return (await oldPrice.textContent()) || "";
  }
  //Check Actual Price
  async checkPrice(productIndex: number): Promise<string> {
    const price = this.productItem.nth(productIndex).locator(".actual-price");
    return (await price.textContent()) || "";
  }

  //Check exist button "Add to cart"
  async hasAddToCartButton(productIndex: number): Promise<boolean> {
    const button = this.productItem
      .nth(productIndex)
      .locator(".product-box-add-to-cart-button");
    return await button.isVisible().catch(() => false);
  }

  //Add product to Cart
  async addToCart(productIndex: number): Promise<boolean> {
    const addToCartButton = this.productItem
      .nth(productIndex)
      .locator(".product-box-add-to-cart-button");
    //const isVisible = await addToCartButton.isVisible().catch(() => false);
    if (await this.hasAddToCartButton(productIndex)) {
      await addToCartButton.click();
      await this.page.waitForLoadState("networkidle");
      return true;
    }
    return false;
  }

  //Add product to Cart
  async addToCart1(productIndex: number): Promise<boolean> {
    const addToCartButton = this.productItem
      .nth(productIndex)
      .locator(".product-box-add-to-cart-button");
    const isVisible = await addToCartButton.isVisible().catch(() => false);
    if (isVisible) {
      await addToCartButton.click();
      await this.page.waitForLoadState("networkidle");
      return true;
    }
    return false;
  }

  //Verify Product Details
  async verifyProductDetails(productIndex: number): Promise<void> {
    const picture = await this.checkPicture(productIndex);
    const title = await this.checkTitle(productIndex);
    const rating = await this.checkRating(productIndex);
    const price = await this.checkPrice(productIndex);
    const oldPrice = await this.checkOldPrice(productIndex);

    expect(picture).toBe(true);
    expect(title).toBeTruthy();
    expect(rating).toBeTruthy();
    expect(price).toBeTruthy();
    expect(oldPrice).toBeTruthy();
  }

  // Get all product titles
  async getAllProductTitles(): Promise<string[]> {
    const titles: string[] = [];
    const count = await this.productItem.count();
    for (let i = 0; i < count && i < 6; i++) {
      const title = await this.checkTitle(i);
      titles.push(title);
    }
    return titles;
  }

  // Get all product prices
  async getAllProductPrices(): Promise<string[]> {
    const prices: string[] = [];
    const count = await this.productItem.count();
    for (let i = 0; i < count && i < 6; i++) {
      const price = await this.checkPrice(i);
      prices.push(price);
    }
    return prices;
  }

  // Sort Data
  async getListDataSort(value: string): Promise<void> {
    await this.sortByDropdown.selectOption(value); //sort data
  }
}
