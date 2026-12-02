# 05. Kế Hoạch Tốc Chiến Tốc Thắng — Kết Quả Nhanh + Lộ Trình Trau Dồi Bền Vững

> **Dành cho bạn khi:** Không có 90 ngày bình yên — cần **thấy kết quả rõ ràng trong 2 tuần đầu**, vừa chạy vừa học, vừa củng cố kiến thức dần chắc chắn hơn.
>
> **Triết lý cốt lõi (PMBOK® 8th — Standard Sec 2, Principle 3.4):** *"Focus on Value"* — Mọi hành động phải hỏi: *"Cái này tạo ra kết quả nhìn thấy được ngay không?"* Nếu không → hoãn lại.

---

## 📌 MA TRẬN ƯU TIÊN: CÁI GÌ LÀM NGAY — CÁI GÌ ĐỂ SAU

| Làm **ngay tuần 1–2** (High Impact, Low Effort) | Làm **tuần 3–4** (High Impact, cần chuẩn bị) | Học & củng cố **song song** (không cần dừng để học) |
|:---|:---|:---|
| ✅ Nắm 3 con số sức khỏe mỗi dự án | ✅ Dựng Kanban Dual-Track | 📚 Đọc sâu Framework theo vấn đề thực tế gặp |
| ✅ Chốt RACI quyết định khẩn cấp | ✅ Áp dụng DoR/Full Kit | 📚 Trau dồi kỹ năng tài chính (CoQ, EVM) |
| ✅ Gửi báo cáo RAG đầu tiên | ✅ Viết 1 Runbook từ sự cố đầu tiên | 📚 Luyện Critical Thinking theo ca thực tế |
| ✅ Xử lý 1 Quick Win rõ ràng | ✅ Thiết lập Release Gate tối giản | 📚 Học Stakeholder Influencing qua thực chiến |

---

## ⚡ TUẦN 1–2: "NGHE — NHÌN — CHỐT" (Chế độ Radar Toàn Phần)

> **Mục tiêu duy nhất:** Tạo được ấn tượng "PM này nắm hệ thống nhanh, không làm rối thêm" và xử lý được ít nhất 1 vấn đề thực sự.

### Ngày 1–3: Thu thập dữ liệu thô — không phán xét, không thay đổi gì

**Làm ngay (theo thứ tự):**

**Bước 1 — Lấy 3 con số cho MỖI dự án (< 2 giờ/dự án):**
```
Vào Jira/Azure DevOps → Lọc 90 ngày gần nhất → Ghi ra:
  [1] Số tickets mở tồn đọng hiện tại
  [2] Số P1/P2/Hotfix trong 30 ngày qua
  [3] SLA compliance % (nếu có dashboard) hoặc số ticket trễ hạn
```

**Bước 2 — Hỏi Tech Lead/Dev Senior 1 câu duy nhất cho mỗi dự án:**
> *"Nếu anh phải chỉ cho em 1 thứ dễ gây sự cố nhất trên Production của dự án này mà tài liệu chưa có, anh sẽ chỉ cái gì?"*
→ Ghi lại ngay. Đây là **Unknown-Known** (PMBOK Fig 2-46) — vàng ròng.

**Bước 3 — Điền Project Canvas rút gọn (< 30 phút/dự án, 4 ô cốt lõi):**
```
┌─────────────────────────┬──────────────────────────┐
│ MỤC TIÊU & SLA          │ ĐỘI & % PHÂN BỔ          │
│ [Hệ thống làm gì?       │ [Ai làm dự án này?       │
│  SLA cam kết bao nhiêu?]│  Ai dùng chung 2+ DA?]   │
├─────────────────────────┼──────────────────────────┤
│ TOP 3 RỦI RO HIỆN TẠI  │ 3 SỐ SỨC KHỎE            │
│ [Điền từ bước 1+2 trên] │ Backlog: [X]              │
│                         │ Hotfix/tháng: [X]         │
│                         │ SLA: [X]%                 │
└─────────────────────────┴──────────────────────────┘
```

---

### Ngày 3–5: 4 Cuộc Họp Có Chủ Đích (Không Họp Chung Lộn Xộn)

**Họp 1 — Sponsor/PMO (45 phút) — Mục tiêu: Chốt quyền hạn & ưu tiên**

Mang theo: Canvas 4-ô của tất cả dự án → Trình bày Heatmap Red/Yellow/Green.

Ba câu chốt bắt buộc phải ra khỏi phòng họp với câu trả lời:
1. *"Khi 2 dự án xung đột nguồn lực, dự án nào ưu tiên số 1?"*
2. *"Ngưỡng bao nhiêu em tự quyết, bao nhiêu phải hỏi anh/chị?"*
3. *"Anh/chị muốn nhận báo cáo thế nào — email thứ 2 hàng tuần có được không?"*

