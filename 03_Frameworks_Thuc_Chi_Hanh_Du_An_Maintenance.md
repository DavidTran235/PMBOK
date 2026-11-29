# 03. Bộ 6 Frameworks Thực Thi Chuyên Sâu Cho PM Vận Hành 3–6 Dự Án Maintenance

> **Bản chất tài liệu:** Nếu *PMBOK® 8th Edition* cung cấp hệ thống chuẩn mực (*What & Why*), thì tài liệu này là **cỗ máy thực thi (*How*)** giúp bạn chuyển hóa kiến thức chuẩn thành năng lực điều hành thực tế vượt trội trên 6 mặt trận: **Vận hành đa dự án (Hybrid Flow), Tư duy phản biện & Ra quyết định, DevOps & Chất lượng Shift-Left, Giao tiếp & Tạo ảnh hưởng, Kiểm soát Scope–SLA–Tài chính, và Quản trị AI & Tri thức.**

---

## Mục Lục

1. [Framework 1: Multi-Project Maintenance Operating Model (Hybrid Flow & Portfolio Triage)](#framework-1-multi-project-maintenance-operating-model-hybrid-flow--portfolio-triage)
2. [Framework 2: Critical Thinking, Root Cause & Anti-Bias Decision Framework](#framework-2-critical-thinking-root-cause--anti-bias-decision-framework)
3. [Framework 3: DevOps, CI/CD & Quality-as-a-Feature Framework (Vũ Khí Độc Quyền Từ QC)](#framework-3-devops-cicd--quality-as-a-feature-framework-vũ-khí-độc-quyền-từ-qc)
4. [Framework 4: Strategic Communication, Cross-Cultural & Matrix Influence Framework](#framework-4-strategic-communication-cross-cultural--matrix-influence-framework)
5. [Framework 5: Integrated Change, Scope & SLA Finance Control Framework](#framework-5-integrated-change-scope--sla-finance-control-framework)
6. [Framework 6: AI-Augmented PM & Knowledge Retention Framework (Appendix X3 & Governance)](#framework-6-ai-augmented-pm--knowledge-retention-framework-appendix-x3--governance)

---

## Framework 1: Multi-Project Maintenance Operating Model (Hybrid Flow & Portfolio Triage)

### 1.1. Cơ sở PMBOK® 8th Edition
* **Hybrid Development Approach** (*Standard Sec 4.2, Figs 4-8 to 4-11*) + **Delivery Cadences** (*Periodic & Continuous Delivery — Standard Sec 4.4*).
* **Flow-Based Scheduling, Kanban, WIP Limits & Theory of Constraints (TOC)** (*Standard Sec 4.2 p. 63, Guide Sec 5 Fig 5-25 p. 213*).
* **Critical Chain Project Management (CCPM) & Buffer Protection Index (BPI)** (*Guide Sec 5*).
* **Resource Leveling vs. Resource Smoothing** (*Guide Sec 5 Fig 5-18*).

### 1.2. Kiến trúc Dual-Track Hybrid cho mỗi dự án Maintenance
Một sai lầm kinh điển của PM mới là ép tất cả công việc maintenance vào cùng một Scrum Sprint (làm vỡ sprint mỗi khi có P1) hoặc thả nổi hoàn toàn theo kiểu ai kêu to làm trước (làm CR nâng cấp bị bỏ đói mãi mãi). Hãy tách thành **2 làn đường (Dual-Track) trên cùng 1 Kanban Board**:

| Làn vận hành | Loại công việc | Cách lập lịch & Cadence (PMBOK 4.2 & 4.4) | Quy tắc bảo vệ Flow |
| :--- | :--- | :--- | :--- |
| **Track A: Reactive / Operations Flow** | Sự cố Production (P1/P2), Bug SLA, Security Patch khẩn cấp, Support Request | **Flow-based (Kanban + Continuous/On-demand Delivery)** | Luôn giữ sẵn **Capacity Buffer 20–30%** (tùy lịch sử sự cố). Hàng P1 được phép cắt ngang (*Expedite Lane*), nhưng phải giới hạn `WIP = 1` ở làn Expedite. |
| **Track B: Proactive / Planned Value** | Change Request (CR), Nâng cấp thư viện/OS, Refactor Tech Debt, Automation Test | **Periodic Cadence (Timeboxed 2 tuần hoặc Monthly Release)** | Chỉ nạp vào làn *Ready* khi đạt **Full Kit / Definition of Ready (DoR)**. Không bao giờ nạp quá 70–80% capacity còn lại. |

### 1.3. Cơ chế Portfolio Triage (Phân tầng ưu tiên 3–6 dự án)
Khi quản lý 3–6 dự án cùng lúc với nguồn lực dùng chung (*Shared Pool*), bạn phải phân hạng dự án theo ma trận **Business Criticality × SLA Penalty**:
* **Tier 1 (Mission-Critical):** Downtime gây thiệt hại tài chính/pháp lý tức thì. Được quyền kéo tài nguyên khẩn cấp từ Tier 2/3 khi nổ P1.
* **Tier 2 (Core Operations):** Hệ thống vận hành nội bộ/khách hàng vừa, có SLA chuẩn giờ hành chính.
* **Tier 3 (Low-Touch / Stable):** Hệ thống ổn định, ít thay đổi, gom batch release hàng tháng.

### 1.4. Quy tắc Chống Cổ Chai Đa Dự Án (Theory of Constraints & WIP Limits)
Áp dụng **5 bước TOC** (*PMBOK Sec 5*) vào danh mục 3–6 dự án:
1. **Identify (Xác định cổ chai):** Thường là **1 Tech Lead** hoặc **1 QC** hoặc **Môi trường Staging** phải gánh 4–6 dự án.
2. **Exploit (Khai thác tối đa cổ chai):** Không để Tech Lead/QC làm việc vặt (như hỏi lại requirement thiếu thông tin, cài lại dữ liệu test tay). Mọi ticket đến tay cổ chai phải đủ **Full Kit**.
3. **Subordinate (Đồng bộ theo cổ chai):** Áp dụng **WIP Limit theo người** (`Max 2 active items/person` ở mỗi thời điểm, *Stop Starting, Start Finishing*) thay vì chỉ đặt WIP theo dự án.
4. **Elevate (Nâng cấp năng lực cổ chai):** Cross-train (đào tạo chéo theo mô hình T-shaped) + Tự động hóa kiểm thử hồi quy (Smoke/API Auto Test).
5. **Repeat:** Sau khi hết tắc ở QC, cổ chai có thể dịch chuyển sang khâu duyệt UAT của khách hàng → chuyển sang tối ưu khâu UAT.

### 1.5. Theo dõi sức khỏe tiến độ bằng Buffer Protection Index (BPI)
Thay vì chỉ hỏi *"Xong chưa?"*, hãy dùng nguyên lý **CCPM Buffer** cho các gói CR/Release:
* Đặt một *Project Buffer* (ví dụ 20% thời gian tổng) ở cuối gói release.
* $\text{BPI} = \frac{\%\text{ Công việc hoàn thành}}{\%\text{ Buffer đã bị tiêu thụ}}$ (hoặc theo dõi `% Buffer consumed vs. % Chain completed`):
  * **Xanh:** Tiêu thụ Buffer ít hơn tốc độ hoàn thành → Đang an toàn.
  * **Vàng:** Buffer hao hụt nhanh hơn tiến độ hoàn thành 10–20% → Kích hoạt kế hoạch hành động sớm (*Resource Smoothing* hoặc cắt giảm scope phụ).
  * **Đỏ:** Tiêu thụ >65% Buffer khi chưa xong 50% việc → Escalate ngay và áp dụng *Schedule Compression (Crashing / Fast Tracking — Fig 5-20)*.

---

## Framework 2: Critical Thinking, Root Cause & Anti-Bias Decision Framework

### 2.1. Cơ sở PMBOK® 8th Edition
* **Critical Thinking** (*Guide Sec 5, p. 161 & p. 177*), **Problem-Solving 6 Steps** (*Sec 5*), **Diverge & Converge Decision Making** (*Sec 5, p. 179*).
* **Measurement Pitfalls & Cognitive Biases** (*Sec 2.1.6.7.1, p. 30*; *Sec 2.3.1.4.1, p. 53*: Planning Fallacy, End-of-Story Illusion, Hofstadter's Law, Hawthorne Effect, Vanity Metrics, Confirmation Bias, Correlation vs. Causation).
* **MCDA & Decision Tree / EMV** (*Sec 5, Fig 5-5*).

### 2.2. Vòng Lặp Tư Duy Phản Biện 5 Bước Cho Mọi Vấn Đề Phức Tạp (S.O.L.V.E)
Khi đối mặt với 1 sự cố lặp lại, 1 yêu cầu mơ hồ từ khách hàng, hoặc 1 ước lượng thời gian đáng ngờ:

1. **S — Separate Fact from Interpretation (Tách Sự thật khỏi Suy đoán):**
   * *Câu hỏi phản biện:* *"Đây là dữ liệu đo lường trực tiếp (Logs, Metrics, Contract clause) hay là suy diễn cảm tính?"*
   * *Áp dụng:* Khi Dev nói *"Tại server khách hàng chậm"*, yêu cầu xem Latency Metric / APM trace trước khi gửi email kết luận ra ngoài.
2. **O — Open the Problem Space (Diverge — Mở rộng góc nhìn bằng Six Thinking Hats / 5 Whys / Fishbone):**
   * Dùng **Six Thinking Hats** trong các buổi Postmortem hoặc đánh giá kiến trúc để tách cảm xúc (Red Hat), rủi ro (Black Hat), dữ liệu (White Hat) và giải pháp sáng tạo (Green Hat) — tránh việc kỹ sư chỉ chăm chăm phản biện tiêu cực.
   * Dùng **5 Whys + Ishikawa (Cause-and-Effect Diagram)** đi qua 6 nhánh (*People, Process, Technology/Code, Environment/Infra, Data, 3rd-Party*) để tìm **Systemic Root Cause**, không dừng ở *"Do Dev quên"*.
3. **L — Look for Hidden Traps & Biases (Kiểm tra Bẫy nhận thức & Bẫy chỉ số — PMBOK 2.1.6.7.1 & 2.3.1.4.1):**
   * **Bẫy Planning Fallacy & Hofstadter's Law:** Mọi ước lượng *"Cái này dễ, làm 2 tiếng xong"* thường mất 1 ngày khi tính cả code review, deploy staging, test regression, fix feedback. → Bắt buộc dùng **3-Point / Multipoint Estimating (PERT)**: $E = \frac{O + 4M + P}{6}$.
   * **Bẫy Vanity Metrics:** Đừng khoe *"Tháng này team đóng 200 tickets"* nếu 40% trong đó là ticket tự tạo vặt hoặc ticket Reopen lặp đi lặp lại. Thay bằng **Actionable Metrics**: *First-Time-Right Rate, MTTR, Escaped Defects, Cycle Time*.
   * **Bẫy Hawthorne Effect:** Nếu bạn đánh giá Dev theo *số dòng code* hay *số bug bị QC log*, Dev sẽ chia nhỏ commit hoặc giấu bug qua chat riêng → Đo lường hiệu quả ở cấp **Outcome của Team/Hệ thống**, không biến metric thành công cụ trừng phạt cá nhân (*Demoralization*).
   * **Bẫy Correlation ≠ Causation:** *"Cứ deploy thứ Sáu là cuối tuần có bug"* — nguyên nhân thật có thể không phải ngày thứ Sáu, mà là thói quen dồn ép review sơ sài cuối tuần để kịp deadline.
4. **V — Value-Weighted Decision (Converge — Chốt phương án bằng MCDA hoặc EMV):**
   * Khi đứng giữa các phương án kỹ thuật (vd: *Vá nóng bằng workaround trong 4 giờ* vs. *Refactor triệt để mất 3 ngày*), hãy dùng **MCDA (Multi-Criteria Decision Analysis)** chấm điểm theo trọng số: *Rủi ro Production (35%) + Tác động SLA/Khách hàng (30%) + Chi phí Effort (20%) + Nợ kỹ thuật dài hạn (15%)*.
   * Khi đánh giá rủi ro tài chính/kỹ thuật, dùng **EMV (Expected Monetary Value)**: $\text{EMV} = \text{Probability} \times \text{Impact}$ để chứng minh với Sponsor vì sao đầu tư 20 giờ refactor hôm nay giúp tiết kiệm 100 giờ chữa cháy tương lai.
5. **E — Execute & Feedback Loop (Thực thi & Kiểm chứng giả thuyết):**
   * Mọi quyết định lớn đều gắn **Leading Indicator** để kiểm tra sau 1–2 tuần xem giả thuyết ban đầu có đúng không.

---

## Framework 3: DevOps, CI/CD & Quality-as-a-Feature Framework (Vũ Khí Độc Quyền Từ QC)

### 3.1. Cơ sở PMBOK® 8th Edition
* **Principle 3.5: Embed Quality Into Processes and Deliverables** (*Standard p. 45–46*: Shift-Left testing, Prevention over Inspection, 9 Quality Dimensions).
* **Cost of Quality (CoQ)** (*Guide Sec 5, Fig 5-3, p. 159*): Prevention + Appraisal vs. Internal Failure + External Failure.
* **Manage Quality Assurance vs. Quality Control** (*Sec 2.1.6.4, p. 23*).
* **Configuration Management & Version Control OPAs** (*Standard 2.2*) & **Checklists / Full Kit (DoR)** (*Sec 5, p. 151*).

### 3.2. Mô hình Shift-Left Quality Gates xuyên suốt Delivery Pipeline
Từ kinh nghiệm QC, bạn biết **chặn 1 lỗi ở khâu Requirement/PR rẻ hơn gấp 10–50 lần so với sửa trên Production** (*Cost of Quality*). Bạn không cần tự tay viết hết code CI/CD, nhưng với vai trò PM, bạn **thiết kế và thực thi các Quality Gates** ở từng chặng:

| Chặng (Stage) | Cổng kiểm soát (Quality Gate) | Công cụ / Tự động hóa DevOps | Trách nhiệm | Mục tiêu Cost of Quality |
| :--- | :--- | :--- | :--- | :--- |
| **Gate 1: Intake & Backlog** | **Definition of Ready (Full Kit):** Đủ Acceptance Criteria, luồng dữ liệu, môi trường tái hiện, phân loại Bug/CR. | Jira Issue Templates + Required Fields Automation | BA / PM / Client | **Prevention:** Chặn rác đầu vào, tránh Dev code sai hiểu nhầm. |
| **Gate 2: Code & PR** | **Automated Static Checks:** Lint, SAST (bảo mật), Unit Test pass >= ngưỡng, Peer Code Review >= 1 approval. | GitHub Actions / GitLab CI / SonarQube | Dev / Tech Lead | **Appraisal & Prevention:** Bắt lỗi logic & bảo mật trước khi merge. |
| **Gate 3: Integration / Staging** | **Staging Parity & Auto Smoke Test:** Deploy tự động lên Staging (cấu hình tương đồng Prod); chạy bộ Regression/API Smoke Test tự động + Kiểm tra hiệu năng cơ bản cho CR lớn. | Docker/K8s, Postman/Newman, Playwright/Cypress, CI Pipeline | DevOps / QC | **Internal Failure Control:** Giảm gánh nặng test tay lặp đi lặp lại trên 3–6 dự án. |
| **Gate 4: Pre-Release Readiness** | **Go / No-Go Checklist:** Đủ Release Notes, DB Migration script có kèm Rollback script, Backup snapshot trước deploy, xác nhận cửa sổ bảo trì. | Release Checklist + Feature Flags / Blue-Green / Canary | PM (A) + Tech Lead + DevOps | **Risk Mitigation:** Đảm bảo có "đường lùi" an toàn trong < 15 phút. |
| **Gate 5: Post-Deploy & Prod** | **Observability & Synthetic Check:** Healthcheck endpoints, Error-rate alerting (Sentry/Datadog/Grafana), Smoke test ngay trên Prod trong 15 phút đầu. | APM, Log Aggregation, Alert Webhook (Slack/Teams) | Ops / DevOps / QC | **External Failure Minimization:** Phát hiện trước khi khách hàng gọi điện báo lỗi. |

### 3.3. Bộ Chỉ Số Vận Hành Hiện Đại (DORA Metrics + QC Metrics → PMBOK Check Results)
Kết nối chỉ số kỹ thuật DevOps (DORA) với **Check Outcomes của PMBOK 8th Edition** (*Tables 2-5 to 2-11*) để báo cáo cho Sponsor nghe hiểu ngay giá trị kinh doanh:

1. **Deployment Frequency (Tần suất phát hành):** Cho thấy khả năng giao giá trị liên tục của *Track B (CR)* mà không sợ sập hệ thống.
2. **Lead Time for Changes (Từ lúc code xong/duyệt đến khi lên Prod):** Đo tốc độ phản hồi thị trường/khách hàng (*Schedule Efficiency*).
3. **Change Failure Rate — CFR (% lần deploy gây sự cố/rollback):** Thước đo trực tiếp cho *Principle 3.5 (Quality Embedded)* và *External Failure Cost*. Mục tiêu maintenance chuẩn: `< 5–10%`.
4. **Mean Time to Recovery — MTTR (Thời gian khôi phục khi Prod lỗi):** Thước đo cho *Resilience & Business Continuity* (*Sec 2.7 Risk*).
5. **Escaped Defect Rate & Reopen Rate (Tỷ lệ bug lọt Prod & Tỷ lệ trả lại):** Thước đo sức khỏe quy trình phối hợp Dev–QC.
6. **CoQ Ratio (% Effort cho Failure vs. Prevention/Value):** Vũ khí tài chính giúp bạn xin ngân sách từ Sponsor để làm Automation Test hoặc dọn Tech Debt (*"Chi 2 ngày viết Auto Smoke Test cho Module Thanh toán sẽ cắt giảm 4 ngày sửa regression mỗi tháng"*).

---

## Framework 4: Strategic Communication, Cross-Cultural & Matrix Influence Framework

### 4.1. Cơ sở PMBOK® 8th Edition
* **Communication Methods** (*Interactive, Push, Pull — Guide Sec 5, p. 153*) & **Cross-Cultural Communication Model** (*Fig 5-2, p. 154*: Encode → Transmit → Decode qua lăng kính văn hóa/chuyên môn).
* **Influencing without Direct Authority** (*Sec 5, p. 173*) & **Matrix Organization** (*Standard Table 2-1*: Weak/Balanced Matrix).
* **6 PM Behaviors & Dialogue vs. Debate** (*Sec 2.6.2.4.2, pp. 89–90*).
* **Conflict Management (5 Techniques)** (*Sec 5, p. 157 & p. 179*) & **Storytelling** (*Sec 5*).

### 4.2. Ma trận Kênh & Nhịp Giao Tiếp (Communication Matrix)
Tránh sai lầm "gửi email cho sự cố P1" hoặc "gọi điện réo Dev cho mọi thay đổi nhỏ":

| Phương thức (PMBOK p. 153) | Khi nào dùng? | Công cụ thực thi cho 3–6 dự án | Quy tắc kỷ luật |
| :--- | :--- | :--- | :--- |
| **Interactive (Hai chiều, tức thời)** | Sự cố P1/P2; Giải quyết xung đột; Chốt scope CR phức tạp; Hỏi *Unknown-Known*. | Họp nhanh 15–30p (Zoom/Meet/War Room), gọi điện trực tiếp. | Mọi cuộc gọi/họp chốt quyết định xong **bắt buộc ghi lại bằng văn bản (Written Recap)** trong vòng 2 giờ lên Jira/Email. |
| **Push (Đẩy một chiều có cấu trúc)** | Báo cáo trạng thái tuần (Weekly RAG), Release Notes, Cảnh báo rủi ro/Escalation, Biên bản họp. | Email định dạng chuẩn, Slack/Teams `#announcements` channel. | Áp dụng nguyên tắc **BLUF (Bottom Line Up Front)**: 3 dòng đầu tiên phải trả lời được *Status là gì? Có rủi ro gì? Cần sếp quyết gì?* |
| **Pull (Kéo tự phục vụ)** | Tra cứu tiến độ từng ticket, tài liệu kiến trúc, Runbook, lịch sử quyết định, SLA dashboard. | Jira/Azure DevOps Dashboard, Confluence/Notion (*Single Source of Truth*). | Cấm gửi file rời rạc qua chat cá nhân (*"Gửi lại cho anh file hôm trước"*). Mọi tài liệu sống trên 1 đường link duy nhất. |

### 4.3. Kỹ thuật Gây Ảnh Hưởng Trong Tổ Chức Ma Trận (Influencing Without Direct Authority)
Trong giai đoạn chuyển giao, bạn có thể chưa có quyền thưởng/phạt hành chính trực tiếp với Dev Senior hay Tech Lead (*Balanced Matrix*). Hãy dùng 4 đòn bẩy ảnh hưởng (*PMBOK p. 173*):
1. **Reciprocity (Trao giá trị trước):** Giúp team dọn sạch yêu cầu rác từ khách hàng, bảo vệ team khỏi họp vô bổ, lo sẵn môi trường test/tài khoản → Team sẽ tự động ủng hộ kế hoạch của bạn.
2. **Data-Backed Persuasion (Thuyết phục bằng dữ liệu, không dùng uy quyền):** Thay vì *"Anh phải làm xong trước thứ 5"*, hãy nói *"Nếu thứ 5 chưa lên Staging, QC chỉ còn 4 tiếng test regression trước cửa sổ release thứ 6, làm rủi ro lỗi Prod tăng gấp đôi — phương án nào anh thấy khả thi hơn: cắt bớt scope phụ hay dời lịch release sang thứ 3?"* (Đưa đối phương vào thế đồng giải quyết vấn đề — **Dialogue**, không **Debate**).
3. **Executive Alignment (Mượn lực Sponsor khi cần):** Khi 2 bộ phận giằng co mãi về tài nguyên, không tranh cãi cá nhân; hãy mang 2 phương án kèm đánh đổi chi phí/rủi ro (*Trade-off Options*) lên Sponsor chốt.
4. **Active Listening & Empathy:** Lắng nghe sự bức xúc của Dev/Ops trước khi đưa giải pháp.

### 4.4. Chiến lược Xử lý Xung đột theo 5 Kỹ thuật PMBOK (Sec 5, p. 157)
* **Collaborate / Problem Solve (Hợp tác — Win-Win):** Ưu tiên số 1 cho mâu thuẫn kỹ thuật hoặc bất đồng Bug vs. CR có vùng xám lâu dài (*dùng dữ liệu hợp đồng + mục tiêu chung là hệ thống ổn định*).
* **Compromise / Reconcile (Thỏa hiệp — Give-and-take):** Dùng khi 2 bên ngang sức và cần chốt nhanh để kịp lịch release (vd: *Fix tạm workaround miễn phí trong gói SLA để khách hàng chạy được, đồng thời lập CR tối ưu kiến trúc cho tháng sau*).
* **Smooth / Accommodate (Nhượng bộ có chiến lược):** Nhượng bộ các tiểu tiết ít rủi ro với khách hàng để tích lũy *Social Capital* cho những lần đàm phán lớn hơn.
* **Force / Direct (Áp đặt — Win-Lose):** **CHỈ DÙNG** trong tình huống khẩn cấp *Sự cố P1 đe dọa Production, vi phạm bảo mật/tuân thủ* — khi đó PM ra quyết định dứt khoát (ví dụ: *lệnh Rollback ngay lập tức*).
* **Withdraw / Avoid (Né tránh tạm thời):** Dùng khi cảm xúc hai bên đang quá nóng (chờ hạ nhiệt 2 giờ rồi họp lại bằng dữ liệu) hoặc vấn đề quá nhỏ không đáng tốn năng lượng.

---

## Framework 5: Integrated Change, Scope & SLA Finance Control Framework

### 5.1. Cơ sở PMBOK® 8th Edition
* **Assess and Implement Changes** (*Guide Sec 2.1.6.9, Fig 2-11*): Integrated Change Control & Backlog Management.
* **Scope Definition, Gold Plating & Scope Creep Prevention** (*Standard Sec 1.2 & Guide Sec 2.2*).
* **Finance Performance Domain** (*Sec 2.4*: OpEx vs. CapEx, Fixed-Price / T&M / Retainer, Cost Baseline, Reserves — Fig 2-25, EVM — Table 5-1).
* **Procurement / Contracting Context** (*Appendix X4*).

### 5.2. Cổng Phân Loại Đầu Vào 3 Ngả (Bug vs. Enhancement/CR vs. Out-of-Scope Support)
Nỗi đau tài chính lớn nhất của dự án maintenance là **làm miễn phí các tính năng mới dưới vỏ bọc "Fix Bug"** (*Unfunded Scope Creep*). Bạn phải thiết lập quy tắc phân loại chuẩn ngay khi ticket vừa vào (*Triage*):

| Tiêu chí đối chiếu | Defect / Bug (Thuộc SLA/Bảo hành) | Configuration / Operational Support | Change Request (CR — Tính phí / Trừ Retainer) |
| :--- | :--- | :--- | :--- |
| **Chuẩn đối chiếu (Baseline)** | Sai khác so với **SRS / Acceptance Criteria / Design đã ký** hoặc hệ thống tự lỗi trên tính năng đang chạy bình thường. | Hướng dẫn sử dụng, reset quyền, kiểm tra dữ liệu do người dùng nhập sai, cấu hình lại tham số. | **Chưa từng có** trong tài liệu yêu cầu cũ, hoặc thay đổi luồng nghiệp vụ/giao diện/tích hợp mới theo nhu cầu mới của khách hàng. |
| **Cách xử lý PM** | Tiếp nhận vào Track A theo SLA cam kết. Phân tích Root Cause. | Trừ vào gói *Support Hours* hàng tháng (nếu có) hoặc hướng dẫn tự phục vụ (FAQ/Runbook). | Chuyển sang quy trình **6-Domain Impact Analysis** → Báo giá (Effort + Buffer + Risk) → Chờ duyệt thương mại trước khi code. |

> **Mẹo giao tiếp khi từ chối Scope Creep với khách hàng:** Không nói *"Cái này ngoài hợp đồng, bên em không làm miễn phí"*. Hãy nói: *"Về mặt kỹ thuật, tính năng X hiện đang chạy đúng thiết kế ban đầu đã nghiệm thu ở phiên bản [V1.0]. Yêu cầu mới này giúp cải thiện quy trình bên anh/chị rất tốt; em sẽ tách thành một CR riêng kèm phân tích tác động kỹ thuật và ước lượng effort tối ưu để anh/chị duyệt đưa vào đợt nâng cấp sắp tới mà không làm chậm các ticket SLA đang chạy."*

### 5.3. Phân tích Tác động 6 Miền trước khi duyệt Thay đổi (Impact Analysis Checklist)
Theo *PMBOK Sec 2.1.6.9*, không duyệt thay đổi chỉ vì *"Dev bảo sửa 1 dòng code"*. Mọi CR hoặc Hotfix lớn phải qua kiểm tra nhanh 6 câu hỏi:
1. **Scope:** Có làm thay đổi giao diện, API contract, hay báo cáo liên quan không?
2. **Quality & Regression:** Tính năng cũ nào có nguy cơ gãy theo? Tốn bao nhiêu giờ test hồi quy?
3. **Schedule & Shared Resources:** Có đẩy lùi lịch các CR khác hoặc đụng lịch release của dự án khác dùng chung Dev/QC không?
4. **Finance & Reserves:** Tác động đến giờ công (*OpEx/Budget*) hoặc biên lợi nhuận hợp đồng (*Fixed Price vs. T&M*) thế nào?
5. **Infra/DevOps & Security:** Có cần nâng cấp DB schema, mở firewall, tăng RAM/CPU, hay ảnh hưởng bảo mật/tuân thủ (*PII/GDPR*) không?
6. **Knowledge/Docs:** Cần cập nhật tài liệu vận hành hay hướng dẫn người dùng nào?

### 5.4. Kiểm soát Tài chính & Effort cho 3–6 Dự án Maintenance
* **Với Hợp đồng Fixed-Price Retainer (Trọn gói hàng tháng):** Kẻ thù số 1 là *Margin Erosion* (trượt biên lợi nhuận do bug lặp lại & scope creep). Theo dõi hàng tuần chỉ số **Actual Burn Hours vs. Planned Monthly Cap** và tỷ lệ **Failure Effort %**.
* **Với Hợp đồng T&M / Bucket of Hours (Tính theo giờ thực tế):** Kẻ thù số 1 là *Tranh chấp hóa đơn với khách hàng*. Bắt buộc Log work rõ ràng gắn với Ticket ID, phân biệt *Billable Hours* vs. *Non-billable Rework* (nếu lỗi do bên mình làm ẩu thì chủ động minh bạch không tính phí khách hàng — tạo uy tín cực lớn).
* **Áp dụng Earned Value (EVM) giản lược cho gói CR lớn (*Table 5-1*):**
  * Theo dõi **CPI** ($\frac{EV}{AC}$) và **SPI** ($\frac{EV}{PV}$) cho các gói CR >= 20 man-days. Nếu $\text{CPI} < 0.9$, kích hoạt rà soát ngay nguyên nhân: ước lượng sai, requirement thay đổi ngầm, hay dev yếu kỹ năng.

---

## Framework 6: AI-Augmented PM & Knowledge Retention Framework (Appendix X3 & Governance)

### 6.1. Cơ sở PMBOK® 8th Edition
* **Appendix X3: Artificial Intelligence in Project Management** (*pp. 237–244*): Mô hình **3 cấp độ (Automation – Assistance – Augmentation)** và **8 Rủi ro/Nguyên tắc Đạo đức AI** (*Bias, Privacy, Accountability, Reliability/Hallucinations, Safety, Transparency, Copyright, Sustainability*).
* **Manage Project Knowledge** (*Guide Sec 2.1.6.5, pp. 24–26*): Chuyển hóa *Tacit Knowledge* (kinh nghiệm trong đầu cá nhân) thành *Explicit Knowledge* (tài liệu/code/runbook dùng chung).
* **After-Action Reviews (AARs)** (*Sec 5, pp. 145–146*) & **In-Progress Postmortems** (*Sec 5, p. 174*).

### 6.2. Ma trận Ứng dụng AI an toàn cho PM vận hành 3–6 Dự án (Theo Appendix X3)
Quản lý 3–6 dự án khiến bạn rất dễ ngợp trong biển email, log lỗi và báo cáo. Sử dụng AI như một **Trợ lý chiến lược (Co-pilot)** nhưng giữ vững **Human-in-the-Loop Accountability**:

| Cấp độ AI (Table X3-1) | Ứng dụng thực tế cho PM Maintenance | Hàng rào bảo mật & Kiểm chứng (Guardrails — Sec X3.4) |
| :--- | :--- | :--- |
| **1. Automation (Tự động hóa tác vụ lặp)** | • Tự động tóm tắt Release Notes từ danh sách Jira tickets đã Done.<br>• Bot phân loại sơ bộ ticket đến & cảnh báo ticket sắp chạm ngưỡng SLA (80% SLA timer). | Kiểm tra lại độ chính xác của rule; không để bot tự động đóng ticket hoặc trả lời khách hàng khi chưa có người duyệt. |
| **2. Assistance (Hỗ trợ tổng hợp & giao tiếp)** | • Tóm tắt biên bản họp bàn giao / War room thành Action Items.<br>• Chuẩn hóa email thông báo sự cố (*Incident Comms*) với giọng văn điềm tĩnh, chuyên nghiệp theo đúng văn hóa khách hàng.<br>• Chuyển đổi log lỗi thô thành bản tóm tắt dễ hiểu cho Sponsor. | **Cấm tuyệt đối (Data Privacy & Security):** Không dán mã nguồn bí mật, dữ liệu cá nhân khách hàng (PII), API key, password, hay hợp đồng nhạy cảm lên các LLM công cộng chưa được công ty cấp phép Enterprise! Phải ẩn danh (*Masking/Redaction*) trước khi prompt. |
| **3. Augmentation (Tăng cường phân tích & phản biện)** | • Dùng AI đóng vai *"Người phản biện (Devil's Advocate)"* rà soát Risk Register hoặc Impact Analysis của CR xem có bỏ sót edge case nào không (phát huy tư duy QC).<br>• Phân tích xu hướng dữ liệu ticket 6 tháng để tìm cụm module hay phát sinh bug (*Defect Clustering*). | **Chống Hallucination & Bias:** PM chịu trách nhiệm 100% (*Accountability*) với mọi con số và kết luận đưa ra. Phải đối chiếu lại với dữ liệu gốc trên Jira/APM. |

### 6.3. Hệ thống Bảo tồn Tri thức & Không lặp lại sai lầm (Anti-Amnesia System)
Trong dự án maintenance, nhân sự thay đổi là chuyện bình thường. Để không phụ thuộc vào trí nhớ của bất kỳ ai (*Bus Factor > 1*):
1. **In-Progress Postmortem (Tổng kết ngay khi đang chạy):** Không đợi kết thúc năm hay đóng hợp đồng mới làm Lessons Learned. Cứ sau **mỗi sự cố P1/P2 hoặc mỗi đợt Release lớn gặp trục trặc**, tổ chức họp **AAR 25 phút** trả lời đúng 4 câu hỏi chuẩn PMBOK (*Sec 5, p. 145*):
   * *Kế hoạch/Kỳ vọng ban đầu là gì?*
   * *Thực tế chuyện gì đã xảy ra?*
   * *Tại sao có sự khác biệt đó? (Tìm lỗi hệ thống, không đổ lỗi người — Blameless)*
   * *Hành động cụ thể nào (gắn người chịu trách nhiệm & deadline) để lần sau tốt hơn hoặc tự động hóa chặn lỗi đó?*
2. **Living Runbooks & Architecture Decision Records (ADR):** Mọi bước khắc phục sự cố P1 lần đầu phải được viết thành *Runbook* trong vòng 48 giờ để lần sau bất kỳ ai trong team (hoặc L1 Support) đều tự xử lý được.
3. **Cross-Shadowing (Job Shadowing — Sec 5):** Mỗi quý xoay vòng cho QC/Dev dự án A cặp đôi (*pair/shadow*) xử lý 1–2 ticket với người phụ trách chính của dự án B để xóa bỏ tình trạng độc quyền tri thức (*Knowledge Silos*).

---

> **Bước tiếp theo:** Mở ngay [04_Bo_Templates_Chuan_PM_Thuc_Chien.md](file:///d:/OneDrive/Desktop/PM/04_Bo_Templates_Chuan_PM_Thuc_Chien.md) để lấy **10 biểu mẫu chuẩn PMBOK® 8th Edition (sẵn sàng copy-paste vào Notion / Confluence / Jira / Excel)** áp dụng ngay cho buổi onboarding và vận hành hàng ngày!
