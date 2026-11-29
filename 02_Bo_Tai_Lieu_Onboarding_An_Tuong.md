# 02. Bộ Tài Liệu Onboarding Ấn Tượng Dành Cho PM Tiếp Quản 3–6 Dự Án Maintenance (Chuẩn PMBOK® 8th Edition)

> **Mục tiêu tài liệu:** Trang bị cho bạn (từ nền tảng QC vừa được bổ nhiệm làm PM quản lý 3–6 dự án giai đoạn Maintenance) một **bộ hồ sơ onboarding hoàn chỉnh, chiến lược tiếp cận theo từng nhóm stakeholder, kịch bản đối thoại (talk tracks), hệ thống câu hỏi tư duy phản biện (critical thinking questions)** và **kế hoạch xử lý định kiến/phản đối**. Mọi tài liệu đều bám gốc **PMBOK® 8th Edition** (*Stakeholders, Governance, Scope, Schedule, Finance, Resources, Risk* & *Sec 4/5*).

---

## Mục Lục

1. [Nguyên Tắc Vàng Khi Onboarding Từ Vị Thế QC Lên PM](#1-nguyên-tắc-vàng-khi-onboarding-từ-vị-thế-qc-lên-pm)
2. [Bản Đồ Stakeholder & Chiến Lược Tác Động Theo 4 Hướng (Directions of Influence)](#2-bản-đồ-stakeholder--chiến-lược-tác-động-theo-4-hướng-directions-of-influence)
3. [Bộ 7 Tài Liệu Onboarding Cần Chuẩn Bị & Trình Bày (The Onboarding Pack)](#3-bộ-7-tài-liệu-onboarding-cần-chuẩn-bị--trình-bày-the-onboarding-pack)
4. [Kịch Bản Chuỗi Buổi Họp Onboarding (Agenda, Talk Tracks & Deliverables)](#4-kịch-bản-chuỗi-buổi-họp-onboarding-agenda-talk-tracks--deliverables)
5. [Ngân Hàng Câu Hỏi Tư Duy Phản Biện (Critical Thinking Questions — Starbursting & Unknown-Known)](#5-ngân-hàng-câu-hỏi-tư-duy-phản-biện-critical-thinking-questions--starbursting--unknown-known)
6. [Xử Lý Phản Đối & Thiên Kiến Nhận Thức (Objection & Bias Handling)](#6-xử-lý-phản-đối--thiên-kiến-nhận-thức-objection--bias-handling)
7. [Checklist Chuẩn Bị Trước – Trong – Sau Tuần Onboarding Đầu Tiên](#7-checklist-chuẩn-bị-trước--trong--sau-tuần-onboarding-đầu-tiên)

---

## 1. Nguyên Tắc Vàng Khi Onboarding Từ Vị Thế QC Lên PM

Theo **PMBOK® 8th Edition** (*Standard Sec 2.5 Spheres of Influence, Sec 3.6 Be an Accountable Leader, Sec 2.5 Stakeholders*):

1. **Không bước vào buổi onboarding như một "tân binh xin chỉ việc" hay "QC đi bắt lỗi" — hãy bước vào như một "System & Value Steward" (Người bảo vệ giá trị hệ thống):**
   - Trong môi trường *Maintenance* (giai đoạn *Maturity / Revisions* — Fig 2-5, p. 23), lãnh đạo và khách hàng không cần một PM chỉ biết giục tiến độ suông. Họ sợ nhất **sự cố Production, chi phí vận hành phình to, hồi quy (regression), và mất tri thức khi bàn giao**.
   - Xuất thân QC giúp bạn nắm sẵn vũ khí mạnh nhất: **tư duy hệ thống, thấu hiểu điểm gãy kỹ thuật, nhạy cảm với Cost of Quality (CoQ), và góc nhìn người dùng cuối**.
2. **Tuân thủ nguyên tắc *Seek First to Diagnose, Then to Prescribe* (Chẩn đoán trước, kê đơn sau):**
   - Theo *PMBOK Sec 2.1.6.7.1* và *Sec 2.6.2.4.2* (*Dialogue vs. Debate*), trong 2 tuần đầu bạn **không thay đổi quy trình một cách đột ngột** khi chưa có dữ liệu (*Work Performance Data* & *Baseline*). Thay vào đó, bạn mang tới **Project Canvas**, **Hiện trạng Health Audit**, và **câu hỏi đúng** để tạo sự đồng thuận (*Buy-in*).
3. **Nói bằng ngôn ngữ Giá trị & Rủi ro, không nói bằng ngôn ngữ Test Case:**
   - **Đừng nói:** *"Em thấy dự án X chưa có automation test nên dễ bug lắm."*
   - **Hãy nói:** *"Hiện tại tỷ lệ External Failure Cost (bug lọt production) của dự án X đang chiếm Y% effort của team Dev, đẩy Lead Time xử lý CR lên Z ngày. Em đề xuất áp dụng Shift-Left Quality Gate trong CI/CD để thu hồi N giờ capacity/tháng cho backlog nâng cấp."*
4. **Minh bạch hóa ranh giới giữa 3–6 dự án ngay từ ngày đầu:**
   - Rủi ro lớn nhất của PM ôm nhiều dự án maintenance là *Context Switching* và *Shared Resource Contention* (xung đột tài nguyên dùng chung). Buổi onboarding phải làm rõ **mức ưu tiên (Priority Tiering)** giữa các dự án theo cấp độ *Sponsor / PMO*.

---

## 2. Bản Đồ Stakeholder & Chiến Lược Tác Động Theo 4 Hướng (Directions of Influence)

Áp dụng mô hình **Directions of Influence** (PMBOK® Guide Sec 5, p. 201) và **Salience Model** (*Power, Urgency, Legitimacy*) kết hợp **Stakeholder Engagement Assessment Matrix** (*Unaware → Resistant → Neutral → Supportive → Leading*, Fig 5-23):

| Hướng tác động | Nhóm Stakeholder tiêu biểu | Nỗi đau & Quan tâm cốt lõi (What's in it for them?) | Trạng thái mục tiêu (Target Engagement) | Thông điệp định vị của bạn (Value Proposition) |
| :--- | :--- | :--- | :--- | :--- |
| **Upward (Hướng lên)** | **Sponsor, Portfolio/Account Director, PMO, C-Level** | • SLA có đạt không?<br>• Chi phí OpEx/T&M có vượt ngân sách không?<br>• Rủi ro Production & uy tín với khách hàng?<br>• Khi nào có thể tăng trưởng/up-sell CR? | **Supportive / Leading** | *"Tôi chuyển hóa 3–6 dự án thành danh mục minh bạch theo thời gian thực (RAG Dashboard), kiểm soát Cost of Quality, và cảnh báo sớm rủi ro SLA/tài chính trước khi nó thành sự cố."* |
| **Sideward (Ngang hàng)** | **PM cũ (bàn giao), Delivery/Resource Manager, DevOps/Infra Lead, Ops/Support Lead, Các PM khác** | • Có bị đẩy việc sang không?<br>• Bàn giao có trôi chảy không?<br>• Môi trường CI/CD, deploy schedule có giẫm chân nhau không?<br>• Shared Dev/QC giữa các dự án phân bổ thế nào? | **Supportive** | *"Tôi không đến để phá luật chơi đang chạy; tôi đến để khóa chặt quy trình Release/Handover, giảm nhiễu từ ad-hoc request và chia sẻ capacity minh bạch."* |
| **Downward (Hướng xuống)** | **Tech Lead, Developers, QC/QA Team, BA, UI/UX** | • Sếp mới có hiểu kỹ thuật không hay chỉ ép deadline?<br>• Có bảo vệ team trước scope creep / khách hàng dí hotfix vô lý không?<br>• Có giảm bớt họp hành và context switching giữa 3–6 app không? | **Supportive / Leading** | *"Là người đi lên từ QC, tôi hiểu rõ nỗi đau tech debt, môi trường test thiếu ổn định và bug production. Tôi sẽ dựng DoR/Full Kit & WIP Limit để bảo vệ flow làm việc của team."* |
| **Outward (Hướng ra ngoài)** | **Product Owner phía Khách hàng, Client IT/Ops, 3rd-party Vendors / Cloud Providers** | • Ticket gửi lên có được phản hồi đúng SLA không?<br>• Bản vá có làm hỏng tính năng cũ không?<br>• Bug (bảo hành) vs. CR (tính phí) phân định có công bằng và rõ ràng không? | **Supportive** | *"Một đầu mối (Single Point of Contact) với quy trình Triage rõ ràng, minh bạch trạng thái ticket và chất lượng release có kiểm chứng từ gốc kỹ thuật."* |

---

## 3. Bộ 7 Tài Liệu Onboarding Cần Chuẩn Bị & Trình Bày (The Onboarding Pack)

Để tạo ấn tượng của một PM có tư duy hệ thống chuẩn **PMBOK® 8th Edition**, bạn không nên chỉ mang slide giới thiệu bản thân. Hãy mang theo **Bộ 7 Tài Liệu (Onboarding Pack)** dưới đây — được tinh gọn nhưng đủ chiều sâu để các anh chị thấy bạn **đã nắm mạch máu của cả 3–6 dự án**:

### Tài liệu 1: Portfolio-of-Projects Overview & Maintenance Project Canvas (Cho từng dự án)
* **Cơ sở PMBOK 8th:** *Project Canvas* (Sec 5, Fig 5-15, p. 189), *Project Charter* (Sec 4, Table 4-1), *Value Delivery System* (Standard Fig 2-2).
* **Tại sao gây ấn tượng:** Thay vì đọc những file Word bàn giao dài lê thê 30 trang không ai nhớ, *Project Canvas* (1 trang A4/mỗi dự án) tổng hợp 9–12 ô cốt lõi: Mục tiêu kinh doanh/giá trị duy trì, Phạm vi SLA & Loại hợp đồng (Fixed Price / T&M / Retainer), Kiến trúc tổng quan & Tech Stack, Đội ngũ & Tỷ lệ phân bổ (% allocation), Rủi ro lớn nhất, và KPI thành công.
* **Điểm nhấn QC→PM:** Thêm ô **"Critical User Journeys & Blast Radius"** (Các luồng nghiệp vụ sống còn và bán kính ảnh hưởng nếu hệ thống lỗi) để cho thấy bạn nhìn dự án từ góc độ giá trị kinh doanh & tính liên tục vận hành (*Business Continuity*).

### Tài liệu 2: Stakeholder Map, Engagement Matrix & Multi-Project RACI
* **Cơ sở PMBOK 8th:** *Stakeholder Register*, *Stakeholder Engagement Assessment Matrix* (Fig 5-23), *RACI Matrix* (Fig 5-19), *Governance Escalation Paths* (Sec 2.1).
* **Nội dung cốt lõi:**
  * Danh sách toàn bộ stakeholder của cả 3–6 dự án + *Directions of Influence*.
  * Bảng **RACI quyết định nhanh** cho 6 tình huống nóng nhất trong maintenance: *(1) Phân loại Severity P1/P2, (2) Phê duyệt Hotfix Production ngoài giờ, (3) Phân định Bug vs. CR, (4) Phê duyệt Change Request ảnh hưởng ngân sách/timeline, (5) Rollback sự cố, (6) Điều chuyển nhân sự dùng chung giữa 6 dự án*.
* **Điểm nhấn thực thi:** Làm rõ ai có quyền **A (Accountable)** — tránh tình trạng "cha chung không ai khóc" khi có P1 lúc 11 giờ đêm.

### Tài liệu 3: Baseline Health Audit Report (Chất lượng, SLA, DevOps & Tech Debt)
* **Cơ sở PMBOK 8th:** *Cost of Quality* (Fig 5-3, p. 159), *Embed Quality Principle* (Standard 3.5), *Configuration Management & OPAs* (Standard 2.2), *Check Results* (Sec 2.1–2.7).
* **Đây là "át chủ bài" khẳng định đẳng cấp QC→PM:** Trong 5–7 ngày đầu tiếp nhận (hoặc trước buổi onboarding chính thức với Sponsor/Tech Lead), bạn rà soát dữ liệu 3 tháng gần nhất của 3–6 dự án theo 5 trụ cột:
  1. **SLA & Incident Health:** Tỷ lệ đạt SLA phản hồi/khắc phục (P1/P2/P3), *Reopen Rate*, *Escaped Defect Rate* (bug lọt Production).
  2. **Cost of Quality (CoQ) Snapshot:** Ước lượng % effort team đang đốt cho *Internal/External Failure* (sửa bug, hotfix, chữa cháy) so với *Prevention/Appraisal* và *Value Delivery* (làm CR sinh tiền).
  3. **DevOps & CI/CD Maturity:** Có pipeline tự động build/test/deploy không? Thời gian deploy bao lâu? Có môi trường Staging tương đồng Production (*Parity*) không? Có cơ chế *Rollback* tự động và *Observability/Alerting* không?
  4. **Knowledge & Documentation Risk:** Tài liệu kiến trúc/Runbook có cập nhật không? Có tình trạng *"Single Point of Failure"* (chỉ 1 anh Dev giữ toàn bộ *Tacit Knowledge* của hệ thống) không?
  5. **Financial/Contractual Burn:** Tỷ lệ burn giờ công so với budget/retainer tháng.
* **Cách trình bày:** Dùng ma trận **Heatmap (Đỏ / Vàng / Xanh)** cho cả 3–6 dự án trên 1 trang duy nhất.

### Tài liệu 4: Multi-Project Operating Cadence & Communication Protocol
* **Cơ sở PMBOK 8th:** *Tailoring* (Sec 3), *Communications Management Plan* (Sec 4), *Communication Methods* (Interactive/Push/Pull — Sec 5, p. 153), *Hybrid Development Approach* (Standard 4.2).
* **Nội dung cốt lõi:**
  * Định nghĩa rõ mô hình vận hành **Hybrid** cho từng dự án (ví dụ: Kanban Flow cho Incident/Bug + Periodic Release Sprint 2 tuần cho CR).
  * Lịch nhịp điệu (*Cadence*) hợp nhất để **không bội thực họp hành**: Daily Sync 15 phút theo nhóm sản phẩm hoặc Async Standup; Weekly Triage & Backlog Refinement; Bi-weekly Release Readiness Review; Monthly Executive Portfolio Review.
  * Quy tắc kênh giao tiếp (*Channel Contract*): Kênh nào dùng cho P1 Alert (Interactive + Phone/Call), kênh nào cho Tracking Ticket (Pull: Jira/Azure DevOps), kênh nào cho Báo cáo Sponsor (Push: Email/Dashboard định kỳ).

### Tài liệu 5: Consolidated Risk, Issue & Resilience Register (Rủi ro, Sự cố & Khả năng phục hồi)
* **Cơ sở PMBOK 8th:** *Risk Performance Domain* (Sec 2.7), *Risk vs. Issue*, *Unknown-Known / Unknown-Unknown* (Fig 2-46), *Overall Project Risk & Resilience* (Sec 2.7.2.2), *Cause–Event–Consequence*.
* **Nội dung cốt lõi:** Phân tách rõ:
  * **Issues (Đang xảy ra):** Vd: Chứng chỉ SSL/License sắp hết hạn sau 20 ngày; thư viện Core hết vòng đời (EOL); Server Staging không đủ RAM chạy test hiệu năng.
  * **Risks (Có thể xảy ra):** Dùng công thức *"Do [Nguyên nhân], có thể dẫn đến [Sự kiện rủi ro], gây hậu quả [Tác động đến SLA/Chi phí/Uy tín]"*.
  * **Single Points of Failure & Business Continuity:** Kế hoạch dự phòng khi nhân sự chủ chốt nghỉ phép hoặc hệ thống bên thứ 3 (payment, SMS, Cloud) gặp sự cố.

### Tài liệu 6: Shared Resource Capacity & Dependency Map (Bản đồ Năng lực & Phụ thuộc 3–6 dự án)
* **Cơ sở PMBOK 8th:** *Resources Performance Domain* (Sec 2.6), *Schedule — Flow-based / WIP Limits / TOC* (Standard 4.2, p. 63), *Resource Leveling vs. Smoothing* (Fig 5-18).
* **Nội dung cốt lõi:**
  * Với 3–6 dự án maintenance, hiếm khi mỗi dự án có 1 team riêng 100% full-time. Thường 1 Tech Lead hoặc 1 DevOps hoặc 1 QC phải gánh 2–3 dự án.
  * Tài liệu này vẽ ra bảng **Allocation Matrix** (Ai ngồi dự án nào, bao nhiêu % thời gian, đâu là *Bottleneck Resource*), đồng thời công bố **WIP Limit** (Giới hạn công việc đang chạy song song) để tránh suy giảm năng suất do *Context Switching*.

### Tài liệu 7: 30–60–90 Day Transition & Value Delivery Roadmap
* **Cơ sở PMBOK 8th:** *Progressive Elaboration & Rolling Wave Planning* (Sec 2.3), *Value Delivery* (Standard Sec 2), *Closing / Handover Transition* (Sec 2.1.6.11).
* **Nội dung cốt lõi:** Lộ trình cam kết có thể đo lường được (SMART):
  * **Ngày 1–30 (Stabilize & Baseline):** Hoàn tất bàn giao tri thức (*Knowledge Transfer*), chuẩn hóa phân loại Ticket/SLA, thiết lập Dashboard minh bạch cho 3–6 dự án, xử lý triệt để các Quick-win rủi ro vận hành (SSL, backup, monitoring gaps).
  * **Ngày 31–60 (Optimize Flow & Shift-Left Quality):** Áp dụng *Definition of Ready (Full Kit)* và *Definition of Done*, thiết lập Quality Gate tự động trong CI/CD (regression smoke test, static code analysis), giảm 15–20% bug reopen / ticket trễ hạn.
  * **Ngày 61–90 (Scale Value & Predictability):** Tối ưu *Cost of Quality*, ổn định *Cycle Time / Throughput*, đề xuất nâng cấp kỹ thuật/CR mang lại giá trị kinh doanh (*Value-driven*), thiết lập báo cáo ROI/OpEx định kỳ cho Sponsor.

---

## 4. Kịch Bản Chuỗi Buổi Họp Onboarding (Agenda, Talk Tracks & Deliverables)

Đừng gộp tất cả mọi người vào 1 cuộc họp hỗn loạn. Hãy tổ chức theo **4 vòng tiếp xúc có chủ đích** trong Tuần 1–2:

### Vòng 1: Buổi Nhận Bàn Giao Với PM Tiền Nhiệm / Delivery Lead (60 phút)
* **Mục tiêu PMBOK:** Thu thập *Tacit Knowledge* (tri thức ngầm) & *Historical Information / OPAs* trước khi người bàn giao rời đi (*Sec 2.1.6.5 Manage Project Knowledge*).
* **Tài liệu mang theo:** Checklist bàn giao 3–6 dự án + Draft Project Canvas.
* **Talk Track mở đầu:**
  > *"Cảm ơn anh/chị đã giữ cho 3–6 hệ thống này vận hành thời gian qua. Mục tiêu của em hôm nay không chỉ là nhận danh sách ticket và tài liệu, mà là hiểu những 'luật bất thành văn', những góc khuất kỹ thuật và kỳ vọng ngầm của từng khách hàng để quá trình chuyển giao không làm gián đoạn bất kỳ SLA nào."*
* **Việc phải chốt ngay:** Xác nhận mọi *Unknown-Known* (những sự thật người khác biết nhưng chưa ghi vào tài liệu — Fig 2-46), danh sách đầu mối escalation khẩn cấp, các cam kết miệng (*Verbal Promises*) đã hứa với khách hàng nhưng chưa thành văn bản.

### Vòng 2: Buổi Align Chiến Lược Với Sponsor / PMO / Quản Lý Trực Tiếp (45 phút)
* **Mục tiêu PMBOK:** Khớp *Governance Thresholds, Risk Appetite, Strategic Priority* giữa 3–6 dự án (*Sec 2.1 Governance, Sec 2.7 Risk*).
* **Tài liệu mang theo:** Tài liệu 1 (Portfolio Overview), Tài liệu 3 (Baseline Health Audit Heatmap), Tài liệu 2 (RACI & Escalation), Tài liệu 7 (30-60-90 Roadmap).
* **Talk Track tạo ấn tượng:**
  > *"Trong tuần đầu rà soát 3–6 dự án, em đã hệ thống lại hiện trạng theo 3 trục: Rủi ro SLA, Chi phí chất lượng (Cost of Quality) và Độ phụ thuộc nhân sự. Hiện tại dự án A và C đang ở trạng thái Đỏ/Vàng do [nêu 1–2 dữ liệu cụ thể]. Để em điều phối hiệu quả nhất giữa 6 dự án này, hôm nay em xin xác nhận với anh/chị 3 điểm: (1) Thứ tự ưu tiên chiến lược khi 2 dự án cùng đụng nguồn lực; (2) Ngưỡng rủi ro/ngân sách nào em được tự quyết và ngưỡng nào cần escalate; (3) Định dạng và tần suất báo cáo anh/chị muốn nhận."*

### Vòng 3: Buổi Kết Nối Kỹ Thuật & Team Nội Bộ (Tech Lead, Dev, QC, DevOps — 60 phút)
* **Mục tiêu PMBOK:** Xây dựng *Psychological Safety* (An toàn tâm lý — Standard 3.6), *Team Agreements / Charter* (Sec 4 & Sec 3.8), thiết lập *Servant Leadership*.
* **Tài liệu mang theo:** Tài liệu 4 (Operating Cadence), Tài liệu 6 (Capacity & WIP Limit), Draft Team Charter.
* **Talk Track phá băng (phát huy lợi thế QC→PM):**
  > *"Mọi người đều biết mình xuất thân từ QC trước khi nhận vai trò PM này. Vì vậy mình hiểu rất rõ cảm giác khi nhận một requirement mập mờ từ khách hàng, hay khi phải vừa fix bug production vừa bị hối release gấp trên môi trường không ổn định. Vai trò của mình không phải là ngồi đếm ticket hay thúc giục mọi người làm thêm giờ. Nhiệm vụ của mình là làm tấm khiên bảo vệ flow của team: chặn request đầu vào thiếu thông tin (Full Kit), phân định rạch ròi Bug vs. CR với khách hàng, và cùng DevOps dọn sạch những điểm nghẽn CI/CD để mọi người tập trung làm việc có giá trị nhất."*
* **Hoạt động tạo đột phá:** Chạy nhanh 15 phút bài tập *"3 điều làm anh em tốn thời gian vô ích nhất hiện nay ở 3–6 dự án là gì?"* (dùng *Brainwriting* — Sec 5, tránh người to tiếng át người trầm tính).

### Vòng 4: Buổi Ra Mắt Khách Hàng / Product Owner / Vendor (30–45 phút / mỗi khách hàng)
* **Mục tiêu PMBOK:** Chuyển trạng thái Stakeholder sang *Supportive*, thống nhất *Communication Plan* & *Change Control Path* (*Sec 2.5 Stakeholders, Sec 2.1.6.9 Assess & Implement Changes*).
* **Tài liệu mang theo:** Project Canvas (bản tóm tắt đối ngoại), Kênh tiếp nhận & Ma trận SLA, Lịch Release dự kiến.
* **Talk Track chuyên nghiệp:**
  > *"Xin chào anh/chị, em là [Tên], phụ trách điều phối vận hành và bảo trì hệ thống [Tên dự án] kể từ [Ngày]. Với kinh nghiệm chuyên sâu về đảm bảo chất lượng phần mềm trước đây, ưu tiên số một của em là sự ổn định trên Production và tính minh bạch trong từng bản phát hành. Hôm nay em muốn cùng anh/chị rà lại: (1) Những điểm anh/chị hài lòng và chưa hài lòng trong 3 tháng qua; (2) Kênh liên lạc khẩn cấp và quy trình duyệt thay đổi để đảm bảo mọi yêu cầu của bên mình được phản hồi đúng cam kết SLA."*

---

## 5. Ngân Hàng Câu Hỏi Tư Duy Phản Biện (Critical Thinking Questions — Starbursting & Unknown-Known)

Sử dụng kỹ thuật **Critical Thinking** (PMBOK Sec 5, p. 161 & p. 177), **Starbursting** (hỏi Who/What/Where/When/Why/How) và khám phá **Unknown-Known** (Fig 2-46) để đặt những câu hỏi khiến các anh chị liên quan phải thốt lên: *"Câu hỏi này trúng tim đen!"*

### A. Câu hỏi dành cho Sponsor / Delivery Director / PMO (Tư duy Chiến lược & Tài chính)
1. *"Nếu ngày mai cả Dự án A (doanh thu cao, SLA chặt) và Dự án B (khách hàng chiến lược đang chuẩn bị tái ký hợp đồng) cùng nổ sự cố P1 và chỉ có 1 Tech Lead xử lý được lõi hệ thống, đâu là dự án được ưu tiên số 1 theo khẩu vị rủi ro của công ty?"* → Ép làm rõ **Priority Ranking** ngay từ đầu, tránh tự gánh trách nhiệm khi xung đột xảy ra.
2. *"Hiện tại tỷ lệ giờ công đang dùng để sửa lỗi (Failure Cost) so với giờ công phát triển CR mới là bao nhiêu? Anh/chị kỳ vọng trong 90 ngày tới, mục tiêu của em là giữ nguyên ngân sách để giảm bug hay dùng ngân sách đó để tối ưu hóa tự động hóa nhằm tăng biên lợi nhuận (margin)?"* → Cho thấy bạn hiểu **CapEx/OpEx, Margin & Cost of Quality**.
3. *"Trong hợp đồng của 3–6 dự án này, ranh giới giữa 'Bảo hành/Fix bug miễn phí' và 'Change Request tính phí' đang có vùng xám nào không? Đã từng có tiền lệ ngoại lệ nào ảnh hưởng đến doanh thu chưa?"* → Khóa lỗ hổng **Scope Creep & Commercial Risk**.
4. *"Với các dự án đang có dấu hiệu công nghệ lỗi thời (giai đoạn Maturity tiến tới Retirement — Fig 2-5), chiến lược của công ty là 'duy trì chi phí tối thiểu' hay 'tư vấn khách hàng nâng cấp/modernize'?"* → Tư duy **Product Life Cycle**.

### B. Câu hỏi dành cho Tech Lead / DevOps Lead / Ops (Tư duy Kỹ thuật, DevOps & Resilience)
5. *"Nếu ngay bây giờ server Production chết hoặc bản deploy mới bị lỗi nghiêm trọng ở giờ cao điểm, thời gian khôi phục hoàn toàn (MTTR — Mean Time to Recover) thực tế là bao lâu, và lần gần nhất team diễn tập Restore Backup / Rollback là khi nào?"* → Kiểm tra **Business Continuity & Resilience** (thay vì tin vào lời nói "có backup rồi").
6. *"Đâu là 'vùng tối' trong code hoặc hạ tầng (nơi không có automated test, không có log/monitoring, hoặc cả team ngại chạm vào vì sợ sập dây chuyền) ở 6 dự án này?"* → Phát hiện **Technical Debt & Fragility** theo tư duy QC.
7. *"Khi một Dev mới vào hoặc một người nghỉ phép đột xuất, có công việc nào bị tắc hoàn toàn vì chỉ duy nhất 1 người biết deploy thủ công hoặc giữ tài khoản/mật khẩu không?"* → Lộ diện **Single Point of Failure & Bus Factor = 1**.
8. *"Trong pipeline CI/CD hiện tại, bước nào đang hoàn toàn làm thủ công và dễ xảy ra lỗi do con người nhất (human error) — ví dụ: chạy script DB tay, copy file config tay?"* → Tư duy **DevOps & Mistake-Proofing (Poka-Yoke)**.

### C. Câu hỏi dành cho PM Tiền Nhiệm / BA / QC Team (Tư duy Quy trình & Tri thức)
9. *"Có thỏa thuận ngầm hoặc kỳ vọng nào của khách hàng không hề được ghi trên Jira/hợp đồng nhưng lại là nguyên nhân khiến khách hàng phàn nàn nhiều nhất không?"* → Săn tìm **Unknown-Known**.
10. *"Lý do phổ biến nhất khiến một ticket bị 'Ping-Pong' (trả qua trả lại giữa BA - Dev - QC - Client) hoặc bị Reopen là gì: do thiếu thông tin đầu vào (Poor DoR), do lệch môi trường Staging vs. Prod, hay do thiếu kiểm tra tác động chéo (Regression)?"* → Tìm **Root Cause của Waste** trong Value Stream.
11. *"Nhìn lại 3 lần sự cố Production hoặc trễ SLA gần nhất, đâu là yếu tố hệ thống (quy trình/công cụ) gây ra lỗi thay vì đổ lỗi cho cá nhân?"* → Thể hiện **Blameless Culture & Systems Thinking**.

### D. Câu hỏi dành cho Khách hàng / PO (Tư duy Giá trị & Quản trị kỳ vọng)
12. *"Nếu chỉ được chọn 1 cải tiến duy nhất giúp công việc vận hành của anh/chị nhẹ nhàng hơn trong 30 ngày tới (ví dụ: tốc độ phản hồi ticket, độ ổn định sau release, hay sự rõ ràng của báo cáo hàng tuần), anh/chị sẽ chọn điều gì?"* → Tìm đúng **Value Driver** của khách hàng.
13. *"Khi đội ngũ bên anh/chị gửi yêu cầu gấp (Urgent), tiêu chí cụ thể nào giúp hai bên phân biệt giữa 'Sự cố dừng hệ thống cần Hotfix ngay' và 'Yêu cầu quan trọng nhưng có thể gom vào bản Release định kỳ' để không làm tăng rủi ro cho chính hệ thống Production của anh/chị?"* → Chuyển hóa sự "dí gấp" thành **hợp tác bảo vệ Production**.

---

## 6. Xử Lý Phản Đối & Thiên Kiến Nhận Thức (Objection & Bias Handling)

Khi bạn chuyển từ **QC sang PM**, bạn chắc chắn sẽ gặp 4 định kiến phổ biến. Dưới đây là cách phản hồi dựa trên **PMBOK Principles** và **Emotional Intelligence**:

| Định kiến / Phản đối ngầm | Bản chất vấn đề | Cách bạn chứng minh bằng hành động & đối thoại |
| :--- | :--- | :--- |
| **1. "Làm QC thì biết test thôi, liệu có điều hành được tiến độ Dev, tài chính và đàm phán khách hàng không?"** | Họ nhầm lẫn giữa *QC Technician* (thực thi kiểm thử) với *Quality Governance & Risk Mindset*. | • Không tranh cãi lý thuyết (*Debate*).<br>• Ngay tuần đầu, trình bày **Baseline Health Audit** có gắn chỉ số **Cost of Quality (tính ra tiền/giờ công)** và **SLA Risk Matrix**.<br>• Chứng minh: Người hiểu gốc rễ vì sao phần mềm hỏng là người dự báo chính xác nhất rủi ro trễ deadline và chi phí bảo trì. |
| **2. "Lại thêm ông PM từ QC lên, chắc sắp siết quy trình bắt viết cả đống checklist, chậm tiến độ mất!"** (Phản ứng từ Dev) | Dev sợ bộ máy quan liêu (*Bureaucracy*) làm giảm tốc độ giao hàng. | • Áp dụng nguyên tắc **Tailoring & Lean** (PMBOK Sec 3 & Sec 4.2): Mọi checklist/gate phải nhẹ, tự động hóa tối đa qua CI/CD (Linter, Unit Test, Auto Smoke Test) chứ không bắt Dev điền form giấy vô nghĩa.<br>• Đặt **WIP Limit** và **DoR** để chính Dev không bị khách hàng/BA ném requirement rác làm mất thời gian code lại. |
| **3. "Dự án maintenance ổn định rồi, cứ để chạy theo thói quen cũ đi, vẽ thêm Framework làm gì?"** (Phản ứng từ PM cũ / Stakeholder ngại đổi mới) | *Status Quo Bias* & *Sunk Cost Fallacy*. | • Tôn trọng những gì đang hiệu quả (*"Giữ nguyên 80% nhịp vận hành tốt"*).<br>• Chỉ tác động vào **20% điểm nghẽn đang gây rò rỉ tiền/SLA** bằng dữ liệu thực tế (vd: *"Tháng vừa rồi chúng ta mất 45 man-hours cho 3 lỗi rollback — đây là chỗ chúng ta tối ưu nhẹ nhàng nhất"*). |
| **4. "Quản lý 1 dự án còn chưa quen, ôm 3–6 dự án làm sao xuể?"** | Lo ngại bạn bị quá tải và rơi vào bẫy *Micro-management*. | • Trình bày ngay mô hình **Management by Exception (Quản trị theo ngoại lệ)** thông qua **Portfolio RAG Dashboard**: Dự án Xanh chạy tự động theo nhịp chuẩn; bạn dồn 80% sự tập trung vào dự án Vàng/Đỏ và các điểm nghẽn tài nguyên dùng chung (*TOC*). |

---

## 7. Checklist Chuẩn Bị Trước – Trong – Sau Tuần Onboarding Đầu Tiên

### Trước buổi Onboarding (Ngày -2 đến Ngày 0 — Chuẩn bị thầm lặng)
- [ ] Thu thập quyền truy cập đọc (*Read-only*) toàn bộ Jira/Azure DevOps, Git/CI-CD logs, Confluence/Docs, Monitoring/Alerting, Hợp đồng/SOW tóm tắt của 3–6 dự án.
- [ ] Trích xuất nhanh 3 chỉ số thô trong 90 ngày qua cho mỗi dự án: *(1) Số lượng ticket mở/đóng & tồn đọng, (2) Số sự cố Production / Hotfix, (3) Tỷ lệ đạt SLA hoặc Reopen Rate*.
- [ ] Điền bản nháp **Project Canvas** cho cả 3–6 dự án và đánh dấu những ô còn trống (`[Cần xác nhận khi Onboarding]`) — ô trống có chủ đích chính là danh sách câu hỏi sắc bén của bạn!
- [ ] Vẽ sơ đồ **Shared Resources** xem nhân sự nào đang ngồi từ 2 dự án trở lên.

### Trong chuỗi buổi Onboarding (Ngày 1 đến Ngày 5)
- [ ] Chạy đủ 4 vòng họp (Bàn giao → Sponsor/PMO → Team kỹ thuật → Khách hàng).
- [ ] Ghi nhận mọi *Unknown-Known* và *Verbal Commitments* vào **Assumption Log** và **Issue/Risk Register**.
- [ ] Chốt rõ **RACI quyết định khẩn cấp** và **Thứ tự ưu tiên (Tier 1/2/3)** giữa 3–6 dự án với Sponsor.
- [ ] Thiết lập **Team Charter** ngắn gọn (thỏa thuận giờ sync, DoR tối thiểu, SLA nội bộ, quy tắc giao tiếp).

### Sau buổi Onboarding (Ngày 6 đến Ngày 14 — Khóa cam kết & Tạo niềm tin sớm)
- [ ] Gửi email tổng hợp **Onboarding Summary & 30–60–90 Day Action Plan** (<= 1 trang, gắn link tới Dashboard và Project Canvas) cho Sponsor và các anh chị liên quan để xác nhận thống nhất (*Shared Understanding*).
- [ ] Thực hiện **1–2 Quick Wins** thấy được ngay trong 2 tuần đầu (ví dụ: dọn dẹp 1 backlog tồn đọng lâu ngày, tự động hóa 1 bước notify cảnh báo CI/CD fail hoặc SSL sắp hết hạn, chuẩn hóa 1 form báo lỗi giúp QC/Dev giảm 50% thời gian hỏi lại).
- [ ] Khởi động nhịp báo cáo **Weekly Portfolio RAG Report** đầu tiên đúng giờ, ngắn gọn, có số liệu và hành động rõ ràng.

---

> **Bước tiếp theo:** Sau khi hoàn tất chuỗi Onboarding, hãy chuyển sang [03_Frameworks_Thuc_Chi_Hanh_Du_An_Maintenance.md](file:///d:/OneDrive/Desktop/PM/03_Frameworks_Thuc_Chi_Hanh_Du_An_Maintenance.md) để áp dụng 6 bộ khung thực thi chuyên sâu (Multi-Project Flow, Critical Thinking, DevOps/CI-CD, Strategic Communication, Scope/SLA Finance và AI Governance).