**Họp 2 — Tech Lead & DevOps (60 phút) — Mục tiêu: Nắm điểm gãy kỹ thuật**

Hỏi đúng 3 câu:
1. *"Có thứ gì hiện tại chỉ 1 người biết làm mà người đó nếu nghỉ là cả team bí?"*
2. *"Môi trường Staging có đủ tin cậy để test không, hay thực ra team đang test gần Production?"*
3. *"Pipeline CI/CD hiện tại bước nào đang làm tay nhiều nhất và hay sai nhất?"*

**Họp 3 — Toàn team kỹ thuật (45 phút) — Mục tiêu: Phá băng & thiết lập nhịp**

Nói 1 đoạn duy nhất rồi nghe là chính:
> *"Mình đến không phải để thêm quy trình hay thêm họp hành. Mình đến để làm 3 việc: (1) Chặn rác đầu vào từ khách hàng để team không làm đi làm lại, (2) Phân định rõ Bug vs. CR để không bị ép làm miễn phí, (3) Làm mọi thứ minh bạch để khi có vấn đề mình xử lý thay vì team phải giải trình. Tuần này mình muốn nghe: đâu là thứ đang tốn thời gian team nhiều nhất mà không tạo giá trị gì?"*

**Họp 4 — Từng Khách hàng PO (30 phút mỗi người) — Mục tiêu: Giới thiệu & chốt kênh liên lạc**

Nói ngắn, hỏi 1 câu quan trọng nhất:
> *"Trong 3 tháng qua, điều gì khiến anh/chị chưa hài lòng nhất với quy trình hỗ trợ? Em muốn đó là điều đầu tiên em cải thiện."*

---

### Ngày 5–7: Chọn 1 Quick Win & Thực Thi Dứt Điểm

Từ dữ liệu và 4 cuộc họp, chọn **đúng 1 Quick Win** theo tiêu chí:
- Giải quyết được trong 3–5 ngày (không cần xin ngân sách lớn)
- Nhìn thấy kết quả rõ bằng mắt thường
- Liên quan đến vấn đề mà nhiều người đã phàn nàn

**Ví dụ Quick Win điển hình cho PM từ nền QC:**

| Quick Win | Cách làm | Kết quả nhìn thấy ngay |
|:---|:---|:---|
| Dọn sạch backlog tickets "zombie" (mở > 60 ngày, không ai nhìn) | Triage 30 phút với Tech Lead → Đóng hoặc chuyển sang CR/Won't Fix | Backlog giảm 20–30%, team thở phào |
| Tạo template ticket chuẩn DoR tối giản (3 trường bắt buộc) | Tạo Jira template + thông báo team 5 phút | Giảm ngay ping-pong hỏi lại thông tin |
| Dựng Alert tự động SLA sắp hết hạn (80% timer) | Jira automation hoặc script cron đơn giản | Không còn ticket trễ SLA vì... quên |
| Giải quyết 1 rủi ro kỹ thuật đang treo (vd: SSL sắp hết hạn) | Liên hệ DevOps gia hạn ngay | Loại bỏ được 1 bom hẹn giờ trước mắt mọi người |

---

### Cuối Tuần 1: Gửi RAG Report Đầu Tiên

Dùng Template T2 (file `04_`) — rút gọn còn **5 phần chính, không quá 1 trang**:

```
Subject: [Weekly PM Report] Portfolio 6 Dự Án — Tuần [W##] — [Tên bạn]

🔵 TÓM TẮT: [1 câu — Vd: "5/6 dự án ổn định; Dự án B cần chú ý do burn rate vượt kế hoạch"]

📊 TRẠNG THÁI:
  Dự án A 🟢 | Dự án B 🟡 | Dự án C 🟢 | Dự án D 🟢 | Dự án E 🟡 | Dự án F 🟢

⚠️ VẤN ĐỀ CẦN CHÚ Ý:
  1. [Dự án B] — [Mô tả ngắn] → [Hành động] — [Tên chịu trách nhiệm] — [Deadline]
  2. [Dự án E] — SSL hết hạn 15/01 → Đã liên hệ DevOps gia hạn, xong trước 10/01

✅ THÀNH TỰU TUẦN NÀY:
  • [Quick Win đã làm — có số liệu cụ thể]

📅 TUẦN SAU: [2–3 ưu tiên]

Cần Sponsor quyết định: [Có/Không — và nếu có thì là gì]
```

> **Quy tắc:** Gửi đúng ngày, đúng giờ (vd: thứ 2, 9:00 sáng) — **sự nhất quán này** tạo uy tín nhanh hơn bất kỳ nội dung báo cáo nào.

