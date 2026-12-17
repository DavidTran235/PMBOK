# Kế Hoạch Diễn Tập Rollback & Restore + Checklist Quản Trị Dịch Vụ (Service Manager) — Nick Scali

> **Người lập:** Tan Tran — Project Manager / Service Manager  
> **Ngày lập:** 18/12/2026  
> **Mục tiêu cốt lõi:**  
> 1. **Chứng minh với Josh Wong** rằng đội ngũ Kyanon Digital (KD) đã nắm vững kiến trúc hệ thống (Website AU/NZ/UK/Plush, WebHub, Magento, D3/ERP, Adyen, Buildkite/AWS), hiểu rõ ranh giới **SoD (Segregation of Duties)** và có đủ năng lực **Rollback & Restore** an toàn trước Go-Live (**21/12/2026**) và cao điểm **Boxing Day (26/12/2026)**.  
> 2. **Chuẩn hóa bộ Checklist hành động cho Service Manager** nhằm duy trì niềm tin của khách hàng (Josh, Elliot, Eitan) và đảm bảo vận hành thông suốt trong suốt thời hạn hợp đồng (6 tháng đầu + gia hạn).

---

## PHẦN 1: KẾ HOẠCH DIỄN TẬP ROLLBACK & RESTORE (CHỨNG MINH NĂNG LỰC VỚI JOSH)

### 1.1. Hiện Trạng & Khoảng Trống Cần Đóng Trước Khi Diễn Tập
Dựa trên **Production Readiness Checklist** và email trao đổi với **Elliot Scali / Josh Wong (17/12/2026)**:
- **Đã hoàn thành (`Done`):** Quyền truy cập Slack (`#nickscali-infra-alerts`, `#kyanon-nickscali`, `#jira-notifications`) và Jira/Confluence (`OP`, `WWS`, `WDP`).
- **Đang chờ đóng (`Not Started` — Cần chốt với Josh/iCube):**
  1. `AWS console access` (read-only tối thiểu cho Primary & Backup, gồm VPC/network và CloudWatch).
  2. `Datadog and production logs` (read-only, link dashboard & log/APM cho Website và WebHub).
  3. `Deployment and rollback handover` (Buildkite pipeline, các bước deploy/rollback, tiêu chí quyết định, post-recovery checks, quyền Git/CI).
  4. `Backup and restore evidence` (quy trình restore hiện tại, người chịu trách nhiệm restore, bằng chứng lần test restore gần nhất).
  5. `Production recovery permissions` (ai duyệt và ai thực thi restart, scaling, rollback, restore; khi nào escalate sang **iCube**).

> [!IMPORTANT]
> **Nguyên tắc sống còn:** Không tự ý chạy test/rollback trên môi trường Production thật. Diễn tập phải thực hiện trên **Staging / Sandbox** hoặc theo hình thức **Walkthrough + Live Simulation** có sự chứng kiến hoặc xác nhận của **Josh Wong / iCube**.

---

### 1.2. Mục Tiêu Chứng Minh Với Josh (4 Proof Points)
Buổi diễn tập và bộ tài liệu sau diễn tập phải trả lời rõ 4 câu hỏi mà Josh quan tâm nhất:
1. **KD có biết chính xác hệ thống đang chạy gì và ở đâu không?** (Nắm rõ AWS services, Buildkite pipelines, Next.js vs Magento vs WebHub, và các điểm tích hợp D3/Adyen/Nosto).
2. **KD có biết khi nào được làm và khi nào phải xin phép không?** (Tuân thủ tuyệt đối **SoD**: L1/L2 không tự ý đụng PROD; mọi thao tác Rollback/Restore PROD phải có **Josh Wong phê duyệt**).
3. **KD có biết cách Rollback/Restore nhanh, sạch và không làm hỏng market khác không?** (Phân biệt rõ AU, NZ, UK, Plush; có bước **Post-Recovery Verification** rõ ràng).
4. **KD có biết cách phối hợp với iCube trong giai đoạn chuyển giao (Stage A) không?** (Biết lúc nào pause SLA Restore clock, nhưng vẫn giữ nhịp **Update 30 phút/lần** trên Slack).

