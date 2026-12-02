# Bảng Câu Hỏi Khai Thác Pain Point & Discovery — Dự Án TCC (Theo PMBOK)

> **Nguồn phân tích:** Email tóm tắt chuyển giao dự án TCC (gửi Trúc — 02/12/2026)  
> **Khung tham chiếu:** PMBOK Guide (Integration, Scope, Schedule, Cost, Quality, Resource, Communications, Risk/Security, Procurement, Stakeholder)  
> **Người lập:** Tan Tran (PM)  
> **Ngày lập:** 02/12/2026

---

## 1. Quy ước Trạng thái (Status)
- `Pending` — Chưa hỏi / chờ phiên làm việc
- `In Progress` — Đã gửi câu hỏi, đang chờ phản hồi
- `Blocked` — Cần quyết định từ cấp quản lý / khách hàng (Jasmine)
- `Done` — Đã chốt phương án

---

## 2. Bảng Tổng Hợp 22 Câu Hỏi PM Discovery & Pain Points

| STT | Title | Phạm vi (PMBOK) | Câu hỏi & Pain Point cần làm rõ | Trạng thái | Assign |
|---:|---|---|---|---|---|
| 1 | **Tiến độ & Điều kiện Go Live Drupal 11** | Integration & Schedule | Dự án `TCC017 – Drupal 11` (172.2 MDs) hiện đã hoàn thành bao nhiêu %, dự kiến Go Live chính xác ngày nào sau Giáng sinh 2026? Thời gian **Hypercare sau Go Live** kéo dài bao lâu và do Lead cũ hay Team Iris mới chịu trách nhiệm? | `Pending` | Delivery Lead (Cũ) & Hiếu Phạm |
| 2 | **Trạng thái ký hợp đồng Maintenance 2027** | Commercial & Scope | Hợp đồng **Maintenance 2027 (140 MDs)** đang ở giai đoạn nào (draft/review/chờ ký)? Thời hạn hợp đồng tính từ `01/01/2027 – 31/12/2027` phải không, và tăng +20 MDs so với 2026 là do bổ sung phạm vi nào? | `Pending` | Delivery Lead (Cũ) & Account |
| 3 | **Ranh giới giữa Maintenance (140 MDs) và Billable (>60+ MDs)** | Scope & Change Control | Các hạng mục năm 2027 (*AKS 1.35→1.37, React Native, Mass Comm Node/Next, Security upgrades, Enhancement, Module DN/LCE Attendance*) sẽ ký theo từng **CR/PO riêng** hay trừ vào gói Maintenance 140 MDs? Năm 2026 nhiều gói upgrade đang mang mã `TCC018` giống Maintenance — cách tách billing thực tế thế nào? | `Pending` | Delivery Lead (Cũ) & Account |
| 4 | **Hiện trạng 5 hệ thống & Độ phức tạp nghiệp vụ** | Scope & Knowledge | Trong 5 hệ thống (*ChMS, Courses, TCC App, TCC Web, Mass Comm*), hệ thống nào có logic nghiệp vụ phức tạp nhất và phát sinh nhiều ticket nhất? Đã có tài liệu **Architecture, ERD, Flow nghiệp vụ** cập nhật đến 2026 chưa? | `Pending` | Châu Phạm & Hiếu Phạm |
| 5 | **Lịch sử sự cố & Bài học kinh nghiệm (2019–2026)** | Knowledge & Risk | Khách hàng đặc biệt lo ngại mất **Knowledge tích lũy từ 2019**. Team có lưu trữ **Incident Log / Post-mortem / Known Issues** của các sự cố lớn và các đợt upgrade trước không để team mới học trước khi gặp Jasmine? | `Pending` | Châu Phạm & Hiếu Phạm |
| 6 | **Quy trình Bảo mật dữ liệu ~50,000 thành viên (PII / PDPA)** | Risk & Compliance | Dữ liệu ~50,000 thành viên (PII) đang được bảo vệ theo chuẩn nào (PDPA Singapore)? Môi trường Dev/UAT có dùng **dữ liệu thật hay đã ẩn danh (data masking)**? Những lỗi bảo mật nào từng được phát hiện trong đợt **Pentest 2026 (21 MDs)** và đã khắc phục hết chưa? | `Pending` | Hiếu Phạm & Nova (Dexter) |
| 7 | **Quy trình Deploy & Kiểm soát rủi ro Production** | Quality & Release | Email nhấn mạnh *quy trình deploy cần kiểm soát thật kỹ* vì chứa 50k PII. Hiện quy trình **CI/CD, Checklist deploy, Code Review, UAT Sign-off và Rollback Plan** cho từng hệ thống (Web, App, Mass Comm) đang vận hành ra sao? | `Pending` | Hiếu Phạm & Anh Nho |
| 8 | **Quy trình Onboarding & Xin Jasmine duyệt quyền truy cập** | Stakeholder & Security | Quy trình thông báo nhân sự mới để **Jasmine approve quyền truy cập** (Asana, Git, Cloud/Server, DB, VPN...) gồm những bước nào và mất trung bình bao lâu? Cần chuẩn bị mẫu NDA hay hồ sơ năng lực team mới gửi Jasmine không? | `Pending` | Delivery Lead (Cũ) & Châu Phạm |
| 9 | **Cơ cấu Resource bàn giao & Lấp khoảng trống Hiếu / Châu** | Resource Management | **Hiếu Phạm** đang shared với AEON và có tiếng Anh tốt cho họp Bi-Weekly; **Châu Phạm** đang gánh toàn bộ backlog & họp Weekly. Khi chuyển sang Iris, cần chính xác bao nhiêu FTE cho **PM, Drupal Dev, React Native Dev, Node/Next Dev, QC, DevOps** để đảm bảo không sụt giảm chất lượng? | `Pending` | Delivery Manager & Tam Le Minh |
| 10 | **Kế hoạch Shadowing & Timeline rút lui của Team cũ** | Integration & Transition | **Hiếu Phạm, Châu Phạm và Lead cũ** có thể dành bao nhiêu % thời gian để **Shadowing & Knowledge Transfer** cho team Iris trong Tháng 12/2026 – Tháng 01/2027? Tiêu chí nghiệm thu (Exit Criteria) để team mới chính thức đứng lớp họp với Jasmine là gì? | `Pending` | Delivery Manager & Delivery Lead (Cũ) |
| 11 | **Ranh giới trách nhiệm giữa KD và Nova (Infra Partner)** | Procurement & RACI | **Nova** (Dexter + 3 bạn) đang quản lý hạ tầng, còn **Anh Nho** hỗ trợ DevOps ad-hoc (`TCC016 – 20 MDs`). Đã có **Ma trận RACI** phân định rõ ranh giới xử lý sự cố hạ tầng/AKS/Redis/CSI giữa KD và Nova chưa? Nếu Nova chậm phản hồi làm ảnh hưởng SLA của KD thì xử lý thế nào? | `Pending` | Hiếu Phạm & Anh Nho |
| 12 | **Quản lý Ticket & SLA trên Asana** | Schedule & Operations | Mọi ticket maintenance đang chạy trên **Asana** (khác với Plane của CBx). Hợp đồng TCC quy định **SLA Response & Resolution** (P1–P4) cụ thể ra sao? Có áp dụng gói Standard hay 24/7 không? | `Pending` | Châu Phạm & Delivery Lead (Cũ) |
| 13 | **Cách ghi nhận & theo dõi Burn Rate (120 → 140 MDs)** | Cost Management | Hiện team log thời gian (Actual MDs) trên Asana hay công cụ riêng (Timesheet/Sheet)? Tỷ lệ tiêu thụ thực tế của gói **120 MDs năm 2026** đến tháng 12 là bao nhiêu % (dư hay vượt)? | `Pending` | Châu Phạm & Delivery Lead (Cũ) |
| 14 | **Phong cách làm việc & Kỳ vọng của Jasmine** | Stakeholder Management | **Jasmine** tham gia cả 2 team ChMS & App và có phong cách *hỏi rất kỹ để hiểu vấn đề*. Những điểm nhạy cảm/kỳ vọng ngầm nào của Jasmine (và Tammy, Kit Mei, Elizabeth, Gabriel) mà PM mới cần đặc biệt lưu ý khi dẫn dắt Weekly Meeting? | `Pending` | Delivery Lead (Cũ) & Châu Phạm |
| 15 | **Chuẩn bị cho Buổi họp Bi-Weekly (Tiếng Anh & Kỹ thuật)** | Communications | Trong buổi Bi-Weekly 3 bên (**KD / TCC / Nova**), tài liệu chuẩn bị trước họp gồm những gì (Monitoring report, Security patch list, AKS/Perf metrics)? Nhân sự nào bên Iris sẽ đảm nhận vai trò nói tiếng Anh kỹ thuật thay thế Hiếu Phạm? | `Pending` | Hiếu Phạm & Tam Le Minh |
| 16 | **Lộ trình các gói Upgrade kỹ thuật 2027** | Schedule & Tech Risk | Các gói upgrade 2027 (*AKS 1.35→1.37, React Native, Mass Comm Node.js/Next.js*) có mốc **End-of-Life (EOL)** bắt buộc nào từ Azure/Apple/Google không? Thứ tự ưu tiên triển khai theo từng Quý 2027 ra sao? | `Pending` | Hiếu Phạm & Nova (Dexter) |
| 17 | **Phạm vi & Yêu cầu Module mới: DN/LCE Attendance Taking** | Scope & Pipeline | Module **DN/LCE Attendance Taking** đã có BRD/Wireframe hay ước lượng effort sơ bộ chưa? Tích hợp vào `ChMS`, `TCC App` hay cả hai, và dự kiến kickoff khi nào trong năm 2027? | `Pending` | Delivery Lead (Cũ) & Châu Phạm |
| 18 | **Độ ổn định & Nợ kỹ thuật của TCC App & Mass Comm** | Quality & Tech Debt | Ngoài Drupal 11, hiện **TCC App** (React Native / Xcode) và **Mass Comm** (Node.js / Next.js) có đang tồn đọng nợ kỹ thuật, crash rate cao hoặc lỗi hiệu năng gửi tin nhắn hàng loạt nào không? | `Pending` | Hiếu Phạm & QC Team |
| 19 | **Quy trình Quản lý Tài khoản, Secrets & Offboarding** | Risk & Security | Toàn bộ thông tin đăng nhập môi trường, SSH/API key, Apple Developer/Google Play account của TCC đang được lưu ở đâu? Quy trình thu hồi quyền khi nhân sự KD cũ rút khỏi dự án là gì? | `Pending` | Hiếu Phạm & Anh Nho |
| 20 | **Kế hoạch Backup, Disaster Recovery (DR) & Alarm** | Risk & Operations | Với 50k thành viên, cơ chế **Backup/Restore CSI Database & Redis**, hệ thống **Monitoring/Alarm** và chỉ tiêu **RTO/RPO** do Nova hay KD chịu trách nhiệm giám sát? | `Pending` | Hiếu Phạm & Nova (Dexter) |
| 21 | **Quản lý Tài sản Test & Môi trường Staging/UAT** | Quality Management | Cả 5 hệ thống (*ChMS, Courses, App, Web, Mass Comm*) có đầy đủ môi trường **Dev / Staging / UAT / PROD** và bộ **Regression Test Cases** chuẩn không? | `Pending` | Châu Phạm & QC Lead |
| 22 | **Đánh giá sơ bộ Tổng ngân sách 2027 (> 200 MDs)** | Cost & Forecasting | Ngoài 140 MDs Maintenance, dự kiến ngân sách của từng gói Upgrade + Module DN/LCE khoảng bao nhiêu MDs (tổng thực tế có thể lên 250–350 MDs)? Kế hoạch phân bổ dòng tiền & nhân sự theo từng quý 2027 ra sao? | `Pending` | Delivery Lead (Cũ) & Delivery Manager |