---

## 🔧 TUẦN 3–4: "THIẾT LẬP HỆ THỐNG CHẠY ỔN ĐỊNH"

Sau khi đã có uy tín ban đầu từ tuần 1–2, giờ bạn thiết lập 3 hệ thống cốt lõi:

### Hệ thống 1: Dual-Track Kanban (1 buổi setup, 2 giờ với Tech Lead + DevOps)
Tạo board với **5 cột + 2 Swimlane** trên Jira/Trello/Linear:

```
SWIMLANE A — REACTIVE (Bug/Incident/SLA):
[Incoming] → [Triage] → [In Progress*] → [Verifying] → [Done]

SWIMLANE B — PLANNED (CR/Upgrade/Tech Debt):
[Backlog] → [Ready (Full Kit✓)] → [In Progress*] → [Verifying] → [Done]

* WIP Limit: Max [2] tickets/người ở In Progress cùng lúc
  Expedite Lane (P1 chỉ): WIP = 1, cắt ngang mọi làn
```

Thông báo cho team: *"Từ tuần sau, ticket vào làn Dev phải qua cột Ready — có nghĩa là BA hoặc người tạo ticket phải điền đủ [3 trường bắt buộc]. Dev có quyền trả lại bất kỳ ticket nào thiếu thông tin."*

### Hệ thống 2: Release Gate Tối Giản (1 trang, không phải 10 bước)
Từ Template T10, chắt lọc còn **4 câu hỏi bắt buộc** trước mỗi lần deploy Production:

```
Trước khi nhấn Deploy Production, trả lời 4 câu:
✅ 1. Staging đã test xong và xanh chưa?
✅ 2. Có Rollback plan và ai thực hiện rollback nếu cần?
✅ 3. Người On-call đang sẵn sàng theo dõi 60 phút sau deploy chưa?
✅ 4. Khách hàng đã được thông báo (nếu có downtime) chưa?
Nếu bất kỳ câu nào = Không → DỪNG, KHÔNG DEPLOY.
```

### Hệ thống 3: Nhịp Tuần Chuẩn Hóa (Giảm context switching cho cả PM lẫn team)

```
THỨ 2: Gửi Weekly RAG Report (sáng) + Nhận alert/ticket cuối tuần (chiều)
THỨ 3: Backlog Triage 30 phút (phân loại Bug/CR, loại ticket rác)
THỨ 5: Release Readiness Check (nếu có release tuần đó)
THỨ 6: 1-on-1 nhanh với Tech Lead 15 phút (gì đang tắc? gì cần tôi unblock?)
        → Chuẩn bị data cho báo cáo tuần sau
```

---

## 📚 LỘ TRÌNH TRAU DỒI KIẾN THỨC — HỌC SONG SONG VỚI THỰC CHIẾN

> **Triết lý:** Không học theo giáo trình từ đầu đến cuối — học **theo vấn đề thực tế bạn đang gặp**. Mỗi khi có vấn đề, đọc đúng phần giải quyết vấn đề đó.

### Bản Đồ "Gặp Vấn Đề → Đọc Ngay Phần Này"

| Khi bạn gặp vấn đề này... | Đọc ngay phần này | Tài liệu tham chiếu |
|:---|:---|:---:|
| Khách hàng dí CR cứ bảo là Bug | Phân định Bug vs. CR + Impact Analysis | `04_` Template T6 + `03_` Framework 5 |
| Team Dev phàn nàn họp nhiều, đổi yêu cầu liên tục | DoR/Full Kit + Kanban WIP Limits | `04_` Template T7 + `03_` Framework 1 |
| Có 2 dự án xung đột nguồn lực cùng lúc | TOC, Resource Leveling, Portfolio Triage | `03_` Framework 1 mục 1.3–1.4 |
| Sponsor hỏi tại sao bug cứ lặp lại | Cost of Quality + Root Cause AAR | `03_` Framework 3 mục 3.3 + `04_` T8 |
| Bị hỏi về ngân sách, giờ công, margin | CapEx/OpEx, EVM, CoQ Tracker | `03_` Framework 5 + `04_` Template T9 |
| Nhân sự chủ chốt sắp nghỉ / đã nghỉ | Knowledge Retention, Bus Factor, Runbook | `03_` Framework 6 + `04_` Template T8 |
| Khách hàng im lặng, không phản hồi | Stakeholder Engagement + Comms Plan | `02_` mục 2 + `04_` Template T3 |
| Sự cố Production lớn vừa xảy ra | AAR Blameless + Resilience Plan | `04_` Template T8 + `03_` Framework 2 |
| Cần thuyết phục Dev/Tech Lead theo hướng mới | Influencing without Authority + Dialogue | `03_` Framework 4 mục 4.3–4.4 |
| Muốn dùng AI hỗ trợ PM hiệu quả hơn | AI Augmentation + Data Privacy guardrails | `03_` Framework 6 |

