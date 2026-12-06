# Hướng dẫn Liên kết Màn hình & Cách đọc Tài liệu Web Build (CBT)

> **Hệ thống:** Chan Brothers Travel Singapore — Web Build  
> **URL kiểm thử:** https://dev-web.cbt.kyanon.dev/  
> **Phạm vi tài liệu:** Nhóm tài liệu dành riêng cho **Web Build** (tách bạch hoàn toàn với nhóm tài liệu CMS).  
> **Ngày cập nhật:** 06/12/2026

---

## 1. Cách đọc bộ tài liệu Web Build

Bộ tài liệu Explore Testing cho Web Build gồm 3 file phối hợp với nhau:

1. **`Web_Build_Screen_Function_Inventory.xlsx`** (Bảng kiểm kê chức năng):
   - **Sheet `Overview & QC Summary`**: Tóm tắt phạm vi đã quét và các lỗi/vấn đề QC phát hiện ngay trên môi trường DEV (để PM nắm nhanh trước khi họp hoặc trả lời khách).
   - **Sheet `Screen & Function Matrix`**: Liệt kê từng màn hình theo mã `WEB-01` → `WEB-30`, kèm URL chính xác, toàn bộ nút/ô nhập liệu/tab trên UI, mục đích nghiệp vụ chi tiết và luồng liên kết. Dùng file này khi cần tra cứu nhanh *"Màn hình X có nút gì, dùng để làm gì?"*.
   - **Sheet `TAM Matrix Reference (TA)`**: Tóm tắt ma trận phân quyền theo Entity (`CBT`, `CBAP`, `CWL`, `CWH`) và Department từ file gốc `[CBT x KD] TAM_Matrix.xlsx`, giúp PM hiểu sự khác biệt về hiển thị nút thanh toán / Payment Link / Enquiry giữa các nhóm Travel Agent.

2. **`Web_Build_User_Manual_And_Guide.docx`** (Tài liệu hướng dẫn sử dụng có ảnh chụp màn hình):
   - Trình bày tuần tự theo luồng trải nghiệm người dùng từ Trang chủ → Tìm kiếm/Điểm đến/Loại hình → Chi tiết Tour → Công cụ cá nhân (Compare, Wish List, Brochure) → Tra cứu Booking / Đăng nhập Thành viên → Trang Hỗ trợ.
   - Mỗi phần đều kèm **ảnh chụp màn hình thực tế** trên `dev-web.cbt.kyanon.dev` để PM dễ hình dung và giải thích trực quan cho khách hàng.

3. **`Web_Build_Navigation_And_Doc_Guide.md`** (File hiện tại):
   - Giải thích sơ đồ liên kết giữa các màn hình trên Web Build và cách kết hợp bộ tài liệu.

---

## 2. Sơ đồ liên kết giữa các màn hình (Navigation Flow)

```mermaid
flowchart LR
    Home["WEB-02: Homepage"] -->|Trip Finder or Search| Search["WEB-03: Search"]
    Home -->|Menu DESTINATIONS| Region["WEB-04: Region"]
    Region --> Country["WEB-05: Country"]
    Home -->|Menu TRAVEL STYLES| Styles["WEB-06 to 09: Travel Styles"]
    Home -->|Menu INSPIRATIONS| Insp["WEB-16 to 19: Inspirations"]
    Home -->|Booking Retrieval| Retrieval["WEB-20: Booking Tracking"]
    Home -->|Log In or Sign Up| Login["WEB-21: Travel Club Login"]
    Home -->|Header or Footer| Support["WEB-22 to 29: Support Pages"]

    Search -->|Click Tour| Detail["WEB-10: Tour Detail"]
    Country -->|Click Tour| Detail
    Styles -->|Click Tour| Detail

    Detail -->|CHECK AVAILABILITY| Dates["WEB-11: Dates and Prices"]
    Detail -->|ENQUIRE NOW| Enquire["WEB-12: Enquire Modal"]
    Enquire -->|LOGIN NOW| Login
    Detail -->|ADD TO COMPARE| Compare["WEB-13: Compare Trips"]
    Detail -->|ADD TO WISHLIST| Wishlist["WEB-14: Wish List"]
    Detail -->|ADD TO BROCHURE| Brochure["WEB-15: Your Brochure"]

    Login -->|Authenticated| Member["WEB-31 to 35: Member Portal"]
```

### Chi tiết các luồng điều hướng chính:
1. **Luồng tìm kiếm & khám phá Tour:** `WEB-02 (Homepage)` → `WEB-03 (Search /search)` hoặc `WEB-04..05 (Destinations)` hoặc `WEB-06..09 (Travel Styles)` → `WEB-10 (Tour Detail)`.
2. **Luồng đặt tour & hỏi thông tin:** `WEB-10 (Tour Detail)` → bấm **CHECK AVAILABILITY** mở `WEB-11 (Tab Dates & Prices)` để chọn ngày khởi hành; hoặc bấm **ENQUIRE NOW** mở `WEB-12 (Modal Member vs Guest)`.
3. **Luồng công cụ khách hàng:** Từ `WEB-03` hoặc `WEB-10`, khách có thể thêm tour vào `WEB-13 (Compare Trips — tối đa 3 tour)`, `WEB-14 (Wish List — 4 tab nội dung)`, hoặc `WEB-15 (Your Brochure — /customization-itinerary)`.
4. **Luồng Thành viên & Tra cứu:** Từ Header bấm **Log In / Sign Up** (`WEB-21`) để vào `WEB-31..35 (Member Portal: Profile, Rewards, Bookings, Enquiries)`; hoặc bấm **Booking Retrieval** (`WEB-20`) để tra cứu nhanh bằng Email + Booking Number + reCAPTCHA.

---

## 3. Điểm lưu ý cho PM khi giải đáp khách hàng

- **Luồng Đặt tour & Hỏi tour:** Khách hàng xem tour tại `WEB-10` → bấm `CHECK AVAILABILITY` để lọc ngày khởi hành & giá (`WEB-11`) hoặc bấm `ENQUIRE NOW` (`WEB-12`) để đăng nhập thành viên / tiếp tục dạng Guest.
- **Công cụ giữ chân khách hàng:** Website hỗ trợ 3 công cụ song song trên Header và Tour Detail là **Compare Trips** (tối đa 3 tour), **Wish List** (4 loại nội dung: Trips, Promotions, Brochures, Stories) và **Your Brochure** (`/customization-itinerary`).
- **Tra cứu không cần đăng nhập:** Khách có thể dùng **Booking Retrieval** (`WEB-20`) với Email + Booking Number + reCAPTCHA.
- **Các lỗi DEV cần lưu ý (chưa nên demo trực tiếp nếu chưa fix):**
  1. `/contact-us/travel-insurance` đang hiển thị *"This Page Is Off-Grid"* (404).
  2. Hero Banner Trang chủ đang có text mẫu *"LOREM IPSUM"*, *"TESTTT1"*, link *lipsum.com*.
  3. Thẻ `<title>` của FAQ và Terms & Conditions đang bị gắn nhầm tiền tố *"Privacy Policy -"*.
