import { expect, test } from "@playwright/test";
import TestData from "../src/data/TestData";
import { BooksPage } from "../src/pages/BooksPage";

test.describe("Test vùng menu", () => {
  let book: BooksPage;

  test.beforeEach(async ({ page }) => {
    //Open Books screen
    book = new BooksPage(page);
    // await book.openBooks();
    await book.navigateBooks();
    console.log("✅ Navigated to Books page successfully");
  });

  test("TC01: Verify hiển thị các item trên màn hình đầy đủ", async ({
    page,
  }) => {
    // CATEGORIES list
    await expect(book.labelCategories).toBeVisible();
    await expect(book.books).toBeVisible();
    await expect(book.computers).toBeVisible();
    await expect(book.electronics).toBeVisible();
    await expect(book.apparelShoes).toBeVisible();
    await expect(book.digitalDownloads).toBeVisible();
    await expect(book.jewelry).toBeVisible();
    await expect(book.giftCards).toBeVisible();

    // MANUFACTURES list
    await expect(book.lableManufactures).toBeVisible();
    await expect(book.tricentis).toBeVisible();

    // NEWSLETTER
    await expect(book.labelNewsletter).toBeVisible();
    await expect(book.labelSignUpForNewsletter).toBeVisible();
    await expect(book.newsletterEmail).toBeVisible();
    await expect(book.buttonSubscribe).toBeVisible();

    // CONTENT OF PAGE
    //// Filter area
    await expect(book.breadcrumbBooks).toBeVisible();
    await expect(book.pageTitle).toBeVisible();
    await expect(book.titleSortBy).toBeVisible();
    await expect(book.sortByDropdown).toBeVisible();
    await expect(book.titleDisplay).toBeVisible();
    await expect(book.displayDropdown).toBeVisible();
    await expect(book.titleViewAs).toBeVisible();
    await expect(book.viewAsDropdown).toBeVisible();
    await expect(book.titlePriceFilter).toBeVisible();
    await expect(book.filterUnder25).toBeVisible();
    await expect(book.filter25To50).toBeVisible();
    await expect(book.filterOver50).toBeVisible();

    //// List Books
    await expect(book.listBooks).toHaveCount(6);
    console.log("Số lượng sản phẩm hiển thị:", await book.listBooks.count());
    await expect(book.firstProductItem).toBeVisible();
    await expect(book.secondProductItem).toBeVisible();
    await expect(book.thirdProductItem).toBeVisible();
    await expect(book.fourthProductItem).toBeVisible();
    await expect(book.fifthProductItem).toBeVisible();
    await expect(book.sixthProductItem).toBeVisible();
  });

  test("TC02: Xác nhận tất cả Picture của sản phẩm hiển thị", async () => {
    for (let i = 0; i < 6; i++) {
      const hasPicture = await book.checkPicture(i);
      expect(hasPicture).toBe(true);
      console.log(`Product ${i + 1}: Picture is visible`);
    }
  });

  test("TC03: Xác nhận tất cả Title của sản phẩm hiển thị", async () => {
    const titles = await book.getAllProductTitles();
    expect(titles.length).toBeGreaterThanOrEqual(6);
    for (let i = 0; i < 6; i++) {
      const title = titles[i];
      expect(title).toBeTruthy();
      console.log(`Product ${i + 1}: ${title}`);
    }
  });

  test("TC04: Xác nhận và in ra Title của sản phẩm đầu tiên", async () => {
    const title = await book.checkTitle(0);
    expect(title).toBeTruthy();
    console.log(`First Product Title: ${title}`);
  });

  test("TC05: Xác nhận Rating của tất cả sản phẩm", async () => {
    for (let i = 0; i < 6; i++) {
      const rating = await book.checkRating(i);
      expect(rating).toBeTruthy();
      expect(rating).toMatch(/\d+\s+review\(s\)/);
      console.log(`Product ${i + 1}: ${rating}`);
    }
  });

  test("TC06: Xác nhận giá Hiện tại của tất cả sản phẩm", async () => {
    const prices = await book.getAllProductPrices();
    expect(prices.length).toBeGreaterThanOrEqual(6);
    for (let i = 0; i < 6; i++) {
      const price = prices[i];
      expect(price).toBeTruthy();
      console.log(`Product ${i + 1}: ${price}`);
    }
  });

  test("TC07: Xác nhận giá Trước đây của tất cả sản phẩm", async () => {
    for (let i = 0; i < 6; i++) {
      const oldPrice = await book.checkOldPrice(i);
      expect(oldPrice).toBeTruthy();
      console.log(`Product ${i + 1} Old Price: ${oldPrice}`);
    }
  });

  test("TC08: Xác nhận từng sản phẩm có nút Add to cart không", async () => {
    for (let i = 0; i < 6; i++) {
      const hasButton = await book.hasAddToCartButton(i);
      const title = await book.checkTitle(i);
      console.log(
        `Product ${i + 1} (${title}): Has Add to Cart button = ${hasButton}`
      );
    }
  });

  test("TC09: Add sản phẩm vào giỏ hàng", async () => {
    let cartCount = 0;
    for (let i = 0; i < 6; i++) {
      const title = await book.checkTitle(i);
      const success = await book.addToCart(i);
      if (success) {
        console.log(
          `✓ Product ${i + 1} (${title}): Successfully added to cart`
        );
        cartCount++;
        console.log(`Số lượng sản phẩm trong Cart hiện tại là:` + cartCount);
      } else {
        console.log(
          `✗ Product ${i + 1} (${title}): No Add to Cart button available`
        );
        console.log(`Số lượng sản phẩm trong Cart hiện tại là:` + cartCount);
      }
    }
    expect(cartCount).toBe(3); //So sánh với số lượng thực tế là 3
  });

  test("TC10: Xác nhận tất cả thông tin của sản phẩm", async () => {
    for (let i = 0; i < 6; i++) {
      console.log(`\n=== Product ${i + 1} Details ===`);

      const title = await book.checkTitle(i);
      console.log(`Title: ${title}`);

      const hasPicture = await book.checkPicture(i);
      console.log(`Picture Visible: ${hasPicture}`);

      const rating = await book.checkRating(i);
      console.log(`Rating: ${rating}`);

      const oldPrice = await book.checkOldPrice(i);
      console.log(`Old Price: ${oldPrice}`);

      const price = await book.checkPrice(i);
      console.log(`Price: ${price}`);

      const hasButton = await book.hasAddToCartButton(i);
      console.log(`Has Add to Cart: ${hasButton}`);
    }
  });
  test("TC11: Sắp xếp dữ liệu theo Tên từ Z đến A", async () => {
    await book.getListDataSort(TestData.sortBy.nameZtoA);
    console.log("Đã chọn sắp xếp theo: Name: Z to A");

    console.log("Lấy danh sách title sau sắp xếp:");
    const titles = await book.getAllProductTitles();
    //expect(titles.length).toBeGreaterThanOrEqual(6);
    for (let i = 0; i < 6; i++) {
      const title = titles[i];
      expect(title).toBeTruthy();
      console.log(`Product ${i + 1}: ${title}`);
    }
    //So sánh list data lấy được sau khi sắp xếp
    expect(titles[0]).toEqual("Science");
    expect(titles[1]).toEqual("Health Book");
    expect(titles[2]).toEqual("Fiction EX");
    expect(titles[3]).toEqual("Fiction");
    expect(titles[4]).toEqual("Copy of Computing and Internet EX");
    expect(titles[5]).toEqual("Computing and Internet");

    console.log("Danh sách sau sắp xếp hiển thị chính xác:");
  });
});