---

### 1.3. Các Kịch Bản Diễn Tập Trọng Tâm (4 Kịch Bản)

| Mã | Kịch bản diễn tập | Mục tiêu kỹ thuật & Vận hành | Dữ liệu / Công cụ cần dùng |
|---|---|---|---|
| **DR-01** | **CI/CD Rollback (Buildkite — Website / WebHub)** | Giả lập release mới gây lỗi 500/checkout trên 1 market (vd: UK hoặc AU). Thực hiện: Triage log → Xác định commit/build lỗi → Xin **Josh approve Rollback** → Chạy rollback trên Buildkite (hoặc giả lập trên Staging) → Verify healthcheck & checkout. | Buildkite pipeline, Datadog/CloudWatch logs, Slack `#kyanon-nickscali`, Jira `WWS`/`OP`. |
| **DR-02** | **Backup & Restore (Database / Media / Config)** | Giả lập sự cố mất/hỏng dữ liệu cấu hình hoặc bảng dữ liệu quan trọng trên Magento/WebHub. Thực hiện: Xác định **RPO/RTO**, kiểm tra bản snapshot/backup gần nhất, xác định **Restore Owner** (KD vs iCube), chạy quy trình restore trên Staging/Sandbox và kiểm tra tính toàn vẹn dữ liệu. | AWS RDS/S3 snapshot policy, Backup runbook, Checklist post-restore. |
| **DR-03** | **Service Restart, Scaling & Cache Purge (No-Code Recovery)** | Giả lập nghẽn tải (giống cảnh báo `ALARM: Elasticache` hoặc burst lỗi dịp sale). Thực hiện: Đọc CloudWatch/Datadog → Phân biệt lỗi hạ tầng vs lỗi 3rd-party (D3 API, Adyen) → Thực hiện restart/scale/clear cache (`WHPRODUCT`, `MGCOLOR`) theo đúng phạm vi được phép. | AWS CloudWatch, Better Stack, Datadog, Magento Admin / Back-Office Guide. |
| **DR-04** | **Escalation sang iCube & SLA Clock Governance** | Giả lập sự cố vượt quyền hạn của KD trong Stage A (cần quyền PROD của iCube). Thực hiện: Ack ≤5p → Response ≤15p → Escalate L2 (`Tuấn Phan` ≤15p) → Escalate iCube & log **Clock Pause (Restore)** trên Slack → Giữ nhịp cập nhật **30p/lần** → Lập **PIR** sau khôi phục. | Slack `#nickscali-infra-alerts`, `#kyanon-nickscali`, Jira `WWS`. |

---

### 1.4. Phân Công Vai Trò (Ai Làm Gì?)

