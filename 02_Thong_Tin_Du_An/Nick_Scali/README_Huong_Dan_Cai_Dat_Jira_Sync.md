# Hướng Dẫn Cài Đặt Tool Đồng Bộ Jira → Google Sheets (1-Click Cuối Ngày)

> **Áp dụng cho:** Dự án **Nick Scali Production Support (Annex 7)** — `https://nickscali.atlassian.net` (`WWS`, `OP`, `WDP`)  
> **File mã nguồn:** [Nick_Scali_Jira_Sync.gs](./Nick_Scali_Jira_Sync.gs)  
> **Bảo mật (Tuân thủ Annex 7 §5.2):** Email & Atlassian API Token được lưu **riêng tư trong `UserProperties`** theo từng tài khoản Google, **KHÔNG lưu trong code** và không ai khác xem được token của bạn.

---

## 1. Tính năng của Tool
- **1-Click Cập nhật cuối ngày** (qua nút bấm ngay trên Sheet hoặc menu `🔄 Nick Scali Jira → ⚡ Cập nhật từ Jira ngay`).
- **Tự động kéo dữ liệu từ Jira Cloud API v3** (`/rest/api/3/search/jql`), tự phân trang (hỗ trợ tối đa 2,000 tickets).
- **Tự tạo & làm mới 2 tab chuẩn Annex 7:**
  1. **`Daily_Dashboard`** — Tổng số ticket đang mở, số **P1 Critical / P2 High** đang mở, ticket tạo/đóng trong ngày (theo giờ Sydney), số `pir-action` đang mở, phân bổ theo Project (`WWS, OP, WDP`) & Status.
  2. **`Jira_Tickets`** — Toàn bộ danh sách ticket có **link bấm trực tiếp sang Jira**, tự quy đổi **Annex 7 SLA Tier (P1–P4)**, gắn cờ **PIR Required (3 BDs)**, tính **Age (Hours)** và tô màu theo mức độ ưu tiên.
- **Tùy chọn Tự động đồng bộ 18:00 mỗi ngày** (nếu cuối ngày bạn bận họp quên bấm).

---

## 2. Cài Đặt Trong 3 Phút (Làm 1 Lần Duy Nhất)

### Bước 1: Tạo Atlassian API Token
1. Truy cập: https://id.atlassian.com/manage-profile/security/api-tokens
2. Bấm **Create API token** → đặt tên `NickScali-Sheet-Sync` → **Copy token** *(chỉ hiển thị 1 lần)*.

### Bước 2: Dán code vào Google Sheets
1. Mở file Google Sheets theo dõi dự án Nick Scali của bạn (hoặc tạo file mới).
2. Trên thanh menu chọn **Extensions → Apps Script** *(Tiện ích mở rộng → Apps Script)*.
3. Xóa code mặc định trong `Code.gs`, copy toàn bộ nội dung file [Nick_Scali_Jira_Sync.gs](./Nick_Scali_Jira_Sync.gs) dán vào → bấm **Save (Ctrl+S)** → đặt tên project `Nick Scali Jira Sync`.
4. Đóng tab Apps Script và **F5 tải lại file Google Sheets** → bạn sẽ thấy menu mới **`🔄 Nick Scali Jira`** xuất hiện trên thanh công cụ!

### Bước 3: Kết nối Jira (1 lần duy nhất)
1. Bấm menu **`🔄 Nick Scali Jira` → `🔑 Cài đặt kết nối Jira`**.
   - *(Lần đầu Google sẽ hỏi cấp quyền chạy script → chọn tài khoản của bạn → Advanced → Go to Nick Scali Jira Sync → Allow).*
2. Nhập lần lượt 4 hộp thoại:
   - **Jira Base URL:** `https://nickscali.atlassian.net`
   - **Atlassian Email:** Email bạn dùng đăng nhập Jira Nick Scali.
   - **API Token:** Dán token đã tạo ở Bước 1.
   - **JQL Filter:** Bấm **OK** để dùng bộ lọc mặc định chuẩn Annex 7:
     ```sql
     project IN (WWS, OP, WDP) AND (issuetype IN (Bug, Incident) OR priority IN (Highest, High, Critical, P1, P2) OR labels = "pir-action") AND updated >= -30d ORDER BY updated DESC
     ```
3. Bấm **`🧪 Kiểm tra kết nối`** để xác nhận thành công → bấm **`⚡ Cập nhật từ Jira ngay`**!

### Bước 4: Tạo nút bấm 1-Click ngay trên Sheet (Tuỳ chọn — Rất tiện!)
1. Vào tab **`Daily_Dashboard`** → chọn menu **Insert → Drawing** *(Chèn → Bản vẽ)*.
2. Vẽ 1 hình chữ nhật bo góc, gõ chữ **`🔄 Cập nhật từ Jira`**, tô màu đỏ/xanh → bấm **Save and Close**.
3. Kéo nút vào góc phải phía trên (ô `D4:E5`), bấm vào **dấu 3 chấm (`⋮`)** góc trên phải của nút → chọn **Assign script** *(Gán tập lệnh)* → gõ chính xác:
   ```text
   syncNickScaliJira
   ```
4. Xong! Từ nay mỗi cuối ngày bạn chỉ cần mở Sheet và **bấm đúng 1 click vào nút đó** (hoặc bật **`⏰ Bật tự động cập nhật cuối ngày (18:00 VN)`** trong menu).

---

## 3. Phương Án Thay Thế (Nếu IT Nick Scali Yêu Cầu Add-on Chính Hãng)
Nếu **Josh Wong (Nick Scali IT)** không cho phép dùng Personal API Token qua Apps Script tùy chỉnh, bạn có thể cài Add-on chính chủ miễn phí của Atlassian trên Google Workspace Marketplace:
- Tên Add-on: **Jira Cloud for Sheets** *(do Atlassian phát hành)*
- Cách dùng: `Extensions → Add-ons → Get add-ons` → tìm `Jira Cloud for Sheets` → kết nối `nickscali.atlassian.net` bằng OAuth → dán đúng câu JQL ở Bước 3 và bật lịch Refresh hằng ngày.