---

### Lịch Học Nền Tảng — 15 Phút/Ngày (Áp dụng Spaced Repetition)

| Tuần | Chủ đề | Đọc gì | Cách áp dụng ngay |
|:---:|:---|:---|:---|
| **1** | PMBOK 8th Big Picture | `01_` mục 1–3 (6 Principles + 5 Focus Areas) | Nhận ra các tình huống thực tế đang thể hiện nguyên tắc nào |
| **2** | Governance & Measurement | `01_` mục 4.1 + 6 Measurement Pitfalls | Kiểm tra báo cáo RAG đầu tiên có đang dùng Vanity Metric không |
| **3** | Quality & DevOps | `01_` mục 4.3 + `03_` Framework 3 | Chạy Cost of Quality Snapshot tháng đầu tiên |
| **4** | Stakeholder & Communication | `01_` mục 4.5 + `03_` Framework 4 | Review Stakeholder Register, cập nhật trạng thái C→D |
| **5** | Risk & Resilience | `01_` mục 4.7 + `04_` Template T5 | Điền Risk Register đầy đủ cho dự án có rủi ro cao nhất |
| **6** | Finance & Scope Control | `01_` mục 4.4 + `03_` Framework 5 | Tính CoQ tháng 1 + phân tích 1 CR đang tranh cãi |
| **7** | Tailoring & Hybrid | `01_` mục 3 (Tailoring) + `03_` Framework 1 | Review lại Dual-Track Board, điều chỉnh WIP Limit theo thực tế |
| **8** | AI & Knowledge | `03_` Framework 6 | Tổ chức AAR tháng đầu tiên với team |

> **Mỗi buổi học 15 phút:** (1) Đọc 1 phần → (2) Nghĩ ngay 1 tình huống thực tế ở 6 dự án đang phản ánh điều đó → (3) Ghi 1 dòng "Hành động điều chỉnh" vào Jira hoặc Note cá nhân.

---

## 🏁 ĐỊNH NGHĨA "THÀNH CÔNG SỚM" — Bạn Đang Làm Đúng Khi

**Cuối tuần 1:**
- [ ] Đã có Canvas 4-ô cho cả 3–6 dự án (dù chưa hoàn hảo)
- [ ] Đã gửi báo cáo RAG đầu tiên đúng hạn
- [ ] Đã chốt được RACI quyết định khẩn cấp với Sponsor
- [ ] Đã làm xong ít nhất 1 Quick Win có thể kể cho team nghe

**Cuối tuần 2:**
- [ ] Đã có nhịp tuần ổn định (không còn ai hỏi "anh/chị ơi, em gửi yêu cầu ở đâu?")
- [ ] Đã phân định được ít nhất 1 vụ Bug vs. CR với bằng chứng rõ ràng
- [ ] Team bắt đầu báo tắc sớm hơn thay vì giấu tới phút chót

**Cuối tuần 4:**
- [ ] Dual-Track Board đang chạy (dù chưa hoàn hảo)
- [ ] Release Gate 4-câu đã được dùng ít nhất 1 lần trước khi deploy
- [ ] CoQ Snapshot tháng 1 đã có số liệu (dù ước tính)
- [ ] Khách hàng biết tên bạn và biết tìm bạn ở đâu khi cần

> **Nhắc nhở cuối:** Bạn không cần hoàn hảo từ ngày 1. Bạn chỉ cần **đáng tin cậy từ ngày 1** — đúng giờ, đúng lời, minh bạch, và xử lý được vấn đề. Phần còn lại sẽ đến theo.

---

*Tài liệu này là phần bổ sung cho bộ 4 file chính: [`00_INDEX`](file:///d:/OneDrive/Desktop/PM/00_INDEX_Lo_Trinh_Chuyen_Doi_QC_Sang_PM.md) · [`01_PMBOK8`](file:///d:/OneDrive/Desktop/PM/01_PMBOK8_Nen_Tang_Kien_Thuc_Chuan_PM.md) · [`02_Onboarding`](file:///d:/OneDrive/Desktop/PM/02_Bo_Tai_Lieu_Onboarding_An_Tuong.md) · [`03_Frameworks`](file:///d:/OneDrive/Desktop/PM/03_Frameworks_Thuc_Chi_Hanh_Du_An_Maintenance.md) · [`04_Templates`](file:///d:/OneDrive/Desktop/PM/04_Bo_Templates_Chuan_PM_Thuc_Chien.md)*