| Vai trò | Nhân sự phụ trách | Trách nhiệm cụ thể trong vụ Rollback & Restore |
|---|---|---|
| **Service Manager / Điều phối chính** | **Tan Tran** | • Làm đầu mối gửi kế hoạch diễn tập & chốt lịch với **Josh Wong**.<br>• Điều phối buổi diễn tập (bấm giờ SLA: 5p/15p/30p/2h).<br>• Tổng hợp **Biên bản & Bằng chứng diễn tập (Evidence Pack)** gửi Josh ký xác nhận trước Go-Live. |
| **Senior DevOps Lead (L2 Escalation)** | **Tuấn Phan** | • Chủ trì kỹ thuật cho **DR-01 (Buildkite Rollback)** và **DR-02 (Backup/Restore)**.<br>• Rà soát toàn bộ Buildkite pipeline, AWS snapshot/backup policy, và ma trận phân quyền PROD.<br>• Trực tiếp trình bày/demo cho Josh thấy KD nắm rõ kiến trúc & thao tác khôi phục. |
| **DevOps Support (L2)** | **Võ Tâm Anh** | • Hỗ trợ **Tuấn Phan** kiểm tra AWS CloudWatch, Datadog, Better Stack.<br>• Thực hiện **DR-03 (Restart/Scaling/Cache)** và ghi nhận log/screenshot bằng chứng trước & sau khôi phục. |
| **L3 App / Integration Lead** | **Lê Minh Tâm** | • Chịu trách nhiệm xác minh ở tầng ứng dụng (Next.js, Magento, WebHub) sau khi Rollback/Restore.<br>• Kiểm tra các luồng tích hợp nhạy cảm: **Adyen checkout, D3 order sync, Nosto, Product Feeds**. |
| **Support L1/L2 (Trực ca)** | **Nguyễn Hoàng Anh / Lê Phước Bin** | • Thực hành tiếp nhận alert (≤5p), phản hồi khách hàng (≤15p), tạo ticket Jira `WWS`, và cập nhật tiến độ mỗi **30 phút**.<br>• Thực hiện **Post-Recovery Smoke Test** (kiểm tra storefront, login WebHub, tạo quote thử). |
| **PM / Roster Coordinator** | **Linh & Trúc Chung** | • Chuẩn bị môi trường Jira/Slack giả lập (Sandbox) cho buổi chạy thử.<br>• Ghi nhận timeline thực tế, cập nhật trạng thái vào Sheet `04. Diễn tập ca trực` và chuẩn bị mẫu **PIR (Post-Incident Review)**. |

---

### 1.5. Kế Hoạch Thực Hiện Chi Tiết (Timeline Hành Động)

| Giai đoạn | Thời gian đề xuất | Hoạt động chính | Đầu ra (Deliverable) |
|---|---|---|---|
| **Bước 1: Chốt đầu vào với Josh/Elliot** | **18/12 (Sáng)** | • Follow up email đã gửi Josh: xin quyền read-only AWS/CloudWatch, Datadog, Buildkite/Git, tài liệu Backup/Restore hiện tại và xác nhận luồng duyệt SoD.<br>• Xin Elliot mở quyền đọc `Website and WebHub Back-Office Guide`. | Quyền truy cập đủ cho Primary & Backup; xác nhận bằng văn bản về luồng duyệt PROD. |
| **Bước 2: Dry-run nội bộ (Kyanon Team)** | **18/12 (Chiều)** | • `Tuấn Phan` + `Tâm Anh` + `Tâm Lê` + `Hoàng Anh/Bin` chạy thử 4 kịch bản `DR-01` → `DR-04` trên Staging/Sandbox.<br>• `Tan Tran` bấm giờ và kiểm tra các bước Post-Recovery Check. | Bảng kết quả Dry-run nội bộ + Danh sách câu hỏi/điểm mờ còn lại (nếu có). |
| **Bước 3: Live Walkthrough / Demo với Josh** | **19/12 (Sáng)** | • Họp 45–60 phút với **Josh Wong** (và đại diện iCube nếu cần).<br>• KD trình bày sơ đồ hệ thống đã nắm, demo quy trình Rollback Buildkite + Restore + Escalation & SoD.<br>• Thực hiện **Alert Test** (1 Better Stack + 1 CloudWatch) theo đúng đề xuất trong email. | Josh xác nhận KD hiểu đúng kiến trúc, đúng quy trình duyệt và đạt chuẩn Go-Live. |
| **Bước 4: Chốt Evidence Pack** | **19/12 (Chiều)** | • Đóng gói tài liệu **Rollback & Restore Runbook + Evidence** (kèm screenshot log, timestamp, checklist smoke test) gửi lên Confluence/Email cho Josh. | Hồ sơ nghiệm thu sẵn sàng cho Go-Live `21/12/2026`. |

