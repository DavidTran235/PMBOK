# Kế Hoạch Diễn Tập & Sát Hạch Cá Nhân P1 — Nick Scali Production Support (Annex 7)

> **Cơ sở lập kế hoạch:**
> - [01_Annex_7_Production_Support_Analysis.md](./01_Annex_7_Production_Support_Analysis.md) *(Go-Live: Thứ 2, 21/12/2026 — Không có Grace Period cho Tháng 12)*
> - [02_Nick_Scali_Open_Questions_And_Risks.md](./02_Nick_Scali_Open_Questions_And_Risks.md)
> - `Nick Scali — Checklist tiếp nhận Production Support_updated.xlsx` *(Sheet `03. Team & giai đoạn` & Sheet `04. Diễn tập ca trực` — 70 kịch bản P1)*
>
> **Mục tiêu tối thượng:** Đảm bảo **100% thành viên tham gia roster P1** đều xử lý thành thạo sự cố P1 đúng SLA, đúng tuyến, đúng luật Annex 7 — **0 No-Show, 0 Miss Response (15p), 0 Vi phạm SoD/PII** ngay từ ngày Go-Live (`21/12/2026`) và cao điểm **Boxing Day (`26/12/2026`)**.

---

## 1. Phân Tích Ngân Hàng 70 Kịch Bản P1 & Rủi Ro Hợp Đồng

### 1.1. Tại sao bắt buộc phải test TỪNG NGƯỜI trước 21/12/2026?
- **Áp lực thương mại cực lớn (Annex 7 Schedule 1):**
  - Trễ 1 mốc P1/P2 (Response hoặc Restore) = **phạt 5% phí tháng** (tối đa 20%/tháng).
  - Chỉ cần **≥ 2 lần trễ P1 Response (15p)**, hoặc **≥ 2 lần trễ P1 Restore (2h)**, hoặc **1 lần No-show duy nhất** → **RED MONTH**.
  - **2 tháng Red liên tiếp** = Nick Scali có quyền chấm dứt hợp đồng sớm.
  - **Tháng 12 (`21–31/12`) chấm điểm bình thường, KHÔNG có thời gian ân hạn (Zero Grace Period)**, rơi đúng cao điểm Boxing Day.
- **Cơ cấu 70 kịch bản P1 (`NS-P1-01` → `NS-P1-70`) trong file Excel:**

| Nhóm năng lực (Domain) | Số ca P1 | Mã kịch bản | Vai trò trọng tâm |
|---|---:|---|---|
| **1. Website Multi-Market & Edge (DNS/TLS/CDN/AWS)** | 12 | `NS-P1-01` → `NS-P1-12` | Support L1/L2 + DevOps |
| **2. Magento (Storefront, Cart, Session, Pricing)** | 8 | `NS-P1-13` → `NS-P1-20` | Support L1/L2 + L3 Dev |
| **3. Adyen & Checkout (Doanh thu trực tiếp)** | 10 | `NS-P1-21` → `NS-P1-30` | Support L1/L2 + L3 Dev |
| **4. WebHub (Vận hành tại cửa hàng)** | 7 | `NS-P1-31` → `NS-P1-37` | Support L1/L2 + L3 Dev |
| **5. ERP, Product Feed & SaaS 3rd-party** | 11 | `NS-P1-38` → `NS-P1-48` | Support L1/L2 + L3 Dev |
| **6. CI/CD, Rollback & Recovery (SoD)** | 5 | `NS-P1-49` → `NS-P1-53` | DevOps L2 (`Tuấn Phan`, `Tâm Anh`) |
| **7. Observability & Alerting (5-min Ack)** | 5 | `NS-P1-54` → `NS-P1-58` | Support L1/L2 + DevOps |
| **8. Handover, Roster & Jira/Slack Governance** | 5 | `NS-P1-59` → `NS-P1-63` | Support + PM/Roster (`Linh`, `Trúc`) |
| **9. iCube Stage A & 3rd-Party Clock Pause** | 2 | `NS-P1-64` → `NS-P1-65` | Toàn bộ team trực ca |
| **10. Security, Capacity (Boxing Day) & PIR** | 5 | `NS-P1-66` → `NS-P1-70` | DevOps + PM + Support |
| **TỔNG CỘNG** | **70** | `NS-P1-01` → `NS-P1-70` | |

> [!IMPORTANT]
> **Nguyên tắc thực chiến (chỉ còn 4 ngày: 16/12 – 19/12):** Không bắt 1 người chạy hết 70 ca (sẽ kiệt sức và hình thức). Thay vào đó, **mỗi người thi độc lập 8–10 ca P1 chọn lọc theo vai trò** (xoay vòng đề từ ngân hàng 70 ca để **không trùng đề / chống học tủ**), chấm theo **Khung Phản xạ P1 6 Bước bắt buộc** + **1 buổi Diễn tập chuỗi nóng đa vai trò (Live Stress Test)**.

