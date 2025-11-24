# Test Specification: [REGISTER PAGE]

## Test Scenarios 1: Đăng ký user thất bại (validate)

Description: Cases validate register

### TC00: beforeEach: Chuyển hướng đến màn hình /register

**Steps:**

1. Mở màn hình Topage
2. Click button: Register để mở màn hình /register

**Expected Results:**

1. Mở màn hình Toppage thành công
2. Mở trang /register thành công

### TC01: Không nhập bất kỳ trường nào, click button Register

**Steps:**

1. Để trống các trường: các trường Gender, First name, Last name, Email, Password, Confirm password
2. Click button: Register

**Expected Results:**

1. Nhập thành công
2. Đăng ký không thành công, báo lỗi ở tường trường:
   First name: "First name is required."
   Last name: "Last name is required."
   Email: "Email is required."
   Password: "Password is required."
   Confirm password: "Password is required."

### TC02: Nhập vào email không đúng định dạng, click button Register

**Steps:**

1. Nhập thông tin vào các trường sau hợp lệ: Gender, First name, Last name, Password, Confirm password
2. Nhập vào trường Email không phải kiểu email
3. Click button: Register

**Expected Results:**

1. Nhập thành công
2. Nhập thành công
3. Đăng ký không thành công, báo lỗi ở tường trường:
   Email: "Wrong email"

### TC03: Nhập vào Password nhỏ hơn 6 ký tự, click button Register

**Steps:**

1. Nhập thông tin vào các trường sau hợp lệ: Gender, First name, Last name, Email
2. Nhập vào trường Password, Confirm password nhỏ hơn 6 ký tự
3. Click button: Register

**Expected Results:**

1. Nhập thành công
2. Nhập thành công
3. Đăng ký không thành công, báo lỗi ở tường trường:
   Password: "The password should have at least 6 characters."

### TC04: Nhập vào Password và Confirm passwrod không khớp nhau, click button Register

**Steps:**

1. Nhập thông tin vào các trường sau hợp lệ: Gender, First name, Last name, Email
2. Nhập vào trường Password, Confirm password không khớp nhau
3. Click button: Register

**Expected Results:**

1. Nhập thành công
2. Nhập thành công
3. Đăng ký không thành công, báo lỗi ở tường trường:
   Confirm password: "The password and confirmation password do not match."

### TC05: Nhập vào Email đã tồn tại, click button Register

**Steps:**

1. Nhập thông tin vào các trường sau hợp lệ: Gender, First name, Last name, Password, Confirm password
2. Nhập email đã tồn tại vào trường: Email
3. Click button: Register

**Expected Results:**

1. Nhập thành công
2. Nhập thành công
3. Đăng ký không thành công, báo lỗi: "The specified email already exists"

## Test Scenarios 2: Đăng ký user thành công

Description: Case đang ký thành công

### TC01: Create company with valid required fields

**Steps:**

1. Mở màn hình Topage
2. Click button: Register để mở màn hình /register
3. Nhập các thông tin hợp lệ vào: các trường Gender, First name, Last name, Email, Password, Confirm password
4. Click button: Register

**Expected Results:**

1. Mở màn hình Toppage thành công
2. Mở trang /register thành công
3. Nhập thành công
4. Đăng ký thành công, hiển thị trang /registerresult/1/ và hiện thông báo: "Your registration completed"

---

# Test Specification: [BOOKS PAGE]

## Test Scenarios 1: Kiểm tra các phần tử trên trang Books

Description: Cases kiểm tra hiển thị đầy đủ các phần tử

### TC00: beforeEach: Chuyển hướng đến màn hình /books

**Steps:**

1. Mở ứng dụng Tricentis Demo Web Shop
2. Điều hướng đến trang /books

**Expected Results:**

1. Ứng dụng được mở thành công
2. Trang /books được tải thành công

### TC01: Kiểm tra hiển thị tất cả các item trên màn hình Books

**Steps:**

1. Chuyển hướng đến trang /books
2. Kiểm tra các menu Categories: Books, Computers, Electronics, Apparel & Shoes, Digital downloads, Jewelry, Gift Cards
3. Kiểm tra Manufacturers: Tricentis
4. Kiểm tra Newsletter section
5. Kiểm tra filter area: Sort by, Display, View as, Price filter
6. Kiểm tra danh sách sản phẩm có đủ 6 items

**Expected Results:**

1. Trang /books tải thành công
2. Tất cả menu Categories đều hiển thị
3. Manufacturers section hiển thị
4. Newsletter section hiển thị
5. Tất cả filter controls đều hiển thị
6. Danh sách sản phẩm hiển thị đúng 6 items

### TC02: Kiểm tra hình ảnh của tất cả sản phẩm

**Steps:**

1. Truy cập trang /books
2. Kiểm tra hình ảnh (picture) của sản phẩm thứ 1
3. Kiểm tra hình ảnh (picture) của sản phẩm thứ 2
4. Kiểm tra hình ảnh (picture) của sản phẩm thứ 3
5. Kiểm tra hình ảnh (picture) của sản phẩm thứ 4
6. Kiểm tra hình ảnh (picture) của sản phẩm thứ 5
7. Kiểm tra hình ảnh (picture) của sản phẩm thứ 6

**Expected Results:**

1. Trang /books tải thành công
   2-7. Tất cả hình ảnh sản phẩm đều hiển thị (visible)