---

### 1.6. Tiêu Chí Nghiệm Thu (Exit Criteria) Để Josh Tin Tưởng
- [ ] **100% kịch bản `DR-01` → `DR-04` chạy thông suốt** trên Staging/Sandbox, không nhầm market (AU/NZ/UK/Plush).
- [ ] **Thời gian phản ứng đạt chuẩn Annex 7:** Ack alert ≤ 5p, Response ≤ 15p, Escalate L2 ≤ 15p, Update đều đặn 30p/lần.
- [ ] **Tuân thủ SoD 100%:** Có bước xin phê duyệt của **Josh Wong** trước mọi thay đổi PROD.
- [ ] **Có Checklist Post-Recovery rõ ràng:** Kiểm tra được Storefront, Adyen Checkout, WebHub Login, D3 Order Sync sau khi rollback/restore.

---

## PHẦN 2: CHECKLIST CỦA PROJECT MANAGER / SERVICE MANAGER (`TAN TRAN`)

> **Vai trò:** `Tan Tran – Service Manager` — Điều phối Service Governance, Monthly Scorecard/Reporting, Monthly Reviews và Follow-up Actions.  
> **Mục tiêu:** Tạo sự an tâm tuyệt đối cho phía Nick Scali (Josh, Elliot, Eitan) và giúp team KD vận hành trơn tru, **không dính Red Month**, **không bị phạt 5–20% Service Credit** trong suốt thời hạn hợp đồng.

### Nhóm A: Pre-Go-Live & Transition (18/12 – 20/12/2026) — Tạo Niềm Tin Ban Đầu
- [ ] **Đóng toàn bộ mục `Not Started` trên Readiness Checklist:** Follow up quyết liệt với Josh & Elliot để có đủ quyền AWS, Datadog, Buildkite, Back-Office Guide trước 19/12.
- [ ] **Hoàn tất Alert Test:** Phối hợp Josh bắn 1 test alert Better Stack + 1 test alert CloudWatch, xác nhận team Ack ≤ 5p trên `#nickscali-infra-alerts` và log ticket Jira `WWS`.
- [ ] **Tổ chức & Nghiệm thu Diễn tập Rollback/Restore:** Chốt Evidence Pack gửi Josh ký xác nhận (Phần 1).
- [ ] **Chốt Incident Response & Comms Runbook:** Gửi bản chuẩn hóa cho Josh phê duyệt (đặc biệt là luồng escalation Level 4: Josh / Elliot / Eitan và quy tắc phối hợp iCube).
- [ ] **Khóa Roster Go-Live & Boxing Day (21/12 – 31/12):** Đảm bảo 100% ca trực có người đạt chuẩn `Certified P1 Primary`, có Backup rõ ràng, không để xảy ra **No-Show**.
- [ ] **Rà soát Open Incidents / Known Issues:** Lấy danh sách các lỗi đang mở từ Elliot (vd: lỗi UK Website deployment, Nosto sync, hoặc lỗi ERP/D3 `No EzeScan document` đang active từ 12/12) để bàn giao cho ca trực đầu tiên.

### Nhóm B: Go-Live & Cao Điểm Boxing Day (21/12 – 31/12/2026 — Zero Grace Period)
- [ ] **Daily Standup / Shift Handover Check (15 phút/ngày):** Kiểm tra bàn giao ca sáng/tối, đảm bảo không có ticket P1/P2 bị rơi nhịp cập nhật 30p/2h.
- [ ] **Giám sát chặt chẽ quy tắc Clock Pause:** Nhắc team chỉ pause **Restore clock** khi chờ iCube/3rd-party (Adyen, D3) và **phải log rõ trên Slack**; tuyệt đối không pause **Response** và **Update 30p**.
- [ ] **Theo dõi Release Freeze:** Đảm bảo không có release không khẩn cấp nào được đẩy lên PROD vào cuối tuần cao điểm / Boxing Day nếu chưa có duyệt bằng văn bản của Josh.
- [ ] **Quản trị PIR (Post-Incident Review):** Nếu có bất kỳ P1 nào xảy ra, trực tiếp đôn đốc `Tuấn Phan` / `Tâm Lê` hoàn thành RCA/PIR gửi khách hàng **trong vòng ≤ 3 ngày làm việc**.