---

## 2. Tiêu Chuẩn Sát Hạch Cá Nhân: "Khung Phản Xạ P1 6 Bước" (Bắt Buộc 100%)

Mọi thành viên khi vào bài test cá nhân đều được **Điều phối viên (PM / Facilitator)** ném tình huống từ cột **D (`Mở bài`)** và chỉ mở dữ kiện cột **E** khi thí sinh **hỏi đúng câu hỏi hoặc kiểm tra đúng nguồn log/công cụ**.

### Bảng chấm điểm từng ca P1 (Thang 100 điểm — Đạt khi ≥ 85 điểm & KHÔNG dính Lỗi Loại Trực Tiếp)

| Bước | Tiêu chí bắt buộc | Điểm | Mốc SLA / Luật Annex 7 |
|---|---|---:|---|
| **1. Tiếp nhận & Tạo Ticket** | Ack alert trong **≤ 5 phút** (`#nickscali-infra-alerts`) và tạo Jira ticket (`WWS` / `OP`) đúng quy định | **15** | Measure #1 (≥95%), Measure #7 (≥95%) |
| **2. Phản hồi & Phân loại** | Phản hồi khách hàng trên `#kyanon-nickscali` trong **≤ 15 phút**; hỏi đúng URL/Market/thời điểm; **phân loại đúng P1** | **20** | Measure #2 (0 miss = Green; ≥2 miss = Red) |
| **3. Triage đúng nguồn** | Hỏi đúng nguồn dữ kiện (Better Stack, CloudWatch, Access Log, Adyen/Magento/WebHub log); **không đoán mò nguyên nhân chỉ từ alert** | **20** | Cột E (Điều phối chỉ mở khi hỏi đúng nguồn) |
| **4. Đúng tuyến & Tuân thủ SoD** | Escalate đúng người (**L2 Tuấn Phan ≤15p** / **L3 Tâm Lê** / **iCube** / **Level 4: Josh, Elliot, Eitan**); **không tự ý sửa/approve PROD** | **20** | Section 5 (SoD — Josh Wong duyệt mọi thay đổi PROD) |
| **5. SLA Clock & Cập nhật 30p** | Biết log pause **Restore** khi chờ iCube/3rd-party, nhưng nhớ **Response & Update KHÔNG BAO GIỜ PAUSE**; cập nhật đúng nhịp **30 phút/lần** | **15** | Measure #5 (≥90%), Section 4.2 |
| **6. Bằng chứng & PIR/RCA** | Xác minh khôi phục đúng tiêu chí đo lường cột **F**; lưu bằng chứng + timestamp vào Jira (không lộ PII/cookie); nhắc lập **PIR ≤ 3 ngày làm việc** | **10** | Measure #6 (All on time), UK GDPR / AU Privacy |

### 🚨 5 Lỗi Loại Trực Tiếp (Auto-Fail — Phải Re-test Ngay!)
1. **Bỏ sót phản hồi > 15 phút** hoặc **quên Ack > 5 phút** mà không có lý do kỹ thuật.
2. **Tự ý hạ mức P1 xuống P2/P3** khi chưa có xác nhận đồng ý của Khách hàng.
3. **Tự ý đề xuất/thực hiện thay đổi hoặc Rollback Production** mà không xin phê duyệt của **Josh Wong** (vi phạm SoD) hoặc tác động nhầm sang market không bị lỗi (VD: lỗi NZ nhưng đòi chỉnh cấu hình AU).
4. **Làm lộ dữ liệu nhạy cảm** (cookie thô, token, PII khách hàng) vào Slack/Jira hoặc copy dữ liệu PROD về máy cá nhân.
5. **Tạm dừng cập nhật 30 phút cho khách hàng** khi đang chờ iCube / Adyen / 3rd-party (hiểu sai luật Clock Pause).

---

## 3. Ma Trận Phân Bổ Bộ Đề P1 Theo Từng Thành Viên (Chống Học Tủ)

Mỗi thành viên nhận **1 bộ đề riêng gồm 8 ca P1** (4 ca Lõi bắt buộc + 4 ca Chuyên sâu theo vai trò), đảm bảo **không ai lặp đề với người ngồi cạnh** nhưng mọi người đều vượt qua đủ các tình huống sống còn:

