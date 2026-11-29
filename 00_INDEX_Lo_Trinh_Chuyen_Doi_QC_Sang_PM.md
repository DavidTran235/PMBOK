# Lộ Trình Chuyển Đổi QC → PM Quản Lý 3–6 Dự Án Maintenance (Chuẩn PMBOK® 8th Edition)

> **Tài liệu gốc tham chiếu:** *The Standard for Project Management* và *A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition* (ANSI/PMI 99-001-2025).  
> **Đối tượng sử dụng:** QC Engineer / QC Lead được bổ nhiệm làm Project Manager (PM) điều phối đồng thời **3–6 dự án đang trong giai đoạn Maintenance**.

---

## 1. Bản Đồ Bộ Tài Liệu Trong Workspace

Bộ tài liệu được thiết kế thành 5 phần liên kết chặt chẽ từ **tư duy chuẩn (Mindset & Principles)** → **chuẩn bị ra mắt (Onboarding Pack)** → **hệ khung thực thi (Execution Frameworks)** → **biểu mẫu dùng ngay (Templates)**:

| STT | File tài liệu | Mục đích sử dụng chính | Khi nào dùng |
| :--- | :--- | :--- | :--- |
| **00** | [00_INDEX_Lo_Trinh_Chuyen_Doi_QC_Sang_PM.md](file:///d:/OneDrive/Desktop/PM/00_INDEX_Lo_Trinh_Chuyen_Doi_QC_Sang_PM.md) | Bức tranh tổng thể, định vị chuyển đổi từ QC → PM, kế hoạch 30-60-90 ngày | Đọc đầu tiên để nắm cấu trúc & lộ trình hành động |
| **01** | [01_PMBOK8_Nen_Tang_Kien_Thuc_Chuan_PM.md](file:///d:/OneDrive/Desktop/PM/01_PMBOK8_Nen_Tang_Kien_Thuc_Chuan_PM.md) | Hệ thống hóa toàn bộ PMBOK 8th Edition (Value Delivery System, 6 Principles, 5 Focus Areas, 7 Performance Domains, 40 Processes, Tailoring, Procurement, AI) áp vào bối cảnh Maintenance | Nghiên cứu sâu & tra cứu chuẩn mực khi giải quyết bài toán dự án |
| **02** | [02_Bo_Tai_Lieu_Onboarding_An_Tuong.md](file:///d:/OneDrive/Desktop/PM/02_Bo_Tai_Lieu_Onboarding_An_Tuong.md) | Nhóm 7 tài liệu chuẩn bị cho buổi Onboarding với các anh chị liên quan + kịch bản trình bày, chiến lược giao tiếp theo *Directions of Influence* & bộ câu hỏi *Critical Thinking* | Chuẩn bị và điều phối các buổi Onboarding (Tuần 1–2) |
| **03** | [03_Frameworks_Thuc_Chi_Hanh_Du_An_Maintenance.md](file:///d:/OneDrive/Desktop/PM/03_Frameworks_Thuc_Chi_Hanh_Du_An_Maintenance.md) | 6 Execution Frameworks kết hợp PMBOK 8th Edition với Critical Thinking, Communication, DevOps/CI-CD, Multi-Project Flow & AI | Áp dụng hàng ngày để vận hành 3–6 dự án trơn tru |
| **04** | [04_Bo_Templates_Chuan_PM_Thuc_Chien.md](file:///d:/OneDrive/Desktop/PM/04_Bo_Templates_Chuan_PM_Thuc_Chien.md) | 10 Templates chuẩn hóa sẵn sàng copy vào Confluence/Notion/Jira/Excel để vận hành ngay | Sử dụng trực tiếp trong các cuộc họp, báo cáo và kiểm soát dự án |

---

## 2. Định Vị Chiến Lược: Chuyển Hóa Lợi Thế QC Thành Năng Lực PM Xuất Sắc

PMBOK® Guide — Eighth Edition đặt chất lượng và tư duy hệ thống ở vị trí trung tâm thông qua nguyên lý **Embed Quality Into Processes and Deliverables** (Standard, Mục 3.5) và **Adopt a Holistic View** (Standard, Mục 3.3). Xuất phát điểm từ **QC** không phải điểm yếu mà là **lợi thế cạnh tranh đặc biệt** nếu biết nâng tầm góc nhìn:

| Trục năng lực | Góc nhìn thuần QC (Trước đây) | Góc nhìn PM chuẩn PMBOK 8th Edition (Hiện tại) | Đòn bẩy chuyển hóa trong Maintenance (3–6 dự án) |
| :--- | :--- | :--- | :--- |
| **Mục tiêu tối thượng** | Tìm bug, đảm bảo sản phẩm đúng đặc tả (*Verification*) | Tạo **Business Value** và **Outcomes** vượt chi phí đầu tư (*ROI, SLA, Customer Satisfaction*) | Biến chất lượng thành thước đo giảm **Cost of Nonconformance** (External Failure/Warranty/Hotfix) |
| **Chất lượng** | Tập trung **Quality Control** (testing, defect tracking) | Cân bằng **Quality Assurance** (process audit, phòng ngừa) + **Quality Control** + *Shift-Left* | Thiết lập *Quality Gates*, *DoR (Full Kit)* và *DoD* thống nhất cho cả 3–6 dự án |
| **Phạm vi & Thay đổi** | Kiểm tra theo SRS/Test case đã chốt | Quản lý **Scope Baseline / Product Backlog**, phân biệt *Defect Repair* vs. *Change Request / Scope Creep* | Chặn thất thoát công sức (unbilled effort) bằng quy trình *Integrated Change Control* hoặc *Backlog Triage* |
| **Rủi ro & Sự cố** | Chú trọng bug severity/repro steps | Quản trị **Overall Project Risk**, phân biệt *Issue* (đã xảy ra) vs. *Risk* (chưa xảy ra), *Resilience* | Dùng dữ liệu lỗi lịch sử làm **Leading Indicators** để cảnh báo sớm rủi ro production & *Technical Debt* |
| **Tư duy điều phối** | Tập trung 1 sản phẩm / 1 sprint | Nhìn theo **System for Value Delivery** (Portfolios/Programs/Projects/Operations) & tối ưu tài nguyên dùng chung | Quản lý **3–6 dự án** như một *Mini-Program/Portfolio*: cân bằng tải (*Resource Leveling*), giảm *context switching* |
| **Giao tiếp & Ảnh hưởng** | Báo cáo bug, làm việc chủ yếu với Dev/BA | Quản trị **Stakeholders** đa chiều (*Upward, Sideward, Downward, Outward*) trong cấu trúc *Matrix* | Dùng bằng chứng khách quan (*Evidence-based*) + *Emotional Intelligence* để thuyết phục mà không cần quyền lực áp đặt |

---

## 3. Bản Chất "Dự Án Maintenance" Theo Lăng Kính PMBOK® 8th Edition

Một hiểu lầm phổ biến là coi *Maintenance* chỉ là "vận hành lặp lại". PMBOK® 8th Edition phân định rất rõ hai vùng giao thoa quan trọng:

1. **Vị trí trong Vòng đời Sản phẩm (*Product Life Cycle* — Standard, Mục 2.3, Hình 2-5):**  
   Sản phẩm đang ở giai đoạn **Maturity** (Trưởng thành). Lúc này tổ chức liên tục mở các sáng kiến/dự án dạng **Revisions / Enhancements** (nâng cấp tính năng, vá bảo mật, tối ưu hiệu năng, tuân thủ quy định mới) song song với hoạt động hỗ trợ hàng ngày.
2. **Giao điểm giữa *Operations Management* và *Project Management* (Standard, Mục 1.3.3):**  
   - **Operations (BAU - Business As Usual):** Giám sát hệ thống, xử lý ticket L1/L2, trực sự cố theo **SLA (Service-Level Agreement)** lặp đi lặp lại.  
   - **Projectized Work trong Maintenance:** Các đợt nâng cấp (*Release*), chuyển đổi hạ tầng/CI-CD, xử lý nợ kỹ thuật lớn (*Refactoring*), hoặc gói *Change Request (CR)* có điểm đầu/điểm cuối và tạo giá trị mới.  
   - **Hệ quả thực thi:** PM phải quản lý **Hybrid Model** — vừa giữ nhịp *Flow-based* (Kanban/SLA cho bug & ticket khẩn) vừa quản lý *Timeboxed/Predictive* cho các đợt Release/CR lớn, đồng thời bảo vệ team trước sự gián đoạn liên tục (*context switching*).

---

## 4. Lộ Trình Hành Động 30 – 60 – 90 Ngày Cho PM Mới Nhận 3–6 Dự Án

### Giai đoạn 1 (Ngày 1–30): **Stabilize & Discover — "Nhìn Toàn Cảnh, Chốt Đường Cơ Sở"**
- **Tuần 1:** Thu thập Business Documents, hợp đồng/SLA, kiến trúc hệ thống, pipeline CI/CD, backlog và lịch sử sự cố của cả 3–6 dự án (*Document Analysis*).
- **Tuần 2:** Tổ chức chuỗi buổi **Onboarding** (dùng Bộ tài liệu ở [File 02](file:///d:/OneDrive/Desktop/PM/02_Bo_Tai_Lieu_Onboarding_An_Tuong.md)) với Sponsor/PMO, Ops/DevOps/PM tiền nhiệm, Core Team và Khách hàng để chốt **Project Canvas**, **RACI**, **SLA**, và **Team Charter**.
- **Tuần 3–4:** Thiết lập **Multi-Project Information Radiator / Dashboard** hợp nhất 3–6 dự án (RAG Status, SLA compliance, Escaped Defects, Burn/Capacity). Thiết lập cơ chế **Triage** phân loại *Incident/Bug* vs. *CR*.

### Giai đoạn 2 (Ngày 31–60): **Standardize & Optimize — "Nhúng Chất Lượng, Thông Luồng DevOps"**
- Chuẩn hóa **Definition of Ready (Full Kit)** và **Definition of Done (DoD)** cho từng loại việc (Hotfix, Bug, CR).
- Áp dụng **Cost of Quality (CoQ)** & **Shift-Left** (automated regression tests, CI/CD quality gates, static analysis) để giảm chi phí sửa lỗi trên Production.
- Thực hiện **Resource Leveling / Cross-training** giữa 3–6 dự án để triệt tiêu *Single Point of Failure (SPOF)* (nhân sự giữ kiến thức độc quyền).
- Triển khai **In-Progress Postmortems / After-Action Reviews (AARs)** ngay sau mỗi sự cố P1/P2 hoặc mỗi đợt Release.

### Giai đoạn 3 (Ngày 61–90): **Scale Value & Predictability — "Dữ Liệu Hóa, Chủ Động Dự Báo"**
- Đo lường **Leading Indicators** (WIP age, Escaped Defect Rate, Lead Time, Cycle Time, Tech Debt Ratio) và báo cáo giá trị định lượng (**ROI / Cost Savings / SLA Attainment / NPS**) cho Leadership.
- Tích hợp **AI Assistance & Automation** (theo Appendix X3) vào tóm tắt họp, phân loại ticket, phân tích xu hướng rủi ro và soạn báo cáo định kỳ — có kiểm soát bảo mật dữ liệu.
- Đề xuất với Sponsor/Product Owner lộ trình **Technical Debt Reduction / Modernization** hoặc đóng gói gia hạn hợp đồng dựa trên dữ liệu hiệu suất thực tế.