### Nhóm C: Vận Hành Định Kỳ Hàng Tuần & Hàng Tháng (Service Governance)
- [ ] **Weekly Service Sync (30 phút/tuần với Josh/Elliot):**
  - Review các ticket P1/P2 trong tuần, các lỗi lặp lại, và tiến độ bàn giao từ iCube (Stage A → Stage B).
  - Rà soát các thay đổi/release sắp tới để team Support chủ động nắm thông tin (tránh bị động như các đợt spike ticket sau release trước đây).
- [ ] **Monthly Scorecard & SLA Reporting (Chốt số liệu ngày 1–3 đầu tháng):**
  - Tổng hợp dữ liệu từ Jira `WWS`/`OP`/`WDP` và Slack (tận dụng script `Nick_Scali_Jira_Sync.gs` & `Nick_Scali_Support_SLA_Dashboard.html`).
  - Đối soát chính xác các chỉ số **Measure #1 → #7** (Ack 5p, Response 15p, Restore 2h, Update 30p, PIR ≤3 ngày) để chứng minh trạng thái **Green Month**.
- [ ] **Monthly Service Review Meeting (MSR):**
  - Trình bày Scorecard, phân tích xu hướng ticket (Ticket Trend), đề xuất giải pháp giảm tải cho cả hai bên.
  - Ghi nhận **Action Items** có người chịu trách nhiệm (Owner) và hạn chót (Due Date) rõ ràng.
- [ ] **Theo dõi Follow-up Actions:** Đảm bảo 100% Action Items từ cuộc họp tháng trước được đóng hoặc cập nhật tiến độ đúng hạn trước kỳ họp tháng sau.

### Nhóm D: Cải Tiến Liên Tục & Giảm Tải Vận Hành (Continual Improvement)
- [ ] **Phân tách & Chuẩn hóa Tài liệu (theo quyết định 16/12 của Elliot):**
  - Phối hợp với **Braydon** và **Elliot** tách Confluence thành 2 luồng rõ ràng: (1) **Back-Office Guide** và (2) **Store Troubleshooting FAQ**.
  - Đưa các lỗi phổ biến nhất (chiếm phần lớn trong 272 ticket 6 tháng qua: *Quote no longer exists*, *Quote expiry*, *Printing/D3 check*, *SSO showroom email vs personal email*) vào Store FAQ để giảm ticket rác cho L1.
- [ ] **Tối ưu phân tuyến Ticket (Triage Routing):**
  - Thiết lập quy tắc lọc nhanh các lỗi thuộc về **ERP (D3)** (như lỗi thiếu chữ ký / `No EzeScan document`) để chuyển thẳng sang dự án **Distrib**, không làm nghẽn hàng đợi `WWS`.
- [ ] **Cải thiện Form Tiếp Nhận & Tự Động Hóa:**
  - Đề xuất cập nhật Jira Request Form bắt buộc cửa hàng (115+ stores) nhập **Quote/Order Number + Screenshot** (tránh tiêu đề chung chung như *"WEB HUB ISSUE"*).
  - Phối hợp đánh giá hiệu quả bot **Claude** trên Slack để gợi ý câu trả lời nhanh cho các lỗi thường gặp.
- [ ] **Diễn tập định kỳ hàng tháng (Stage B Readiness):** Sử dụng ngân hàng 46 kịch bản P1 dự phòng để tổ chức diễn tập 1 lần/tháng cho team trực ca, đảm bảo nhân sự mới/backup luôn sẵn sàng.