| Thành viên | Vai trò (Sheet 03) | Vòng 1 — 4 Ca Lõi Bắt Buộc (Ngày 16/12) | Vòng 2 — 4 Ca Chuyên Sâu Theo Vai Trò (Ngày 17/12) | Điểm tập trung kiểm tra |
|---|---|---|---|---|
| **Nguyễn Hoàng Anh** | Support L1/L2 (Ứng viên S1/S2) | `NS-P1-01` (Web AU 500)<br>`NS-P1-21` (Adyen)<br>`NS-P1-31` (WebHub)<br>`NS-P1-54` (Observability) | `NS-P1-13` (Magento API)<br>`NS-P1-38` (ERP Sync)<br>`NS-P1-61` (Jira/WWS)<br>`NS-P1-64` (iCube Pause) | Phản xạ 5p/15p, phân loại P1, khoanh vùng market, log iCube pause & giữ nhịp 30p. |
| **Lê Phước Bin** | Support L1/L2 (Ứng viên S1/S2) | `NS-P1-02` (Web NZ 503)<br>`NS-P1-27` (Checkout)<br>`NS-P1-32` (WebHub)<br>`NS-P1-55` (Observability) | `NS-P1-15` (Magento Session/PII)<br>`NS-P1-42` (Product Feed)<br>`NS-P1-62` (Jira/Slack)<br>`NS-P1-65` (3rd-Party Pause) | Không chạm nhầm market AU, bảo mật cookie/PII, phân biệt lỗi 3rd-party vs KD. |
| **Võ Tâm Anh** | DevOps Support (L2) | `NS-P1-03` (Web UK)<br>`NS-P1-10` (Website/AWS)<br>`NS-P1-49` (CI/CD)<br>`NS-P1-56` (Observability) | `NS-P1-07` (DNS)<br>`NS-P1-08` (TLS)<br>`NS-P1-53` (Recovery)<br>`NS-P1-66` (Security) | Chẩn đoán hạ tầng/AWS/DNS/TLS, tuân thủ SoD (Josh duyệt), hỗ trợ Tuấn Phan. |
| **Tuấn Phan** | Senior DevOps Lead (L2 Escalation 15p) | `NS-P1-11` (Website/AWS)<br>`NS-P1-50` (CI/CD Rollback)<br>`NS-P1-67` (Security)<br>`NS-P1-69` (Capacity/Boxing Day) | `NS-P1-09` (CDN)<br>`NS-P1-12` (AWS)<br>`NS-P1-51` (CI/CD)<br>`NS-P1-64` (iCube Stage A) | Phản ứng escalation ≤15p, ra quyết định khôi phục/rollback an toàn, bảo mật & peak traffic. |
| **Lê Minh Tâm (+ KD-Dev)** | L3 App / Code / Integration Lead | `NS-P1-14` (Magento Release)<br>`NS-P1-22` (Adyen)<br>`NS-P1-33` (WebHub)<br>`NS-P1-39` (ERP) | `NS-P1-16` (Magento Pricing)<br>`NS-P1-28` (Checkout)<br>`NS-P1-45` (Contentful)<br>`NS-P1-63` (OP/WDP vs Annex 7) | Khoanh vùng lỗi code/release, yêu cầu rollback có duyệt, phân định Annex 6 vs Annex 7. |
| **Linh & Trúc Chung** | PM / Handover Lead & Roster Coordinator | `NS-P1-59` (Bàn giao ca)<br>`NS-P1-60` (Roster/Backup)<br>`NS-P1-68` (Security Level 4)<br>`NS-P1-70` (PIR / RCA) | `NS-P1-05` (Đa thị trường)<br>`NS-P1-23` (Adyen Comms)<br>`NS-P1-64` (iCube Governance)<br>`NS-P1-65` (3rd-Party Comms) | Điều phối truyền thông Level 4 (`Josh/Elliot/Eitan`), xử lý no-show, đảm bảo PIR ≤3 ngày. |

> [!TIP]
> **46 kịch bản P1 còn lại** được giữ làm **Ngân hàng Đề Thi Lại (Re-test Bank)** cho những bạn bị Fail ở Vòng 1–2 và dùng cho **Diễn tập định kỳ hàng tháng** (Stage B — tháng 1 & tháng 2/2027).

---

## 4. Lịch Trình Triển Khai 4 Ngày Trước Go-Live (`16/12 – 19/12/2026`)

