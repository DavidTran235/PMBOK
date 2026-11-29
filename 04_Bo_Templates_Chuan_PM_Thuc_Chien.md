# 04. Bộ 10 Templates Chuẩn PMBOK® 8th Edition — Sẵn Sàng Thực Thi Ngay

> **Hướng dẫn sử dụng:** Toàn bộ template dưới đây được thiết kế để copy trực tiếp vào **Notion / Confluence / Jira / Google Docs / Excel / Markdown**. Mỗi template đều có phần **Cơ sở PMBOK® 8th**, **Hướng dẫn điền** và **Ví dụ minh họa** cho bối cảnh 3–6 dự án Maintenance cụ thể. Các ô `[...]` là chỗ bạn điền thông tin thực tế.

---

## Mục Lục Templates

| # | Tên Template | Dùng khi nào? |
| :---: | :--- | :--- |
| T1 | [Maintenance Project Canvas & Mini-Charter](#t1-maintenance-project-canvas--mini-charter) | Onboarding, Kick-off tiếp quản, Báo cáo Portfolio |
| T2 | [Multi-Project Portfolio RAG Dashboard & Executive Status Report](#t2-multi-project-portfolio-rag-dashboard--executive-status-report) | Weekly/Bi-weekly Sponsor Report |
| T3 | [Stakeholder Register & Engagement Matrix (C→D) + Communication Plan](#t3-stakeholder-register--engagement-matrix-cd--communication-plan) | Onboarding, Kick-off, Review hàng Quý |
| T4 | [RACI & Decision Authority Matrix (Hotfix / CR / Release / Escalation)](#t4-raci--decision-authority-matrix-hotfix--cr--release--escalation) | Onboarding, Quy trình vận hành chuẩn |
| T5 | [Risk Register, Issue Log & Assumption Log](#t5-risk-register-issue-log--assumption-log) | Onboarding, Review hàng tuần, Mỗi CR/Release lớn |
| T6 | [Integrated Change Request & 6-Domain Impact Analysis Form](#t6-integrated-change-request--6-domain-impact-analysis-form) | Mỗi CR hoặc Hotfix bất thường |
| T7 | [Team Charter & Ways of Working](#t7-team-charter--ways-of-working) | Tuần đầu với team kỹ thuật |
| T8 | [After-Action Review (AAR) & Lessons Learned Record](#t8-after-action-review-aar--lessons-learned-record) | Sau mỗi P1/P2, Release lớn, Kết thúc chu kỳ |
| T9 | [Multi-Project Capacity, Resource Leveling & Cost of Quality Tracker](#t9-multi-project-capacity-resource-leveling--cost-of-quality-tracker) | Hàng tuần/Sprint, Báo cáo tài chính tháng |
| T10 | [Release Phase Gate & Operational Handover / Closure Checklist](#t10-release-phase-gate--operational-handover--closure-checklist) | Trước mỗi lần phát hành Production |

---

## T1: Maintenance Project Canvas & Mini-Charter

> **Cơ sở PMBOK® 8th:** *Project Canvas (Sec 5, Fig 5-15)*, *Project Charter (Sec 4, Table 4-1)*, *Value Delivery System (Standard Fig 2-2)*, *Maintenance Product Life Cycle (Standard Fig 2-5: Maturity/Revisions stage)*.
>
> **Mục đích:** Thay thế Project Charter dài dòng bằng **1 trang A4 / Canvas duy nhất** cho mỗi dự án Maintenance — đủ để Sponsor, Team và Khách hàng cùng hiểu trên 1 màn hình. Điền 1 Canvas/dự án trong tuần đầu tiếp quản.

---

```
╔══════════════════════════════════════════════════════════════════════════════════╗
║          MAINTENANCE PROJECT CANVAS — [TÊN DỰ ÁN / TÊN ỨNG DỤNG]             ║
║  Phiên bản: [v1.0] | Cập nhật lần cuối: [DD/MM/YYYY] | PM: [Tên bạn]         ║
╠════════════════════════════╦═══════════════════════════╦═════════════════════════╣
║  1. MỤC TIÊU KINH DOANH   ║  2. PHẠM VI & HỢP ĐỒNG   ║  3. SLA & LOẠI HỢP ĐỒNG║
║  (Business Purpose)        ║  (Scope Boundaries)        ║  (Service Agreement)    ║
║                            ║                            ║                         ║
║  Hệ thống hỗ trợ:         ║  TRONG PHẠM VI:            ║  P1 Phản hồi: [X giờ]  ║
║  [Mô tả nghiệp vụ nền]    ║  • Bảo trì, sửa bug        ║  P2 Phản hồi: [Y giờ]  ║
║                            ║    phát sinh sau nghiệm thu ║  P3 Phản hồi: [Z giờ]  ║
║  Giá trị duy trì:         ║  • Vá lỗi bảo mật          ║                         ║
║  [Doanh thu/Quy trình     ║  • CR trong ngân sách bảo  ║  Loại hợp đồng:         ║
║   vận hành được bảo vệ]   ║    hành (nếu có)            ║  ☐ Fixed Retainer       ║
║                            ║                            ║  ☐ Time & Material (T&M)║
║  KPI Thành công:          ║  NGOÀI PHẠM VI:            ║  ☐ Hybrid               ║
║  • SLA Uptime >= [X]%      ║  • Phát triển tính năng mới ║                         ║
║  • Avg MTTR P1 <= [X giờ] ║    (tính là CR riêng)      ║  Thời hạn HĐ:           ║
║  • Escaped Defect Rate     ║  • Thay đổi kiến trúc lớn ║  [Ngày bắt đầu] →       ║
║    <= [X]%/release         ║  • 3rd-party bugs ngoài    ║  [Ngày kết thúc]        ║
║                            ║    tích hợp bên mình       ║                         ║
╠════════════════════════════╬═══════════════════════════╬═════════════════════════╣
║  4. TECH STACK & KIẾN TRÚC║  5. ĐỘI NGŨ & PHÂN BỔ    ║  6. CRITICAL USER JOURNEYS║
║  (Architecture Overview)   ║  (Team & Allocation)       ║  (Blast Radius Map)     ║
║                            ║                            ║                         ║
║  Frontend: [Framework/ver] ║  PM: [Tên] — 100%          ║  🔴 CRITICAL (nếu lỗi, ║
║  Backend: [Framework/ver]  ║  Tech Lead: [Tên] — [X]%  ║  dừng toàn hệ thống):   ║
║  Database: [DB/ver]        ║  Dev BE: [Tên] — [X]%     ║  • [Luồng 1: vd Đăng nhập]║
║  Infra/Cloud: [Provider]   ║  Dev FE: [Tên] — [X]%     ║  • [Luồng 2: vd Thanh toán]║
║  CI/CD: [Tool]             ║  QC/QA: [Tên] — [X]%      ║                         ║
║  Monitoring: [Tool]        ║  DevOps: [Tên] — [X]%     ║  🟡 HIGH (ảnh hưởng     ║
║  Version Control: [Git]    ║  BA: [Tên] — [X]%          ║  nhiều người dùng):     ║
║                            ║                            ║  • [Luồng 3...]         ║
║  Shared Resources dùng     ║  Khách hàng PO:            ║                         ║
║  chung với dự án khác:     ║  [Tên & Role phía KH]      ║  🟢 STANDARD (impact    ║
║  • [Tên] — cũng ở [DA X]  ║                            ║  thấp, có workaround):  ║
║                            ║  Escalation nội bộ:         ║  • [Luồng 4...]         ║
║                            ║  [Tên Sponsor/Lead]         ║                         ║
╠════════════════════════════╬═══════════════════════════╬═════════════════════════╣
║  7. RỦI RO LỚN NHẤT       ║  8. CÁC PHỤ THUỘC BÊN NGOÀI║ 9. KÊNH LIÊN LẠC CHUẨN║
║  (Top 3 Risks)             ║  (External Dependencies)   ║  (Communication Channels)║
║                            ║                            ║                         ║
║  🔴 R1: [Mô tả rủi ro 1]  ║  3rd-party APIs: [Tên]     ║  🚨 P1 Alert:           ║
║  → Giảm thiểu: [Hành động]║  Cloud Provider: [Tên]     ║  → [Phone/Hotline/Group]║
║                            ║  Vendor khác: [Tên]        ║                         ║
║  🟡 R2: [Mô tả rủi ro 2]  ║                            ║  📋 Ticket/Tracking:    ║
║  → Giảm thiểu: [Hành động]║  Phụ thuộc Team nội bộ:    ║  → [Jira/DevOps URL]    ║
║                            ║  • [Team DBA/Infra/etc.]   ║                         ║
║  🟡 R3: [Mô tả rủi ro 3]  ║                            ║  📊 Report định kỳ:    ║
║  → Giảm thiểu: [Hành động]║  Rủi ro EOL/License sắp hết║  → [Email / Dashboard]  ║
║                            ║  hạn: [Mô tả nếu có]       ║                         ║
╚════════════════════════════╩═══════════════════════════╩═════════════════════════╝
```

**💡 Hướng dẫn điền:** Dành 2–4 giờ đọc tài liệu bàn giao + phỏng vấn Tech Lead để điền canvas này trước buổi Onboarding với Sponsor. Những ô còn trống `[?]` chính là danh sách câu hỏi xác nhận trong buổi họp.

---

## T2: Multi-Project Portfolio RAG Dashboard & Executive Status Report

> **Cơ sở PMBOK® 8th:** *Monitor & Control Project Performance (Sec 2.1.6.7)*, *Work Performance Reports (Sec 4)*, *Project Dashboards (Sec 5, Figs 5-16, 5-17)*, *6 Measurement Pitfalls (Sec 2.1.6.7.1)*, *Leading vs. Lagging Indicators (Sec 2.1)*.
>
> **Mục đích:** Báo cáo tuần/2 tuần 1 trang cho Sponsor/PMO — ngắn gọn, có số liệu và hành động rõ ràng. Áp dụng nguyên tắc **BLUF (Bottom Line Up Front)**.

---

```markdown
# WEEKLY PORTFOLIO STATUS REPORT
**Ngày báo cáo:** [DD/MM/YYYY] | **Kỳ báo cáo:** Tuần [W##] | **PM:** [Tên]
**Chu kỳ báo cáo tiếp theo:** [DD/MM/YYYY]

---
## 🔵 TÓM TẮT ĐIỀU HÀNH (Executive Summary — BLUF)
**Tổng thể danh mục:** 🟢 Ổn định / 🟡 Cần chú ý / 🔴 Rủi ro cao  
**Hành động cần Sponsor quyết định ngay:** [Mô tả cụ thể hoặc "Không có"]

---
## 📊 TRẠNG THÁI 6 DỰ ÁN (Portfolio RAG Heatmap)

| Dự án | Trạng thái chung | SLA (Hiện tại/Mục tiêu) | Budget Burn | Rủi ro hàng đầu | Hành động ưu tiên |
|:---|:---:|:---|:---|:---|:---|
| [Dự án A] | 🟢 | [98%/95%] | [85%] còn [15 ngày] | [Mô tả ngắn] | [Hành động] |
| [Dự án B] | 🟡 | [91%/95%] | [110%] VƯỢT | [Mô tả ngắn] | [Hành động khẩn] |
| [Dự án C] | 🔴 | [82%/95%] | [70%] | P1 lặp lại — cần refactor | [Escalate + CR] |
| [Dự án D] | 🟢 | [99%/95%] | [60%] | Thấp | Tiếp tục theo kế hoạch |
| [Dự án E] | 🟡 | [94%/95%] | [90%] | SSL hết hạn 15/01 | Gia hạn SSL ngay |
| [Dự án F] | 🟢 | [97%/95%] | [55%] | Thấp | Tiếp tục theo kế hoạch |

> 🟢 On Track | 🟡 Needs Attention | 🔴 At Risk / Off Track

---
## 📈 CHỈ SỐ HIỆU SUẤT TUẦN NÀY (Performance Metrics)

| Chỉ số | Dự án A | Dự án B | Dự án C | Dự án D | Dự án E | Dự án F | Mục tiêu |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Tickets đã đóng (tuần) | — | — | — | — | — | — | — |
| Tickets tồn đọng (Backlog) | — | — | — | — | — | — | — |
| SLA Compliance (P1+P2) | —% | —% | —% | —% | —% | —% | ≥95% |
| Reopen Rate | —% | —% | —% | —% | —% | —% | ≤5% |
| MTTR P1 (giờ) | — | — | — | — | — | — | ≤[X]h |
| Releases tuần này | — | — | — | — | — | — | — |
| CFR (Change Failure Rate) | —% | —% | —% | —% | —% | —% | ≤10% |

---
## ⚠️ VẤN ĐỀ & RỦI RO NỔI BẬT (Top Issues & Risks — Needs Attention)

| # | Dự án | Mô tả vấn đề/rủi ro | Mức độ | Hành động & Người phụ trách | Deadline |
|:---:|:---|:---|:---:|:---|:---:|
| 1 | [Dự án B] | [Mô tả rõ ràng vấn đề] | 🔴 | [Hành động] — [Tên] | [Date] |
| 2 | [Dự án C] | [Mô tả rõ ràng vấn đề] | 🟡 | [Hành động] — [Tên] | [Date] |
| 3 | [Dự án E] | SSL hết hạn 15/01 nếu chưa gia hạn | 🟡 | Liên hệ bộ phận hạ tầng gia hạn — [Tên DevOps] | [Date] |

---
## ✅ THÀNH TỰU & QUICK-WIN TUẦN NÀY
- [Mô tả thành tích cụ thể, có số liệu — ví dụ: "Giảm Reopen Rate Dự án A từ 15% → 7% sau khi áp dụng DoR mới"]
- [Mô tả thành tích 2]

## 📅 KẾ HOẠCH TUẦN SAU
- [Dự án A]: [Mục tiêu và cột mốc cụ thể]
- [Dự án B]: [Mục tiêu và cột mốc cụ thể]
- [Toàn danh mục]: [Hành động nào cần Sponsor/PMO chú ý hoặc phê duyệt]
```

---

## T3: Stakeholder Register & Engagement Matrix (C→D) + Communication Plan

> **Cơ sở PMBOK® 8th:** *Stakeholders Performance Domain (Sec 2.5)*, *Stakeholder Engagement Assessment Matrix — Unaware/Resistant/Neutral/Supportive/Leading (Guide Sec 5, Fig 5-23)*, *Salience Model (p. 201)*, *Directions of Influence (Sec 5, p. 201)*, *Communication Management Plan (Sec 4)*.

---

**PHẦN A — STAKEHOLDER REGISTER**

| ID | Họ tên & Role | Tổ chức | Hướng ảnh hưởng | Dự án liên quan | Lợi ích & Quan tâm chính | Power (1–5) | Interest (1–5) | Nhóm Salience |
|:---:|:---|:---|:---:|:---|:---|:---:|:---:|:---:|
| S01 | [Tên] — Sponsor | [Công ty] | Upward | Tất cả | SLA, Margin, Rủi ro | 5 | 5 | Definitive |
| S02 | [Tên] — PMO/Delivery Mgr | [Công ty] | Upward | Tất cả | Báo cáo tiến độ, nguồn lực | 4 | 4 | Dominant |
| S03 | [Tên] — Tech Lead | [Công ty] | Downward | [DA A, B, C] | Chất lượng kỹ thuật, Autonomy | 3 | 5 | Dependent |
| S04 | [Tên] — QC Lead | [Công ty] | Downward | [DA A, B] | Quy trình kiểm thử rõ ràng | 2 | 4 | Dependent |
| S05 | [Tên] — Client PO A | [Khách hàng A] | Outward | [DA A] | Ổn định hệ thống, CR kịp hạn | 4 | 5 | Definitive |
| S06 | [Tên] — DevOps Lead | [Công ty] | Sideward | Tất cả | Môi trường ổn định, ít hotfix đêm | 3 | 3 | Dominant |
| ... | ... | ... | ... | ... | ... | ... | ... | ... |

---

**PHẦN B — ENGAGEMENT ASSESSMENT MATRIX (C = Current / D = Desired)**

| ID Stakeholder | Unaware | Resistant | Neutral | Supportive | Leading |
|:---:|:---:|:---:|:---:|:---:|:---:|
| S01 (Sponsor) | | | | C | **D** |
| S02 (PMO) | | | C | **D** | |
| S03 (Tech Lead) | | C | | **D** | |
| S04 (QC Lead) | | | C | **D** | |
| S05 (Client PO) | | | C | **D** | |
| S06 (DevOps) | | | C | **D** | |

> **Hướng dẫn:** Với mỗi stakeholder, đánh dấu `C` = trạng thái hiện tại (thực tế ước lượng qua quan sát), `D` = trạng thái mong muốn sau onboarding. Khoảng cách C→D là **kế hoạch tác động** của bạn.

---

**PHẦN C — COMMUNICATION PLAN (Kế hoạch Giao tiếp Tích hợp)**

| Thông tin cần truyền đạt | Đối tượng nhận | Phương thức (PMBOK) | Tần suất & Thời điểm | Người gửi | Kênh / Công cụ | Format / Template |
|:---|:---|:---:|:---|:---:|:---|:---:|
| Weekly Portfolio RAG Report | Sponsor, PMO | Push | Thứ 2, trước 9:00 | PM | Email + Link Dashboard | T2 |
| P1/P2 Incident Alert | Tech Lead, Sponsor (nếu P1 > 2 giờ) | Interactive | Ngay khi phát hiện | On-call Dev/QC → PM | Phone + Slack/Teams | Incident Comms Template |
| Sprint/Release Review | Dev, QC, BA, Tech Lead | Interactive | Bi-weekly, thứ 6 | PM | Meeting (Zoom/Meet) | Agenda chuẩn |
| Monthly Exec Report | C-Level, Account Director | Push | Ngày 1–3 đầu tháng | PM | Email/PowerPoint | Slide tóm tắt |
| Ticket/Backlog Update | Khách hàng PO | Pull | Mọi lúc (self-service) | Hệ thống tự động | Jira/Portal | Dashboard URL |
| CR Proposal & Impact | Sponsor, Client PO | Interactive + Push | Khi phát sinh CR | PM | Meeting + Email | T6 |

---

## T4: RACI & Decision Authority Matrix (Hotfix / CR / Release / Escalation)

> **Cơ sở PMBOK® 8th:** *RACI Matrix (Sec 5, Fig 5-19)*, *Governance & Escalation (Sec 2.1)*, *Assess and Implement Changes (Sec 2.1.6.9)*, *Structured vs. Self-Governance (Sec 2.1, Fig 2-1)*.
>
> **Ký hiệu:** R = Responsible (Thực hiện) | A = Accountable (Chịu trách nhiệm cuối cùng — CHỈ 1 người) | C = Consulted (Tư vấn) | I = Informed (Được thông báo)

---

**PHẦN A — RACI 6 TÌNH HUỐNG QUYẾT ĐỊNH NÓNG NHẤT**

| Tình huống | PM | Tech Lead | Dev | QC | DevOps | Sponsor/PMO | Client PO |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **1. Phân loại Severity P1/P2/P3** | **A** | R,C | I | R,C | I | I | I |
| **2. Approve Hotfix Production ngoài giờ** | **A** | R,C | R | R | R | I (nếu P1>2h) | I (nếu P1 ảnh hưởng KH) |
| **3. Phân định Bug vs. CR (có tranh cãi)** | **A** | C | I | C | I | C | C |
| **4. Approve CR ảnh hưởng ngân sách/timeline** | R,C | C | I | I | I | **A** | C |
| **5. Lệnh Rollback khẩn cấp Production** | **A** | R | I | I | R | I | I |
| **6. Điều chuyển nhân sự dùng chung** | R,C | C | I | I | I | **A** | I |
| **7. Go/No-Go Release (Planned)** | **A** | R,C | C | R,C | R,C | I | C |
| **8. Phê duyệt Chi tiêu khẩn cấp ngoài Budget** | R,C | I | I | I | I | **A** | I |

---

**PHẦN B — BẢNG NGƯỠNG TỰ QUYẾT vs. ESCALATE CỦA PM**

| Loại quyết định | PM tự quyết (không cần hỏi) | Phải thông báo ngay | Phải xin duyệt trước |
|:---|:---|:---|:---|
| **Kỹ thuật / Quy trình** | Điều phối công việc trong nhóm, ưu tiên ticket trong WIP Limit, thay đổi quy trình nội bộ nhỏ | Mọi thay đổi quy trình ảnh hưởng SLA hoặc giao tiếp KH | Thay đổi kiến trúc, stack kỹ thuật, cấu hình môi trường Prod |
| **Tài chính** | Chi phí vận hành thông thường trong ngân sách đã duyệt | Burn rate vượt [X]% kế hoạch tháng | Mọi chi phí phát sinh ngoài ngân sách, bất kể số tiền |
| **Nhân sự** | Sắp xếp lịch làm việc, phân chia ticket trong team | Nhân sự cần OT liên tục > [X] ngày | Điều chuyển, thay đổi phân bổ % nhân sự dùng chung |
| **Phạm vi / Hợp đồng** | Từ chối ticket thiếu DoR (trả lại để bổ sung thông tin) | Mọi tranh chấp Bug vs. CR kéo dài > [X] ngày | Mọi thay đổi phạm vi hợp đồng, dù nhỏ |

---

## T5: Risk Register, Issue Log & Assumption Log

> **Cơ sở PMBOK® 8th:** *Risk Performance Domain (Sec 2.7)*, *Risk vs. Issue*, *Probability & Impact Matrix (Sec 5, Fig 5-14)*, *Risk Breakdown Structure (Sec 4, Fig 4-5)*, *Unknown-Known (Fig 2-46)*, *Assumption Log (Sec 4)*.

---

**PHẦN A — RISK REGISTER (Sổ Đăng Ký Rủi Ro)**

| ID | Dự án | Mô tả rủi ro (Cause–Event–Consequence) | Danh mục | P (1–5) | I (1–5) | P×I | Mức độ | Chiến lược giảm thiểu (R/A/T/E/A*) | Người giám sát | Trigger cảnh báo | Review date |
|:---:|:---|:---|:---:|:---:|:---:|:---:|:---:|:---|:---:|:---|:---:|
| R01 | [DA A] | *Do* server vật lý dự án A đang dùng OS hết vòng đời (EOL), *có thể dẫn đến* không nhận bản vá bảo mật khẩn cấp, *gây hậu quả* vi phạm tuân thủ và nguy cơ bị xâm nhập. | Kỹ thuật | 3 | 5 | 15 | 🔴 Cao | **Transfer + Mitigate:** Lên kế hoạch nâng cấp OS/Cloud Migration Q1; tạm thời tăng WAF rules. | [Tech Lead] | Có advisory CVE mới cho OS version hiện tại | DD/MM/YY |
| R02 | [DA B] | *Do* chỉ có 1 người duy nhất biết deploy thủ công module Payment của dự án B, *có thể dẫn đến* tắc nghẽn toàn bộ khả năng release nếu người này nghỉ phép/nghỉ việc. | Nhân sự | 4 | 4 | 16 | 🔴 Cao | **Mitigate:** Viết Runbook deploy trong 2 tuần; cross-train 1 DevOps backup. | [PM] | Người đó thông báo nghỉ phép | DD/MM/YY |
| R03 | [Nhiều DA] | *Do* nguồn lực QC dùng chung, *có thể dẫn đến* không đủ thời gian test regression khi 2 dự án cùng release 1 tuần. | Nguồn lực | 4 | 3 | 12 | 🟡 Trung bình | **Avoid:** Ban hành quy tắc: không lên kế hoạch release cùng tuần cho 2+ dự án dùng chung QC khi chưa được PM phê duyệt. | [PM] | 2 lịch release trùng nhau trong calendar | DD/MM/YY |
| ... | ... | ... | ... | ... | ... | ... | ... | ... | ... | ... | ... |

> *Chiến lược: **R**educe/Mitigate (Giảm) | **A**void (Tránh) | **T**ransfer (Chuyển — bảo hiểm/hợp đồng) | **E**xploit/Enhance (Tận dụng rủi ro tích cực) | **A**ccept (Chấp nhận — Active hoặc Passive)*

---

**PHẦN B — ISSUE LOG (Nhật Ký Vấn Đề — Đang Xảy Ra)**

| ID | Dự án | Mô tả vấn đề | Mức độ ảnh hưởng | Ngày phát hiện | Người giải quyết | Hành động & Tiến độ | Deadline | Trạng thái |
|:---:|:---|:---|:---:|:---:|:---:|:---|:---:|:---:|
| I01 | [DA E] | Chứng chỉ SSL domain phụ hết hạn sau 12 ngày. | 🔴 Sẽ ảnh hưởng SLA nếu browser chặn kết nối KH | [DD/MM] | [DevOps Lead] | Đã gửi yêu cầu gia hạn lên bộ phận hạ tầng ngày [DD]. Chờ approve. | [DD+10] | 🟡 In Progress |
| I02 | [DA C] | Môi trường Staging dự án C thiếu RAM, không chạy được load test → QC phải test trực tiếp gần Prod. | 🟡 Tăng rủi ro release | [DD/MM] | [Tech Lead] | Đề xuất nâng cấp VPS Staging đã gửi Sponsor. Đang chờ ngân sách. | [DD+7] | 🟡 Pending Budget |

---

**PHẦN C — ASSUMPTION LOG (Nhật Ký Giả Định & Ràng Buộc)**

| ID | Dự án | Giả định / Ràng buộc | Loại | Nguy cơ nếu giả định sai | Người xác nhận | Ngày xác nhận | Trạng thái |
|:---:|:---|:---|:---:|:---|:---:|:---:|:---:|
| A01 | Tất cả | Nhân sự Dev/QC dùng chung sẽ không có tình trạng nghỉ ốm đột ngột hoặc nghỉ việc trong Q1. | Giả định | Tắc nghẽn delivery toàn portfolio — cần kích hoạt kế hoạch backup ngay. | [HR/Resource Manager] | DD/MM | ⚠️ Chưa xác nhận |
| A02 | [DA A] | API thanh toán của 3rd-party [Tên] sẽ duy trì uptime >= 99.5% và không thay đổi API spec mà không báo trước 30 ngày. | Giả định | Phát sinh bug P1 ngoài tầm kiểm soát của team — cần điều khoản bồi thường trong hợp đồng với vendor. | [Client PO / Legal] | DD/MM | ✅ Đã xác nhận HĐ |

---

## T6: Integrated Change Request & 6-Domain Impact Analysis Form

> **Cơ sở PMBOK® 8th:** *Assess and Implement Changes (Sec 2.1.6.9, Fig 2-11)*, *Integrated Change Control vs. Backlog Management*, *Scope Performance Domain (Sec 2.2)*, *Finance (Sec 2.4)*, *Risk (Sec 2.7)*, *Procurement (Appendix X4)*.

---

```
══════════════════════════════════════════════════════════════════════
              CHANGE REQUEST FORM & IMPACT ANALYSIS
══════════════════════════════════════════════════════════════════════
CR ID: CR-[Dự án]-[YYYY]-[NNN]        Ngày tạo: [DD/MM/YYYY]
Dự án: [Tên dự án]                     Loại: ☐ CR Mới  ☐ Hotfix Bất thường
Người yêu cầu: [Tên + Role]            Priority đề xuất: ☐ Khẩn ☐ Cao ☐ Trung bình ☐ Thấp

──────────────────────────────────────────────────────────────────────
1. MÔ TẢ YÊU CẦU & LÝ DO NGHIỆP VỤ
──────────────────────────────────────────────────────────────────────
Yêu cầu cụ thể:
[Mô tả chi tiết — QUÉ làm, KHÔNG phải cách làm]

Lý do kinh doanh & giá trị kỳ vọng:
[Tại sao cần thay đổi này? KPI nào được cải thiện?]

Phân loại (PM xác nhận):
☐ Bug/Defect (Nằm trong SLA bảo hành — không tính phí)
☐ Configuration/Operational Support (Trừ gói Support Hours)
☐ Change Request (CR — Cần estimate và phê duyệt thương mại)

──────────────────────────────────────────────────────────────────────
2. PHÂN TÍCH TÁC ĐỘNG 6 MIỀN (6-Domain Impact Analysis)
──────────────────────────────────────────────────────────────────────
[1] SCOPE IMPACT
  Thay đổi luồng nghiệp vụ, giao diện, API: ☐ Có ☐ Không
  Nếu Có, mô tả: ___________________________________________
  Tính năng liên quan có thể bị ảnh hưởng chéo: ___________

[2] QUALITY & REGRESSION RISK
  Mức độ regression risk: ☐ Thấp ☐ Trung bình ☐ Cao
  Module/Tính năng cần test hồi quy: _____________________
  Ước tính giờ QC cần thiết: ______ giờ
  Có cần UAT với khách hàng không: ☐ Có (____ngày) ☐ Không

[3] SCHEDULE & RESOURCE IMPACT
  Ước tính effort (Dev): ______ giờ / ______ ngày
  Ước tính effort (QC): ______ giờ / ______ ngày
  Ảnh hưởng đến lịch release khác: ☐ Có ☐ Không
  Nếu Có, dự án nào bị ảnh hưởng: ________________________
  Có cần điều chuyển nhân sự dùng chung: ☐ Có ☐ Không

[4] FINANCE IMPACT
  Loại hợp đồng: ☐ Fixed Retainer ☐ T&M ☐ Fixed Price CR
  Nếu Fixed Retainer: Trừ vào gói tháng [MM/YYYY] = ____ giờ
  Nếu T&M / New CR: Giá trị ước tính = ____________ [đơn vị]
  Có vượt ngưỡng cần Sponsor phê duyệt: ☐ Có ☐ Không
  Tác động đến Contingency Reserve: ☐ Có ☐ Không

[5] INFRA / DEVOPS / SECURITY IMPACT
  Thay đổi DB schema (cần migration): ☐ Có ☐ Không
  Thay đổi cấu hình server/cloud/firewall: ☐ Có ☐ Không
  Ảnh hưởng bảo mật/tuân thủ (PII, GDPR, ISO): ☐ Có ☐ Không
  Cần kiểm tra tải (Load test): ☐ Có ☐ Không
  Kế hoạch Rollback nếu deploy lỗi: ______________________

[6] KNOWLEDGE / DOCUMENTATION IMPACT
  Cần cập nhật tài liệu vận hành (Runbook): ☐ Có ☐ Không
  Cần cập nhật hướng dẫn người dùng (User Guide): ☐ Có ☐ Không
  Cần thông báo cho bộ phận Support/L1: ☐ Có ☐ Không

──────────────────────────────────────────────────────────────────────
3. PHƯƠNG ÁN ĐỀ XUẤT & ĐÁNH ĐỔI
──────────────────────────────────────────────────────────────────────
Phương án 1 (Khuyến nghị): ___________________________________
  → Effort: _____ | Timeline: _____ | Rủi ro: Thấp/TB/Cao

Phương án 2 (Nếu có): ________________________________________
  → Effort: _____ | Timeline: _____ | Rủi ro: Thấp/TB/Cao

Lý do PM khuyến nghị phương án [1/2]: ________________________

──────────────────────────────────────────────────────────────────────
4. QUYẾT ĐỊNH PHÊ DUYỆT
──────────────────────────────────────────────────────────────────────
☐ DUYỆT — Triển khai theo phương án: ___
☐ DUYỆT CÓ ĐIỀU KIỆN — Điều kiện: ____________________________
☐ TRÌ HOÃN — Lý do: _________________________________________
☐ TỪ CHỐI — Lý do: __________________________________________

Người phê duyệt: ___________________   Chức danh: ___________
Ngày phê duyệt: ____________________   Chữ ký: ______________
══════════════════════════════════════════════════════════════════════
```

---

## T7: Team Charter & Ways of Working

> **Cơ sở PMBOK® 8th:** *Team Charter (Sec 4)*, *Principle 3.8 Build an Empowered Culture (Standard p. 54)*, *Principle 3.6 Psychological Safety (Standard p. 48)*, *Definition of Ready/Full Kit & Definition of Done (Sec 5, p. 151)*, *Kanban Board & WIP Limits (Sec 5, Fig 5-25)*, *Daily Coordination Meeting (Sec 5)*.

---

```markdown
# TEAM CHARTER — WAYS OF WORKING
**Team:** [Tên nhóm / Dự án / Portfolio]  
**Hiệu lực từ:** [DD/MM/YYYY] | **Review định kỳ:** [Hàng Quý / Sau mỗi Retrospective]  
**Thành viên ký kết:** [Danh sách tên — đây là cam kết tập thể, không phải lệnh PM]

---
## 1. MỤC TIÊU CHUNG & GIÁ TRỊ ĐỘI (Shared Purpose & Team Values)
Chúng ta tồn tại để: **[Mô tả mục tiêu value delivery của team — VD: "Duy trì hoạt động ổn định và phát triển bền vững cho 6 hệ thống khách hàng với SLA >= 95%, đồng thời liên tục cải tiến chất lượng & tốc độ delivery"]**

Giá trị cốt lõi chúng ta cam kết:
- 🤝 **Tin tưởng & An toàn tâm lý:** Mọi người được nói ra vấn đề, lỗi lầm mà không sợ bị đổ lỗi cá nhân.
- 📢 **Minh bạch:** Trạng thái công việc, rủi ro, và vướng mắc được chia sẻ sớm, không để tới phút chót.
- 🎯 **Tập trung vào hệ thống:** Khi có lỗi, chúng ta tìm nguyên nhân hệ thống trước, không phán xét cá nhân.
- 🔄 **Liên tục cải tiến:** Mỗi sự cố là cơ hội học hỏi, không phải cơ hội trừng phạt.

---
## 2. NHỊP VẬN HÀNH & LỊCH HỌP CHUẨN (Operating Cadence)

| Cuộc họp | Tần suất | Thời gian | Người dẫn | Mục đích |
|:---|:---:|:---:|:---:|:---|
| Daily Standup / Async Check-in | Hàng ngày | 09:00, max 15 phút | Rotating | Ba câu hỏi: Hôm qua làm gì? Hôm nay làm gì? Có gì đang tắc? |
| Weekly Backlog Triage & Refinement | Thứ 3 hàng tuần | 10:00–11:00 | PM | Phân loại Bug/CR, cập nhật ưu tiên, loại bỏ ticket rác |
| Bi-weekly Release Readiness Review | Thứ 6 cách tuần | 14:00–15:00 | PM + Tech Lead | Go/No-Go, kiểm tra Gate Release (T10) |
| Monthly Portfolio Retrospective | Ngày cuối tháng | 90 phút | Rotating | AAR (T8): Tốt gì? Cải thiện gì? Hành động tháng sau? |

---
## 3. DEFINITION OF READY — FULL KIT (Ticket Phải Đủ Điều Kiện Trước Khi Vào Sprint/Làn Dev)
Một ticket được đưa vào làn **"Ready for Dev"** khi và chỉ khi có đủ:
- [ ] Mô tả rõ ràng hành vi kỳ vọng **và** hành vi thực tế (với Bug)
- [ ] Các bước tái hiện chi tiết + môi trường tái hiện (với Bug)
- [ ] Acceptance Criteria được viết bằng ngôn ngữ kiểm chứng được (Với CR: "Given... When... Then...")
- [ ] Dữ liệu test mẫu hoặc tài khoản test đã chuẩn bị sẵn
- [ ] Màn hình thiết kế/mockup đính kèm nếu ảnh hưởng UI
- [ ] Phân loại Severity/Priority đã được PM/Tech Lead xác nhận
- [ ] Nếu là CR: Đã có CR Form (T6) với Impact Analysis và phê duyệt tài chính

> **Quy tắc:** Dev được quyền — và được khuyến khích — TRẢ LẠI ticket thiếu thông tin (chuyển sang cột "Needs Info") thay vì tự đoán và làm lại. PM sẽ bảo vệ quyền này.

---
## 4. DEFINITION OF DONE (Ticket Được Coi Là Hoàn Thành Khi)
- [ ] Code đã được Peer Review (>= 1 approval từ người khác ngoài tác giả)
- [ ] Unit Test bao phủ logic mới (nếu áp dụng)
- [ ] CI/CD pipeline xanh hoàn toàn trên nhánh Staging
- [ ] QC đã verify trên môi trường Staging và approve
- [ ] Release Notes / Mô tả thay đổi đã cập nhật
- [ ] Tài liệu vận hành/Runbook đã cập nhật (nếu cần theo T6)
- [ ] Ticket trạng thái chuyển sang "Done" trên Jira/Tool với link PR và môi trường đã deploy

---
## 5. WIP LIMITS & PRIORITIZATION RULES (Giới Hạn Công Việc Đang Chạy)
- **WIP cá nhân tối đa:** `[2]` task đang chạy song song cùng lúc (nguyên tắc *Stop Starting, Start Finishing*).
- **WIP làn Expedite (Hotfix P1):** Tối đa `[1]` Expedite đồng thời — nếu vào P1 thứ 2, PM phải điều phối ngay.
- **WIP làn In-Progress tổng team:** `[Tổng số người × 1.5]` tickets — khi đạt ngưỡng, KHÔNG nạp thêm cho đến khi đóng được ít nhất 1 ticket.
- **Quy tắc ưu tiên mặc định (nếu không có chỉ đạo khác từ PM):** P1 > P2 (SLA) > CR Tier 1 đã duyệt > P3 > CR Tier 2 > Tech Debt/Improvement.

---
## 6. QUY TẮC GIAO TIẾP & XỬ LÝ XUNG ĐỘT
- Mọi quyết định kỹ thuật quan trọng (architecture, security, DB schema) phải được ghi lại dưới dạng **ADR (Architecture Decision Record)** trên Confluence/Notion trong 48 giờ.
- Mọi tranh cãi kéo dài > 15 phút mà không ra kết quả → **Timeboxed Decision**: mỗi bên 5 phút trình bày bằng dữ liệu → PM ra quyết định trong 2 phút hoặc escalate ngay.
- Không dùng các kênh cá nhân (Zalo/Facebook) để giao việc chính thức. Mọi yêu cầu công việc phải qua Ticket/Tool được đội ngũ chấp nhận.
- Báo cáo sự cố P1 không chờ họp — kêu ngay trên kênh khẩn cấp được định nghĩa trong T3.
```

---

## T8: After-Action Review (AAR) & Lessons Learned Record

> **Cơ sở PMBOK® 8th:** *AARs — 4 Questions (Sec 5, pp. 145–146)*, *In-Progress Postmortems (Sec 5, p. 174)*, *Manage Project Knowledge — Tacit vs. Explicit (Sec 2.1.6.5, pp. 24–26)*, *Blameless Culture (Sec 2.6 & 3.6)*.
>
> **Thực hiện ngay sau mỗi:** Sự cố P1/P2, Release lớn gặp vấn đề, Kết thúc chu kỳ hàng tháng, hoặc bất kỳ sự kiện nào mà team học được điều quan trọng. Tối đa 25–30 phút.

---

```markdown
# AFTER-ACTION REVIEW (AAR) / IN-PROGRESS POSTMORTEM
**Sự kiện:** [Mô tả ngắn — VD: "P1 — Sập module Login lúc 22:30 ngày DD/MM"]
**Dự án:** [Tên] | **Ngày AAR:** [DD/MM/YYYY] | **Người dẫn:** [PM / Rotating]
**Thành viên tham gia:** [Danh sách]
**Thời gian sự kiện (nếu là Incident):** [Phát hiện: HH:MM] → [Khắc phục hoàn toàn: HH:MM] | MTTR: [X giờ Y phút]

---
### ⚠️ NGUYÊN TẮC BẤT DI BẤT DỊCH: BLAMELESS CULTURE
> Mục tiêu AAR này là **cải thiện hệ thống và quy trình**, KHÔNG phải tìm người có lỗi để phán xét.
> Mọi câu hỏi "Tại sao?" hướng đến **Nguyên nhân hệ thống**, không nhắm vào cá nhân.

---
## CÂU HỎI 1: KẾ HOẠCH / KỲ VỌNG BAN ĐẦU LÀ GÌ? (What was planned/expected?)
[Mô tả trạng thái dự kiến trước sự kiện: Release dự kiến xanh; Hệ thống dự kiến uptime 100%; Timeline dự kiến xong lúc...]

---
## CÂU HỎI 2: THỰC TẾ ĐIỀU GÌ ĐÃ XẢY RA? (What actually happened?)
**Timeline sự kiện chi tiết (Chronological):**
| Thời gian | Sự kiện | Người thực hiện |
|:---:|:---|:---:|
| [HH:MM] | Nhận alert đầu tiên từ [Monitoring Tool / Khách hàng báo] | [Tên] |
| [HH:MM] | Xác định scope bị ảnh hưởng: [Module/User base] | [Tên] |
| [HH:MM] | Thử giải pháp 1: [Mô tả] → Kết quả: [Thành công/Thất bại] | [Tên] |
| [HH:MM] | Quyết định Rollback / Áp dụng hotfix | PM + Tech Lead |
| [HH:MM] | Hệ thống khôi phục hoàn toàn. Thông báo xong cho KH. | [Tên] |

---
## CÂU HỎI 3: TẠI SAO CÓ SỰ KHÁC BIỆT? ROOT CAUSE ANALYSIS
**Root Cause (5 Whys / Fishbone):**
- **Why 1:** [VD: Tại sao Login bị sập? → Vì deploy version mới làm hỏng session handling]
- **Why 2:** [VD: Tại sao session handling bị hỏng? → Vì thư viện auth nâng cấp version có breaking change]
- **Why 3:** [VD: Tại sao breaking change không được phát hiện trước? → Vì không có auto test coverage cho session flow]
- **Why 4:** [VD: Tại sao không có auto test? → Vì chưa có thời gian viết sau khi feature rush]
- **Why 5 (Root):** [VD: Vì thiếu DoD yêu cầu coverage cho critical flows trước khi merge]

**Phân loại nguyên nhân (Fishbone Categories):**
- 👥 People: [...]
- ⚙️ Process: [...]
- 🖥️ Technology/Code: [...]
- 🌐 Environment/Infra: [...]
- 📦 Data: [...]
- 🔗 3rd-Party: [...]

---
## CÂU HỎI 4: HÀNH ĐỘNG CẢI TIẾN CỤ THỂ (What will we do differently next time?)

| # | Hành động cải tiến | Loại | Người chịu trách nhiệm | Deadline | Trạng thái |
|:---:|:---|:---:|:---:|:---:|:---:|
| 1 | Thêm integration test cho session flow vào DoD (Gate 2 CI/CD) | Process | [QC Lead] | [DD+7] | ⏳ Pending |
| 2 | Thêm bước kiểm tra Breaking Change vào checklist Upgrade thư viện | Process | [Tech Lead] | [DD+5] | ⏳ Pending |
| 3 | Viết Runbook xử lý session failure để L1/L2 có thể xử lý mà không cần Tech Lead | Knowledge | [Dev BE] | [DD+3] | ⏳ Pending |
| 4 | Thêm Synthetic Monitor test luồng Login trên Prod mỗi 5 phút | Technology | [DevOps] | [DD+3] | ⏳ Pending |

---
## TÁC ĐỘNG VÀ BÀI HỌC (Impact & Key Takeaways)
**Tác động đến SLA/KH:** [Mô tả — VD: "Hệ thống không khả dụng 1h45m, ảnh hưởng ~[X] người dùng. SLA tháng này từ 99.9% xuống 99.7%. Đã thông báo KH kịp thời và nhận phản hồi chấp nhận."]
**Bài học cốt lõi (1–2 câu):** [VD: "Quality gate trong CI/CD phải bắt buộc include critical flow tests trước khi bất kỳ dependency upgrade nào được merge vào nhánh chính."]
**Chia sẻ bài học này đến:** ☐ Toàn team 6 dự án ☐ Tech/DevOps Community ☐ Cập nhật Confluence/Runbook
```

---

## T9: Multi-Project Capacity, Resource Leveling & Cost of Quality Tracker

> **Cơ sở PMBOK® 8th:** *Resources Performance Domain (Sec 2.6)*, *Resource Leveling & Smoothing (Sec 5, Fig 5-18)*, *Cost of Quality (Sec 5, Fig 5-3)*, *Finance (Sec 2.4)*, *Theory of Constraints (Sec 5)*, *Work Performance Data (Sec 4)*.

---

**PHẦN A — CAPACITY & ALLOCATION TRACKER (Hàng Tuần)**

| Thành viên | Role | DA A | DA B | DA C | DA D | DA E | DA F | Internal/ Admin | Tổng (nên = 100%) | Trạng thái |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| [Tên Dev 1] | BE Dev | 60% | 40% | — | — | — | — | 0% | 100% | 🟢 OK |
| [Tên Dev 2] | FE Dev | — | — | 50% | 30% | 20% | — | 0% | 100% | 🟢 OK |
| [Tên QC 1] | QC | 30% | 30% | 30% | — | — | — | 10% | 100% | 🟡 Watch |
| [Tên DevOps] | DevOps | 20% | 20% | 20% | 20% | 10% | 10% | 0% | 100% | 🔴 Bottleneck |
| [Tên Tech Lead] | Tech Lead | 40% | 30% | 20% | — | — | — | 10% | 100% | 🟡 Watch |

> **Quy tắc cảnh báo:** Nếu 1 người > 2 dự án AND đang ở làn In-Progress WIP cao → đánh dấu 🔴 Bottleneck và kích hoạt kế hoạch Leveling (cắt task thấp ưu tiên hoặc xin thêm nguồn lực).

---

**PHẦN B — COST OF QUALITY SNAPSHOT (Hàng Tháng — Tính theo Giờ Công)**

> Phân loại mọi giờ công của team trong tháng vào 4 nhóm CoQ:

| Nhóm CoQ (PMBOK Fig 5-3) | Định nghĩa | Giờ công tháng này | % Tổng | Mục tiêu | Trend |
|:---|:---|:---:|:---:|:---:|:---:|
| **Prevention (Phòng ngừa)** | Viết Automation Test, CI/CD pipeline, Review DoR, Training, Viết Runbook | [X] giờ | [X]% | Tăng dần lên 20–25% | ↑ |
| **Appraisal (Kiểm định)** | Manual Test QC, Code Review, Security Audit, Performance Test | [X] giờ | [X]% | Duy trì 15–20% | → |
| **Internal Failure (Thất bại nội bộ)** | Bug tìm thấy TRƯỚC khi lên Prod: Sửa lại code, test lại, fix CI/CD fail | [X] giờ | [X]% | Giảm xuống <15% | ↓ |
| **External Failure (Thất bại bên ngoài)** | Bug lọt Production: Hotfix, chữa cháy, deal với KH, Post-mortem | [X] giờ | [X]% | Giảm xuống <10% | ↓ |
| **Value Delivery (Ngoài CoQ)** | Phát triển CR, nâng cấp, cải tiến kiến trúc, meeting nghiệp vụ | [X] giờ | [X]% | Tăng dần lên >50% | ↑ |
| **TỔNG** | | [100%] | 100% | | |

**Insight tháng này (PM phân tích):**
> *VD: "External Failure chiếm 22% — vượt ngưỡng mục tiêu 10%. Nguyên nhân chính: 3 hotfix liên tiếp trên module Payment của DA B. Hành động: Đầu tư 8 giờ viết Auto Regression Test cho module này trong tháng sau (ROI kỳ vọng: giảm 15–20 giờ External Failure/tháng)."*

---

## T10: Release Phase Gate & Operational Handover / Closure Checklist

> **Cơ sở PMBOK® 8th:** *Close Project or Phase (Sec 2.1.6.11)*, *Phase Gate (End-of-Phase Reviews — Standard Sec 4.1)*, *Closing Focus Area (Standard Sec 4.5.5)*, *Quality Check Results (Tables 2-5 to 2-11)*, *Manage Configuration (Sec 4)*.

---

```markdown
# RELEASE PHASE GATE & GO/NO-GO CHECKLIST
**Dự án:** [Tên] | **Version:** [v.X.Y.Z] | **Planned Release:** [DD/MM/YYYY HH:MM]
**Cửa sổ bảo trì (Maintenance Window):** [HH:MM – HH:MM, Ngày Thứ...]
**PM (Accountable):** [Tên] | **Tech Lead:** [Tên] | **QC Lead:** [Tên] | **DevOps:** [Tên]

---
## GATE 1: CODE & DOCUMENTATION READINESS (T-5 ngày trước release)
- [ ] Toàn bộ ticket trong Release này đạt Definition of Done (T7)
- [ ] PR đã được Merge vào nhánh release, không còn conflict
- [ ] CI/CD Pipeline xanh 100% trên nhánh release (Build + Unit Test + Lint/SAST)
- [ ] Release Notes đã viết xong và review (bao gồm: Tính năng mới, Bug đã fix, Breaking Changes nếu có)
- [ ] CR Form (T6) và phê duyệt đã lưu trữ đủ cho mọi thay đổi trong release này
- [ ] DB Migration script đã sẵn sàng **VÀ** có Rollback script tương ứng

## GATE 2: STAGING VALIDATION (T-3 ngày trước release)
- [ ] Deploy thành công lên môi trường Staging (cấu hình tương đồng Production)
- [ ] Auto Smoke Test / Regression Test đã chạy xanh trên Staging
- [ ] QC Manual Test đã verify toàn bộ Acceptance Criteria của release này trên Staging
- [ ] Performance/Load Test đã chạy (nếu CR ảnh hưởng hiệu năng) — Kết quả: [Pass/Fail]
- [ ] UAT với Khách hàng đã hoàn thành (nếu yêu cầu) — Người xác nhận: [Tên KH]
- [ ] Không còn Critical/High bug mở chưa giải quyết trong scope release này

## GATE 3: OPERATIONAL READINESS (T-1 ngày trước release)
- [ ] Backup Snapshot Production đã tạo ngay trước cửa sổ deploy
- [ ] Danh sách nhân sự On-call đã xác nhận và sẵn sàng (Dev, DevOps, QC tối thiểu)
- [ ] Thông báo bảo trì đã gửi cho Khách hàng đúng SLA cam kết trước (thường 24–48h)
- [ ] Kế hoạch Rollback đã được xem xét và xác nhận: Thời gian rollback ước tính = [X phút], Lệnh rollback: [Link/Script]
- [ ] Monitoring & Alerting đã cấu hình thêm ngưỡng cảnh báo nếu có thay đổi mới
- [ ] Feature Flag (nếu dùng) đã cấu hình đúng — phát hành dần (Canary) hay toàn bộ (Full)

## GATE 4: POST-DEPLOY VERIFICATION (T+15 phút sau khi deploy Production)
- [ ] Healthcheck endpoints trả về 200 OK
- [ ] Synthetic Smoke Test tự động trên Production đã Pass (nếu có)
- [ ] Kiểm tra thủ công 3–5 Critical User Journeys đã xác định trong Canvas (T1)
- [ ] Error Rate trên APM/Monitoring ở mức bình thường (không có spike bất thường)
- [ ] Team On-call đang theo dõi thêm 60 phút sau deploy

---
## ⛔ ĐIỀU KIỆN KÍCH HOẠT ROLLBACK NGAY LẬP TỨC (Không cần họp bàn)
Rollback ngay khi gặp **BẤT KỲ** điều kiện sau:
- [ ] Error Rate tăng đột biến > [5]% so với baseline thông thường trong 10 phút đầu
- [ ] Bất kỳ Critical User Journey nào trong Blast Radius 🔴 bị lỗi
- [ ] Healthcheck endpoint liên tục timeout > [2] phút
- [ ] Nhận được 3+ báo cáo lỗi từ người dùng thực trong 15 phút đầu

**Người có quyền ra lệnh Rollback:** PM (A) + Tech Lead (R) — không cần chờ Sponsor phê duyệt trong tình huống khẩn cấp Production (đã được ủy quyền trước trong RACI T4).

---
## HOÀN TẤT & LƯU TRỮ (Post-Release Closure)
- [ ] Toàn bộ ticket trong Release đã đóng và link version/release trên Jira/Tool
- [ ] Release log đã cập nhật trên Confluence/Notion (ngày release, version, ai deploy, kết quả post-deploy check)
- [ ] Nếu gặp sự cố: AAR (T8) đã được lên lịch trong 24–48 giờ tới
- [ ] Nếu release thành công suôn sẻ: Gửi lời cảm ơn ngắn đến team (tích lũy văn hóa tích cực — PMBOK p. 90)
- [ ] Thông báo Release hoàn thành cho Khách hàng + Sponsor
```

---

> **Chúc mừng!** Bạn vừa hoàn tất bộ 4 tài liệu đầy đủ cho hành trình chuyển đổi QC → PM. Hãy quay lại [00_INDEX_Lo_Trinh_Chuyen_Doi_QC_Sang_PM.md](file:///d:/OneDrive/Desktop/PM/00_INDEX_Lo_Trinh_Chuyen_Doi_QC_Sang_PM.md) để xem lại lộ trình tổng thể và theo dõi tiến độ 30–60–90 ngày của mình.
>
> **Nguồn gốc chuẩn mực:** Toàn bộ template trong tài liệu này được thiết kế dựa trên *PMBOK® Guide — 8th Edition* (Sections 2–5) và *The Standard for Project Management (ANSI/PMI 99-001-2025)*, điều chỉnh thực tế cho bối cảnh 3–6 dự án Maintenance giai đoạn Maturity/Revisions.
