# Hướng dẫn Liên kết CMS & Cách đọc Tài liệu Quản trị CMS (CBT)

> **Hệ thống:** Chan Brothers Travel — Drupal CMS Admin  
> **URL quản trị:** https://dev-cms.cbt.kyanon.dev/  
> **Phạm vi tài liệu:** Nhóm tài liệu dành riêng cho **hệ thống CMS** (tách bạch hoàn toàn với nhóm tài liệu Web Build).  
> **Ngày cập nhật:** 06/12/2026

---

## 1. Cách đọc bộ tài liệu CMS

Bộ tài liệu Explore Testing cho CMS gồm 3 file:

1. **`CMS_Screen_Function_Inventory.xlsx`** (Bảng kiểm kê chức năng CMS):
   - **Sheet `CMS Overview & Architecture`**: Tổng quan kiến trúc Drupal CMS, tài khoản kiểm thử và các lưu ý QC cốt lõi.
   - **Sheet `CMS Screen & Module Matrix`**: Liệt kê chi tiết từng màn hình/module quản trị theo mã `CMS-01` → `CMS-18`, kèm URL chính xác, các nút/bộ lọc thao tác, mục đích sử dụng và phần ảnh hưởng tương ứng lên Web Build.
2. **`CMS_User_Manual_And_Guide.docx`** (Tài liệu hướng dẫn sử dụng CMS có ảnh chụp màn hình):
   - Hướng dẫn trực quan từng phân hệ quản trị (Content, Trip Management, Tour Booking, Homepage Config, Promotion, Destination, Travel Insurance, Webforms, Media...) kèm ảnh chụp màn hình thực tế.
3. **`CMS_Navigation_And_Doc_Guide.md`** (File hiện tại):
   - Giải thích luồng liên kết giữa các module trong CMS và cách dữ liệu từ CMS đồng bộ ra Web Build.

---

## 2. Sơ đồ liên kết các Module CMS & Tác động ra Web Build

```mermaid
flowchart LR
    Login["CMS-01: Login"] --> Toolbar["Admin Toolbar"]
    Toolbar --> PageCfg["CMS-11 to 12: Page Config"]
    Toolbar --> Trip["CMS-03 to 04: Trip Management"]
    Toolbar --> Dest["CMS-09: Destination Taxonomy"]
    Toolbar --> Insp["CMS-06 to 08: Inspiration"]
    Toolbar --> Ins["CMS-10: Travel Insurance"]
    Toolbar --> Webform["CMS-13: Webforms"]
    Toolbar --> Booking["CMS-05: Tour Booking Logs"]

    PageCfg -->|Banner and Popular Trips| WebHome["Web: Homepage and Static"]
    Trip -->|Sync Package or Manual Tours| WebTour["Web: Search and Tour Detail"]
    Dest -->|Region and Country Tree| WebDest["Web: Destinations"]
    Insp -->|Promotions, Brochures, Stories| WebInsp["Web: Inspirations"]
    WebTour -->|Customer Enquiry| Webform
    WebTour -->|Customer Booking| Booking
```

### Chi tiết ánh xạ dữ liệu CMS → Web Build:
- `CMS-11..12 (Page Config: /admin/pages/homepage, about-us, contact-us...)` → điều khiển **Banner Carousel, Dream Destinations, Popular Trips, Why Travel With Us** và các trang tĩnh trên Web Build.
- `CMS-03..04 (Trip Management: /admin/content/trip)` → đồng bộ Package Tours (`+ Sync Package Tour`) và quản lý Cruises / Free & Easy+ / Private Tours hiển thị lên **Search & Tour Detail**.
- `CMS-09 (Destination Taxonomy)` → điều khiển cây **Châu lục / Quốc gia** trên menu Destinations và các trang `/destinations/*`.
- `CMS-06..08 (Inspiration)` → điều khiển **Promotions, Brochures, Stories** và các tag khuyến mãi trên Tour Detail.
- `CMS-13 (Webforms)` & `CMS-05 (Tour Booking Logs)` → nhận và lưu trữ dữ liệu **Enquiry / Contact** và **Booking** phát sinh từ Web Build.

---

## 3. Lưu ý dành cho PM khi giải đáp khách hàng từ góc độ CMS

- **Quản lý nội dung Trang chủ:** Toàn bộ 9 slide Hero Banner, Dream Destinations, Popular Trips trên Web Build đều được bật/tắt và chỉnh sửa tại `CMS-11` (`/admin/pages/homepage`). Việc Web Build đang hiện *"Lorem Ipsum"* là do dữ liệu banner mẫu trong CMS chưa được xóa/thay thế.
- **Nguồn dữ liệu Tour:** Package Tours được đồng bộ tự động thông qua nút **`+ Sync Package Tour`** tại `/admin/content/trip`; trong khi Cruises, Free & Easy+, Private Tours được tạo và biên tập trực tiếp trong CMS.
- **Thu thập Enquiry & Booking:** Mọi form Enquiry trên Web Build được định nghĩa và lưu trữ Submission tại **Webforms** (`/admin/structure/webform`), còn các phiên đặt tour được ghi nhận tại **Tour Booking** (`/admin/content/tour_booking`).