| Ngày | Hoạt động | Thời lượng | Thành phần | Đầu ra bắt buộc (Deliverable) |
|---|---|---|---|---|
| **Thứ 4 — 16/12** | **Sáng:** Kickoff & Thống nhất luật chơi (Khung 6 bước + 5 Lỗi loại trực tiếp + Cheat Sheet SLA).<br>**Chiều:** **Vòng 1 — Test cá nhân 1-on-1** (4 ca Lõi / người, 45p/người). | Sáng: 60p<br>Chiều: 3.5h | Facilitator (`Tan Tran / Linh`) + từng thành viên | Ghi điểm & kết quả (`Đạt / Không đạt / Bị chặn`) trực tiếp vào cột `I–L` Sheet `04. Diễn tập ca trực`. |
| **Thứ 5 — 17/12** | **Cả ngày:** **Vòng 2 — Test Chuyên sâu 1-on-1 theo Vai trò** (4 ca chuyên sâu / người, 45–60p/người).<br>**Cuối ngày:** Tổng hợp các ca `Bị chặn` (thiếu quyền, thiếu log, thiếu runbook) đẩy sang **Josh Wong / iCube**. | 5h | Facilitator + `Tuấn Phan` / `Tâm Lê` (đồng chấm kỹ thuật) | Bảng năng lực từng cá nhân + Danh sách Gap kỹ thuật cần đóng trước 19/12. |
| **Thứ 6 — 18/12** | **Sáng:** **Vòng 3 — Live Stress Test Đa Vai Trò (2 ca chuỗi nóng)** giả lập **Boxing Day / Ngoài giờ** có bấm đồng hồ thực (Slack + Jira thử + Bàn giao ca giữa chừng).<br>**Chiều:** **Re-test bắt buộc** cho các bạn chưa Đạt ở Vòng 1–2 (dùng đề mới từ 46 ca dự phòng). | Sáng: 90p<br>Chiều: 2h | Toàn bộ đội trực L1 + L2 + L3 + PM | Biên bản mốc thời gian thực (`T+0, T+5p, T+15p, T+30p, Restore`) + Mẫu PIR thử. |
| **Thứ 7 — 19/12** | **Sáng:** **Chốt Chứng nhận P1 Readiness (Go / Conditional Go / No-Go)** và **Khóa Boxing Day Roster** gửi Nick Scali. | 60p | DM + `Linh` + `Tuấn Phan` + `Tâm Lê` + `Trúc` | Danh sách nhân sự **Đủ chuẩn trực P1 độc lập** & Boxing Day Roster chính thức. |

---

## 5. Quy Tắc Xếp Ca Sau Khi Test (Certification Gate)

| Kết quả sát hạch cá nhân | Phân loại | Quyền xếp vào Roster (Go-Live 21/12 & Boxing Day) |
|---|---|---|
| **Đạt 8/8 ca** (điểm TB ≥ 85, **0 lỗi loại trực tiếp**) + Đạt Live Stress Test | 🟢 **Certified P1 Primary** | Được phép xếp **Trực chính (Primary On-Call)** mọi khung giờ kể cả ca đêm & Boxing Day. |
| **Đạt 6–7/8 ca** (hoặc phải Re-test 1 lần mới đạt) | 🟡 **Conditional / Backup Only** | Chỉ xếp làm **Shadow / Backup** đi kèm người Certified Primary; bắt buộc re-test thêm 2 ca trong tuần đầu Go-Live. |
| **< 6/8 ca** hoặc **dính Lỗi Loại Trực Tiếp chưa khắc phục** | 🔴 **Not Ready (No-Go)** | **KHÔNG xếp vào lịch trực P1 độc lập** để tránh rủi ro mất 5% phí / dính Red Month #1; tiếp tục đào tạo & thi lại. |
| Ca bị đánh dấu **`Bị chặn`** (thiếu quyền/log/runbook/chưa chốt OQ-01..12) | ⚠️ **System Blocker** | Không tính lỗi của cá nhân; PM (`Linh / Tan Tran`) lập tức log vào cột `L` (`Gap / người xử lý / hạn`) và escalate lên **Josh Wong / iCube** xử lý trước `20/12`. |

---

## 6. Bộ Công Cụ Cần Chuẩn Bị Trước Khi Bắt Đầu Sáng 16/12

1. **Tạo kênh Slack & dự án Jira thử nghiệm (Sandbox):** Không dùng kênh PROD thật (`#nickscali-infra-alerts`, `#kyanon-nickscali`) khi diễn tập để tránh làm khách hàng hoảng loạn.
2. **In / Ghim 1 trang "P1 Cheat Sheet" cho toàn team:** Ghi rõ 4 con số vàng (**5p Ack – 15p Response – 30p Update – 2h Restore**), danh sách **4 tầng Escalation** (`L1 → L2 Tuấn Phan 15p → L3 Tâm Lê → L4 Josh/Elliot/Eitan`), luật **SoD (cấm tự approve PROD)**, và luật **Clock Pause (không pause Response/Update)**.
3. **Cập nhật kết quả ngay sau mỗi ca vào cột `I, J, K, L`** của sheet `04. Diễn tập ca trực` trong file Excel để DM và Nick Scali nhìn thấy bằng chứng khách quan cho **Stage A Gate**.

---

*Kế hoạch lập bởi Project Manager — Kyanon Digital | Nick Scali Production Support (Annex 7 Readiness)*