---

## 3. Lộ Trình Khai Thác Đề Xuất (3 Waves)

1. **Wave 1 — Nội bộ Lãnh đạo & Chuyển giao (Delivery Lead cũ, DM, Tam Le Minh):**
   - Chốt các câu `1, 2, 3, 8, 9, 10, 22` (Resource PM/Dev/QC, lịch Go Live Drupal 11, ký Maintenance 2027, thông báo Jasmine).
2. **Wave 2 — Nội bộ Vận hành & Kỹ thuật (Hiếu Phạm, Châu Phạm, Anh Nho):**
   - Chốt các câu `4, 5, 6, 7, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21` (Knowledge Base 7 năm, bảo mật 50k PII, quy trình Deploy, Asana SLA, phong cách Jasmine, chuẩn bị Bi-Weekly với Nova).
3. **Wave 3 — Đồng bộ Khách hàng & Đối tác (Jasmine, Team ChMS/App, Nova - Dexter):**
   - Ra mắt team mới cùng kế hoạch Shadowing cam kết giữ vững Knowledge, xin duyệt quyền truy cập và chốt roadmap các gói Upgrade + Module DN/LCE năm 2027.

---

*Tài liệu phục vụ PM Discovery & Transition Planning — Kyanon Digital (TCC Account)*