### TC03: Kiểm tra tiêu đề của tất cả sản phẩm

**Steps:**

1. Truy cập trang /books
2. Lấy danh sách tiêu đề (title) của tất cả 6 sản phẩm
3. Xác nhận mỗi tiêu đề không trống

**Expected Results:**

1. Trang /books tải thành công
2. Danh sách có ít nhất 6 tiêu đề
3. Tất cả tiêu đề đều không trống và hợp lệ

### TC04: Xác nhận tiêu đề của sản phẩm đầu tiên

**Steps:**

1. Truy cập trang /books
2. Lấy tiêu đề của sản phẩm thứ 1

**Expected Results:**

1. Trang /books tải thành công
2. Tiêu đề sản phẩm thứ 1 hiển thị và không trống

### TC05: Kiểm tra đánh giá (Rating) của tất cả sản phẩm

**Steps:**

1. Truy cập trang /books
2. Lấy thông tin đánh giá của sản phẩm thứ 1 (format: "X review(s)")
3. Lấy thông tin đánh giá của sản phẩm thứ 2
4. Lấy thông tin đánh giá của sản phẩm thứ 3
5. Lấy thông tin đánh giá của sản phẩm thứ 4
6. Lấy thông tin đánh giá của sản phẩm thứ 5
7. Lấy thông tin đánh giá của sản phẩm thứ 6

**Expected Results:**

1. Trang /books tải thành công
   2-7. Tất cả đánh giá đều có format "X review(s)" và không trống

### TC06: Kiểm tra giá hiện tại của tất cả sản phẩm

**Steps:**

1. Truy cập trang /books
2. Lấy giá hiện tại (actual-price) của tất cả 6 sản phẩm
3. Xác nhận mỗi giá không trống

**Expected Results:**

1. Trang /books tải thành công
2. Danh sách giá hiện tại của 6 sản phẩm được lấy thành công
3. Tất cả giá đều có giá trị

### TC07: Kiểm tra giá trước đây (Old Price) của tất cả sản phẩm

**Steps:**

1. Truy cập trang /books
2. Lấy giá cũ (old-price) của sản phẩm thứ 1
3. Lấy giá cũ (old-price) của sản phẩm thứ 2
4. Lấy giá cũ (old-price) của sản phẩm thứ 3
5. Lấy giá cũ (old-price) của sản phẩm thứ 4
6. Lấy giá cũ (old-price) của sản phẩm thứ 5
7. Lấy giá cũ (old-price) của sản phẩm thứ 6

**Expected Results:**

1. Trang /books tải thành công
   2-7. Tất cả giá cũ đều có giá trị

### TC08: Xác nhận từng sản phẩm có nút "Add to cart" hay không

**Steps:**

1. Truy cập trang /books
2. Kiểm tra sản phẩm thứ 1 có nút "Add to cart" không
3. Kiểm tra sản phẩm thứ 2 có nút "Add to cart" không
4. Kiểm tra sản phẩm thứ 3 có nút "Add to cart" không
5. Kiểm tra sản phẩm thứ 4 có nút "Add to cart" không
6. Kiểm tra sản phẩm thứ 5 có nút "Add to cart" không
7. Kiểm tra sản phẩm thứ 6 có nút "Add to cart" không

**Expected Results:**

1. Trang /books tải thành công
   2-7. Kết quả hiển thị sản phẩm nào có nút "Add to cart", sản phẩm nào không có

### TC09: Thêm sản phẩm vào giỏ hàng

**Steps:**

1. Truy cập trang /books
2. Cố gắng thêm sản phẩm thứ 1 vào giỏ hàng
3. Cố gắng thêm sản phẩm thứ 2 vào giỏ hàng
4. Cố gắng thêm sản phẩm thứ 3 vào giỏ hàng
5. Cố gắng thêm sản phẩm thứ 4 vào giỏ hàng
6. Cố gắng thêm sản phẩm thứ 5 vào giỏ hàng
7. Cố gắng thêm sản phẩm thứ 6 vào giỏ hàng
8. Xác nhận tổng số sản phẩm được thêm vào giỏ

**Expected Results:**

1. Trang /books tải thành công
   2-7. Các sản phẩm có nút "Add to cart" được thêm thành công, những sản phẩm không có nút bị bỏ qua
2. Tổng số sản phẩm được thêm vào giỏ = 3 (vì chỉ 3 sản phẩm có nút "Add to cart")

### TC10: Xác nhận tất cả thông tin chi tiết của sản phẩm

**Steps:**

1. Truy cập trang /books
2. Lấy thông tin chi tiết của sản phẩm thứ 1: tiêu đề, hình ảnh, đánh giá, giá cũ, giá hiện tại, nút Add to cart
3. Lấy thông tin chi tiết của sản phẩm thứ 2
4. Lấy thông tin chi tiết của sản phẩm thứ 3
5. Lấy thông tin chi tiết của sản phẩm thứ 4
6. Lấy thông tin chi tiết của sản phẩm thứ 5
7. Lấy thông tin chi tiết của sản phẩm thứ 6

**Expected Results:**

1. Trang /books tải thành công
   2-7. Tất cả thông tin chi tiết của mỗi sản phẩm đều được hiển thị: - Tiêu đề sản phẩm - Hình ảnh (visible) - Đánh giá - Giá cũ - Giá hiện tại - Trạng thái nút Add to cart
