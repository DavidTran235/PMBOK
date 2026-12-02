# Hệ Thống Hóa Kiến Thức Chuẩn PMBOK® 8th Edition Cho PM Dự Án Maintenance

> **Nguồn chuẩn hóa duy nhất:** *The Standard for Project Management* & *A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition* (PMI, 2025; ANSI/PMI 99-001-2025).  
> Tài liệu này tổng hợp có hệ thống toàn bộ cấu trúc cốt lõi của PMBOK® 8th Edition và **diễn giải sâu sắc theo ngữ cảnh thực thi của một QC làm PM điều phối 3–6 dự án giai đoạn Maintenance**.

---

## Phần 1: Cấu Trúc Tổng Thể Của PMBOK® Guide — Eighth Edition (Những Thay Đổi Cốt Lõi)

Theo *Preface* (tr. vii–ix) và *Appendix X5* (tr. 255–259), PMBOK® 8th Edition là bản tái cấu trúc dựa trên bằng chứng (~48.000 điểm dữ liệu nghiên cứu, >12.000 góp ý cộng đồng), kết hợp **tư duy định hướng giá trị & nguyên lý** của 7th Edition với **tính thực hành quy trình (ITTOs)** của 6th Edition & *Process Groups: A Practice Guide*:

1. **Cập nhật khái niệm trọng tâm hướng Value:** Chuyển dịch từ "hoàn thành trong ràng buộc (scope, schedule, cost, quality)" sang **Value Proposition** và **Outcomes** (không chấp nhận *gold plating* hay *scope creep*, nhưng ra quyết định dựa trên giá trị).
2. **Tinh gọn từ 12 Principles → 6 Project Management Principles** mang tính hành động cao, gắn với **3 Mindset Dimensions** (*Proactive, Ownership, Value-Driven*).
3. **Tái định danh 5 Process Groups → 5 Project Management Focus Areas** (*Initiating, Planning, Executing, Monitoring and Controlling, Closing*) — độc lập với phương pháp tiếp cận (Predictive, Adaptive, Hybrid).
4. **Hợp nhất thành 7 Project Management Performance Domains** tích hợp **40 quy trình không mang tính áp đặt cứng nhắc (40 nonprescriptive processes)** kèm **ITTOs**, **Tailoring Considerations**, **Interactions**, và **Check Results**.
5. **Bổ sung các Phụ lục hiện đại:** PMO lấy khách hàng làm trung tâm (*Appendix X2*), **Trí tuệ nhân tạo - AI** (*Appendix X3*), và **Procurement & Contract Management** (*Appendix X4*).

---

## Phần 2: Hệ Thống Tạo Giá Trị (*A System for Value Delivery*) & Bối Cảnh Maintenance

### 2.1 Khái niệm cốt lõi (Standard, Mục 1.2 & 2.1)
- **Output vs. Outcome vs. Benefit vs. Value:**
  - *Output:* Sản phẩm/dịch vụ do quy trình tạo ra (VD: Bản vá lỗi v2.4, script migration, tài liệu release).
  - *Outcome:* Hệ quả/tác động dài hạn từ Output (VD: Thời gian xử lý giao dịch giảm 40%, không còn downtime giờ cao điểm). Có thể là *Benefits* (tác động tích cực) hoặc *Disbenefits* (tác động tiêu cực ngoài ý muốn — VD: bản vá sửa lỗi A nhưng làm chậm chức năng B).
  - *Value:* Phần lợi ích tài chính và phi tài chính vượt trên chi phí đầu tư (*excess of benefits over investment*). Trong Maintenance, Value biểu hiện ở **Business Continuity, SLA Compliance, Customer Retention, Reduced OpEx, Brand Reputation**.
- **Đánh giá thành công dự án theo 2 chiều (Standard, Mục 2.1.2):**
  1. *Success of Project Outcomes (Effectiveness):* Dự án có tạo ra giá trị chiến lược/vận hành mong muốn không?
  2. *Success of PM Processes (Efficiency):* Dự án có bám sát Scope, Cost, Time, Quality không?
  > *Bài học Sydney Opera House vs. Highway 15 Montreal (Standard, tr. 17):* Làm đúng quy trình nhưng sai mục tiêu/không khớp hệ sinh thái (như cầu vượt Montreal xây đúng tiến độ/ngân sách nhưng phải đập bỏ vì lệch quy hoạch) vẫn là thất bại. Với PM Maintenance: sửa 100 ticket đúng hạn nhưng không giải quyết nguyên nhân gốc khiến khách hàng bỏ đi = thất bại về Outcome.

### 2.2 Ranh giới Operations vs. Projects & Product Life Cycle (Standard, Mục 1.3.3, 1.3.4, 2.3)
- **System for Value Delivery** (Hình 1-2, 2-2) kết nối: *Organizational Strategy → Portfolios → Programs → Projects / Products → Operations*, với dòng thông tin phản hồi 2 chiều (*Information Flow*, Hình 2-3): từ Operations gửi *"Information for updates, fixes, and adjustments"* ngược lại cho Programs/Projects.
- **Vị trí dự án Maintenance:**
  - Trên đường cong **Product Life Cycle** (Hình 2-5: *Introduction → Growth → Maturity → Decline/Retirement*), dự án Maintenance nằm ở giai đoạn **Maturity** (dưới dạng các *Revisions Projects*) hoặc chuẩn bị chuyển sang **Retirement**.
  - **Ranh giới tách bạch khi quản lý 3–6 dự án:**
    - *Operations (BAU):* Trực vận hành, theo dõi log/alert, hỗ trợ user L1/L2 theo SLA cố định.
    - *Project Work:* Các gói nâng cấp, vá lỗi kiến trúc phức tạp, tích hợp API mới, nâng cấp bảo mật/hạ tầng, hoặc *Change Request* có phạm vi và ngân sách riêng.
    - *Lợi ích cho PM:* Quản lý **3–6 dự án** như một **Mini-Portfolio/Program** (Bảng 1-1): tối ưu hóa phân bổ nhân sự dùng chung (*shared resources*), tránh xung đột ưu tiên và nhìn được tổng giá trị mang lại.

### 2.3 Project Environment: EEFs & OPAs (Standard, Mục 2.2)
- **Enterprise Environmental Factors (EEFs)** *(điều kiện nằm ngoài tầm kiểm soát trực tiếp của team)*:
  - *Nội bộ:* Văn hóa tổ chức, cấu trúc tổ chức (Bảng 2-1: Functional / Weak-Balanced-Strong Matrix / Project-oriented — trong môi trường Matrix quản lý nhiều dự án Maintenance, **quyền lực của PM thường từ thấp đến trung bình**, đòi hỏi kỹ năng *Influencing* cực cao), hạ tầng IT, công cụ (Jira, GitLab, CI/CD), năng lực & quỹ thời gian nhân sự.
  - *Bên ngoài:* Thị trường, quy định pháp lý/bảo mật (GDPR, ISO, PCI-DSS, quy định ngành), tiến bộ công nghệ (AI, cloud), điều kiện tài chính/tỷ giá.
- **Organizational Process Assets (OPAs)** *(tài sản quy trình nội bộ — team có thể sử dụng và cập nhật)*:
  - *Policies, Processes, Procedures:* Quy trình thay đổi (*Change Control*), quy trình xử lý lỗi & sự cố (*Issue and Defect Management*), *Verification & Validation*, **Service-Level Agreements (SLAs)**, biểu mẫu.
  - *Organizational Knowledge Repositories:* Kho quản lý cấu hình (*Configuration Management* — version code/infra/docs), kho dữ liệu lỗi/sự cố, kho số liệu tài chính/effort, kho *Lessons Learned*.

### 2.4 Vai trò & Năng lực của PM Team (Standard, Mục 2.4 & 2.5)
- **7 Chức năng gắn với dự án (Mục 2.4):** (1) Provide Oversight and Coordination, (2) Solicit and Manage Feedback, (3) Facilitate and Support, (4) Perform Work, (5) Apply Expertise, (6) Provide Organizational Direction and Insight, (7) Provide Resources.
- **5 Trụ cột năng lực của Project Management Team (Hình 2-7, tr. 30–31):**
  1. **Ways of Working:** Chọn & điều chỉnh Predictive/Adaptive/Hybrid, kỹ thuật quản lý thay đổi, brainstorming.
  2. **Power Skills:** *Critical thinking*, *Emotional Intelligence (EI)*, tạo động lực, đàm phán & giải quyết xung đột.
  3. **Business Acumen:** Tư duy chiến lược, tiêu chí chọn lọc dự án (chi phí, khả thi, tác động), phân tích tài chính/business case.
  4. **Results:** Giải quyết vấn đề (*Root Cause Analysis*), thực thi trong chính sách tổ chức, điều hướng *enterprise politics* (ảnh hưởng, đàm phán, tự chủ).
  5. **Social Responsibilities:** Đạo đức nghề nghiệp, tôn trọng chuẩn mực văn hóa-xã hội, phát triển bản thân & cải tiến liên tục.
- **Situational Leadership (Lãnh đạo tình huống):** Chuyển đổi linh hoạt giữa *Directive* (khi có sự cố Production P1/khủng hoảng) và *Supportive/Servant Leadership* (khi team senior tự chủ xử lý backlog).

---

## Phần 3: The Project Management Mindset & 6 Principles (Standard, Section 3)

PMBOK® 8th Edition cấu trúc tư duy PM thành **3 Chiều Tư Duy (Mindset Dimensions)** chi phối **6 Nguyên Lý (Principles)** (Hình 3-1, tr. 36):

### Chiều 1: **PROACTIVE (Chủ động)**
1. **Adopt a Holistic View** *(Nhìn nhận toàn diện — Tư duy hệ thống)*
   - Xem dự án là một hệ thống các thành phần phụ thuộc lẫn nhau. Không xử lý sự cố cục bộ mà nhìn tác động dây chuyền lên Scope, Schedule, Finance, Stakeholders, Resources, Risk.
   - *Áp dụng cho QC → PM:* Khi nhận yêu cầu hotfix ở Dự án A, PM nhìn ngay ảnh hưởng tới resource đang làm Release ở Dự án B, chi phí OpEx, và rủi ro regression trên các module dùng chung.
2. **Embed Quality Into Processes and Deliverables** *(Nhúng chất lượng vào quy trình và sản phẩm)*
   - Chất lượng trải trên 9 khía cạnh: *Performance, Conformity, Reliability, Resilience, Satisfaction, Uniformity, Efficiency, Sustainability, Compliance*.
   - Nhấn mạnh **Continuous Improvement**, **Waste Elimination**, **Acceptance Criteria / Definition of Done (DoD)**, và tư duy **Shift-Left** (kiểm thử/review sớm nhất có thể — Standard tr. 46).
   - *Áp dụng cho QC → PM:* Chuyển từ "test để bắt lỗi cuối quy trình" sang thiết kế quy trình CI/CD, code review, automated test và *Definition of Ready* để lỗi không phát sinh ngay từ đầu.

### Chiều 2: **OWNERSHIP (Làm chủ & Trách nhiệm)**
3. **Be an Accountable Leader** *(Lãnh đạo có trách nhiệm)*
   - Gồm 5 phẩm chất: *Integrity/Honesty/Fairness*, *Self-awareness*, *Respectfulness/Humility/Availability (Servant Leadership)*, *Flexibility/Adaptability*, và *Shared Leadership* (lãnh đạo không đồng nghĩa với chức danh/quyền lực áp đặt).
   - Tạo **Psychological Safety** (an toàn tâm lý) để Dev/QC dám báo xấu sớm (*bad news early*) và tranh luận giải pháp kỹ thuật minh bạch.
4. **Build an Empowered Culture** *(Xây dựng văn hóa trao quyền)*
   - Thiết lập **Team Agreements / Team Charter** rõ ràng ngay từ đầu. Khai thác sự đa dạng kỹ năng (*Diversity*), thay *Debate* (tranh cãi thắng–thua) bằng *Positive Discourse / Dialogue* (đối thoại tìm giải pháp chung).

### Chiều 3: **VALUE-DRIVEN (Định hướng giá trị)**
5. **Focus on Value** *(Tập trung vào giá trị)*
   - Giá trị trên mỗi đơn vị đầu tư là thước đo cao nhất. Liên tục đối chiếu backlog/yêu cầu với mục tiêu kinh doanh và SLA. Sẵn sàng đề xuất cắt bỏ tính năng/tùy biến thừa (*prevent gold plating*) hoặc dừng nỗ lực không sinh giá trị.
6. **Integrate Sustainability Within All Project Areas** *(Tích hợp tính bền vững)*
   - *Triple Bottom Line:* People – Profit – Planet. *Sustainability Pyramid* (Hình 3-7): Avoid → Minimize → Restore → Compensate.
   - *Áp dụng cho Maintenance Software:* Tránh kiệt sức nhân sự (*Burnout / Quiet Quitting* — Guide tr. 91), duy trì *Maintainability* của code/tài liệu (*Technical Sustainability*), và tối ưu tài nguyên cloud/hạ tầng (*Green IT / FinOps*).

---

## Phần 4: Vòng Đời Dự Án, Cách Tiếp Cận & 5 Focus Areas (Standard, Section 4)

### 4.1 Phase Gates & Delivery Cadence
- **Phase Gates / Stage Gates:** Cổng kiểm tra tiêu chí đầu vào (*Entry Criteria*) và đầu ra (*Exit Criteria*) để ra quyết định *Go / No-Go / Modify / Park*. Trong Maintenance, mỗi đợt Release hoặc Onboarding dự án mới đều cần Gate Review.
- **4 Nhịp độ bàn giao (*Delivery Cadence*, Mục 4.4):**
  - *Single delivery:* Bàn giao 1 lần cuối dự án (ít dùng trong maintenance, trừ dự án tái cấu trúc/migration lớn).
  - *Multiple deliveries:* Bàn giao theo nhiều đợt/module.
  - *Periodic deliveries:* Định kỳ cố định (VD: 2 tuần/lần hoặc hàng tháng — phổ biến cho Enhancement Releases).
  - *Continuous delivery:* Bàn giao liên tục ra production thông qua tự động hóa CI/CD, kiểm thử tự động và luồng backlog liên tục (lý tưởng cho Hotfix & Maintenance hiện đại).

### 4.2 Predictive, Adaptive, Hybrid & Flow-based Scheduling
- **Inverted Triangle Concept (Hình 4-3):**
  - *Predictive:* Scope cố định → Budget & Schedule điều chỉnh theo thay đổi (hoặc kiểm soát chặt qua CCB).
  - *Adaptive:* Budget & Schedule (Timebox/Team capacity) cố định → Scope (Backlog priority) biến thiên linh hoạt.
- **Flow-based Scheduling (Mục 4.2.2, tr. 63):** Sử dụng **Kanban** (giới hạn *Work In Process [WIP]*, tối ưu *Throughput*) và **Theory of Constraints (TOC)** (tìm và tháo gỡ điểm nghẽn lớn nhất trong hệ thống — VD: nút thắt ở khâu Review/Deploy/UAT).
- **Hybrid Patterns (Hình 4-8 đến 4-11):** Hầu hết dự án Maintenance thực tế vận hành theo **Hybrid**:
  - *Luồng vận hành/Hotfix/Minor Bugs:* **Adaptive / Kanban Flow** + Continuous Delivery.
  - *Luồng CR lớn / Nâng cấp hạ tầng / Cam kết hợp đồng cố định:* **Predictive hoặc Hybrid Level 1–3** (Milestone cố định ở trên, thực thi theo Sprint ở dưới).

### 4.3 Năm Focus Areas (*Project Management Focus Areas*, Mục 4.5)
Thay thế *Process Groups* cũ, hoạt động lặp lại và đan xen linh hoạt trong suốt vòng đời (Hình 4-13, 4-14):
1. **Initiating:** Ủy quyền khởi tạo dự án/giai đoạn (*Project Charter*), xác định ranh giới & stakeholders. *(Trong Maintenance: khi tiếp nhận bàn giao dự án hoặc mở hợp đồng/phase gia hạn mới).*
2. **Planning:** Thiết lập phạm vi, mục tiêu, kế hoạch hành động (*Progressive Elaboration* / *Rolling Wave Planning* / *Roadmapping*).
3. **Executing:** Điều phối nguồn lực, thực hiện công việc, quản lý chất lượng, tri thức và gắn kết stakeholders để tạo giá trị.
4. **Monitoring and Controlling:** Chạy **song song** với các Focus Areas khác; đo lường, phân tích sai lệch (*Variance Analysis*), dự báo và kiểm soát thay đổi.
5. **Closing:** Đóng dự án/giai đoạn/release/hợp đồng, bàn giao vận hành, giải phóng nguồn lực, lưu trữ *Lessons Learned* và xác nhận giá trị đạt được.

---

## Phần 5: 7 Project Management Performance Domains & 40 Quy Trình (Guide, Section 2)

Bảng ánh xạ 40 quy trình không mang tính áp đặt (*nonprescriptive*) theo **Table 2-1** (Guide, tr. 9):

| Performance Domain | Initiating | Planning | Executing | Monitoring & Controlling | Closing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Governance** *(10)* | • Initiate Project or Phase | • Integrate and Align Project Plans<br>• Plan Sourcing Strategy | • Manage Project Execution<br>• Manage Quality Assurance<br>• Manage Project Knowledge | • Monitor and Control Project Performance<br>• Assess and Implement Changes | • Close Project or Phase |
| **2. Scope** *(6)* | — | • Plan Scope Management<br>• Elicit and Analyze Requirements<br>• Define Scope<br>• Develop Scope Structure | — | • Monitor and Control Scope<br>• Validate Scope | — |
| **3. Schedule** *(3)* | — | • Plan Schedule Management<br>• Develop Schedule | — | • Monitor and Control Schedule | — |
| **4. Finance** *(4)* | — | • Plan Financial Management<br>• Estimate Costs<br>• Develop Budget | — | • Monitor and Control Finances | — |
| **5. Stakeholders** *(7)* | • Identify Stakeholders | • Plan Stakeholder Engagement<br>• Plan Communications Management | • Manage Stakeholder Engagement<br>• Manage Communications | • Monitor Stakeholder Engagement<br>• Monitor Communications | — |
| **6. Resources** *(5)* | — | • Plan Resource Management<br>• Estimate Resources | • Acquire Resources<br>• Lead the Team | • Monitor and Control Resourcing | — |
| **7. Risk** *(6)* | — | • Plan Risk Management<br>• Identify Risks<br>• Perform Risk Analysis<br>• Plan Risk Responses | • Implement Risk Responses | • Monitor Risks | — |

*(Lưu ý: Tổng số quy trình liệt kê trong Bảng 2-1 là 41 đầu mục nếu đếm rời từng ô, trong đó PMBOK 8th Edition giới thiệu tổng thể là 40 processes trong toàn Guide; bảng trên phản ánh chính xác 100% nội dung Table 2-1, tr. 9).*

---

### Phân Tích Chuyên Sâu Từng Domain Trong Bối Cảnh Maintenance (3–6 Dự Án)

#### 5.1 Governance Performance Domain (Guide, Mục 2.1)
- **Bản chất:** Hệ thống khung, vai trò và quy trình ra quyết định để bảo vệ & tối ưu giá trị dự án. Gồm **Structured Governance** (Sponsor, PMO, Steering Committee, PM — dùng cho dự án lớn/nhiều quy định) và **Self-Governance** (team tự chủ trong ranh giới *guardrails* rõ ràng — dùng cho team Agile/Maintenance nhỏ).
- **3 Thành phần cốt lõi của Governance hiệu quả (Mục 2.1.3):**
  1. *Target Metrics* gắn với mục tiêu chiến lược (ưu tiên Outcome metrics như ROI, Due Date Performance hơn Input metrics như % utilization).
  2. *Signaling Mechanisms / Alarm Systems* (sử dụng **Leading Indicators** để cảnh báo sớm trước khi vượt ngưỡng chịu đựng).
  3. *Feedback Mechanisms* giúp người ra quyết định học hỏi và cải tiến.
- **Leading vs. Lagging Indicators (Mục 2.1.5.1 – 2.1.5.2):**
  - *Leading:* Số ticket tồn đọng đang *In Progress* (WIP), thiếu quy trình quản lý rủi ro, stakeholder không tham gia review, tỉ lệ code không có unit test → Giúp **phòng ngừa rework**.
  - *Lagging:* Số deliverables hoàn thành, Schedule/Cost Variance, số lỗi Production sau release → Phản ánh quá khứ, dùng để tìm tương quan nhân quả (*correlation*).
- **Quality Assurance vs. Quality Control (Mục 2.1.6.5, tr. 23):**
  - *QA:* Làm đúng quy trình (*Process effectiveness*, Audits, Checklists, RCA, Process Improvement) để tạo niềm tin.
  - *QC:* Kiểm tra sản phẩm đạt thông số/ngưỡng (*Deliverable conformance*, Testing, Defects).
- **Manage Project Knowledge (Mục 2.1.6.6):** Quản trị cả **Explicit Knowledge** (tài liệu, wiki, runbook — dễ lưu nhưng thiếu ngữ cảnh) và **Tacit Knowledge** (kinh nghiệm ngầm trong đầu Dev/Ops kỳ cựu — dễ mất khi nghỉ việc!). Công cụ chuyển hóa: *Work Shadowing, After-Action Reviews (AARs), In-progress Postmortems, Storytelling*.
- **6 Cạm Bẫy Đo Lường (*Measurement Pitfalls*, Mục 2.1.6.7.1, tr. 28) — Critical Thinking bắt buộc:**
  1. *Hawthorne Effect:* Đo cái gì, team sẽ tối ưu cái đó bất chấp hệ quả (đo số ticket đóng → team chia nhỏ ticket giả tạo hoặc làm ẩu).
  2. *Vanity Metric:* Số liệu đẹp nhưng vô ích cho quyết định (tổng số commit, tổng số test case chạy).
  3. *Demoralization:* Đặt KPI bất khả thi khiến team mất động lực.
  4. *Misusing Metrics:* Tối ưu ngắn hạn hy sinh dài hạn (bỏ qua refactor để kịp deadline → nợ kỹ thuật nổ tung).
  5. *Confirmation Bias:* Chỉ tìm dữ liệu chứng minh định kiến có sẵn.
  6. *Correlation vs. Causation:* Nhầm lẫn tương quan với nguyên nhân (thấy trễ tiến độ và vượt chi phí rồi kết luận trễ gây vượt chi phí, trong khi nguyên nhân gốc là năng lực ước lượng & kiểm soát CR yếu).
- **Assess and Implement Changes (Mục 2.1.6.8):**
  - *Predictive:* Change Request → Impact Analysis (trên 6 domains: Scope, Finance, Schedule, Resources, Stakeholders, Risk) → **CCB** duyệt/hoãn/từ chối → Cập nhật Change Log & Baselines (Hình 2-11).
  - *Adaptive:* Ghi nhận vào **Product Backlog** → Đánh giá tác động & xếp hạng ưu tiên theo giá trị.

#### 5.2 Scope Performance Domain (Guide, Mục 2.2)
- **Khái niệm đắt giá:**
  - **Quality as a Feature:** Chất lượng (hiệu năng, bảo mật, khả năng bảo trì, độ bền) là một phần không thể tách rời của Scope, không phải phần phụ thêm.
  - **Value Breakdown Structure (VBS):** WBS được gán giá trị đóng góp cho từng nhánh để biết phần nào *mandatory* (100% value), phần nào có thể cắt/hoãn khi tối ưu đường găng (*critical path drag cost*).
  - **Definition of Done (DoD)** & **Requirements Traceability Matrix (RTM)** (Hình 4-3): Liên kết từ Business Need → Requirement → Design → Code → Test Case.
- **Check Results (Bảng 2-6, tr. 46):**
  - *Scope Definition Accuracy (%)* = (Planned Scope Items Correctly Delivered / Total Planned Scope Items) × 100
  - *Scope Creep (%)* = tỷ lệ hạng mục phát sinh ngoài kế hoạch trên tổng hạng mục bàn giao.
  - *Requirements Stability (%)* = tỷ lệ yêu cầu không bị thay đổi trên tổng số yêu cầu.
  - *(Ghi chú: Bảng 2-6 trong sách có ghi công thức Scope Creep = Total/Unplanned và Stability = Total/Unchanged; trong thực tế tính % tỷ trọng, PM cần dùng công thức chuẩn hóa rõ ràng để tránh hiểu nhầm — xem chi tiết trong Framework 5).*

#### 5.3 Schedule Performance Domain (Guide, Mục 2.3)
- **Effort vs. Duration:** *Effort* = số giờ/ngày công lao động; *Duration* = số khoảng thời gian lịch để hoàn thành (tính đến lịch làm việc, năng lực và *Law of Diminishing Returns* — gấp đôi người không làm giảm một nửa thời gian vì tốn chi phí chuyển giao tri thức và điều phối, tr. 53).
- **Kỹ thuật lập & kiểm soát lịch trình:**
  - *Rolling Wave Planning:* Lập kế hoạch chi tiết cho giai đoạn gần (2–4 tuần tới), mức cao cho tương lai xa.
  - *Critical Path Method (CPM)* & *Critical Chain Project Management (CCPM)*: CCPM gom dự phòng (*buffer*) ở cấp nhiệm vụ về thành *Project Buffer* chung và theo dõi **Buffer Protection Index (BPI)** (% buffer còn lại so với % critical chain còn lại) để ưu tiên giải cứu dự án có nguy cơ trễ hạn cao nhất (cực kỳ hữu ích khi điều phối **3–6 dự án**).
  - *Lean Scheduling / Kanban / Pull-planning:* Kéo việc khi có capacity, giới hạn queue/WIP.
  - *Schedule Compression:* **Crashing** (thêm nguồn lực/OT → tăng chi phí) vs. **Fast Tracking** (làm song song các bước vốn nối tiếp → tăng rủi ro & rework).

#### 5.4 Finance Performance Domain (Guide, Mục 2.4)
- **CapEx vs. OpEx (Mục 2.4.1, tr. 59–60):** Dự án xây mới/nâng cấp tài sản lớn thường là *CapEx*; chi phí vận hành & bảo trì hàng ngày (*Maintenance*) thường nằm ở **OpEx** (ngân sách theo năm/quý, ít dư địa chuyển tiếp sang năm sau → cần theo dõi burn rate sát theo quý/tháng).
- **Contingency Reserve vs. Management Reserve (Hình 2-25, Hình 4-1):**
  - *Contingency Reserve:* Nằm trong Cost Baseline, dùng cho **Known-Unknowns** (rủi ro đã nhận diện — VD: quỹ giờ dự phòng cho lỗi phát sinh sau khi nâng cấp thư viện).
  - *Management Reserve:* Nằm ngoài Cost Baseline (thuộc Project Budget), dùng cho **Unknown-Unknowns** (rủi ro bất ngờ ngoài dự kiến — cần sự phê duyệt của Senior Management/Sponsor).
- **Life Cycle Cost & Cost of Quality (CoQ):** Cắt giảm khâu review thiết kế/test để giảm chi phí dự án trước mắt sẽ làm phình to **chi phí vận hành & bảo trì (External Failure Costs)** về sau (tr. 61 & Hình 5-3, tr. 159).
- **Earned Value Management (EVM) — Bảng 5-1 (tr. 207–210):**
  - $CV = EV - AC$, $SV = EV - PV$
  - $CPI = EV / AC$, $SPI = EV / PV$
  - Dự báo chi phí hoàn thành ($EAC$) theo 4 kịch bản & chỉ số hiệu suất cần đạt cho phần việc còn lại: $TCPI = (BAC - EV) / (BAC - AC)$ hoặc $(BAC - EV) / (EAC - AC)$.
  - *Trong Agile/Maintenance:* Quy đổi $PV, EV$ theo *Story Points* (hoặc *Weighted Tickets*) và $AC$ theo giờ công thực tế (tr. 169).

#### 5.5 Stakeholders Performance Domain (Guide, Mục 2.5)
- **4 Hướng ảnh hưởng (*Directions of Influence*, tr. 201):**
  - *Upward:* Sponsor, Senior Management, Steering Committee.
  - *Downward:* Project Team, chuyên gia kỹ thuật.
  - *Outward:* Khách hàng, End Users, Vendors/Suppliers, Cơ quan quản lý.
  - *Sideward:* Các PM khác, Resource/Functional Managers, Operations Leads (cạnh tranh hoặc chia sẻ nguồn lực).
- **Phân tích & Gắn kết:**
  - *Stakeholder Mapping:* Power/Interest Grid, Stakeholder Cube, **Salience Model** (*Power, Urgency, Legitimacy/Proximity*).
  - **Stakeholder Engagement Assessment Matrix (Hình 5-23, tr. 200):** Phân loại *Unaware → Resistant → Neutral → Supportive → Leading*, xác định trạng thái **Current (C)** vs. **Desired (D)** để thiết kế kế hoạch giao tiếp thu hẹp khoảng cách.
- **Data-Driven Decision-Making:** Kết hợp dữ liệu/AI (phân tích xu hướng, trực quan hóa) để giúp Sponsor/Khách hàng ra quyết định nhanh và tự tin (tr. 69).

#### 5.6 Resources Performance Domain (Guide, Mục 2.6)
- **Human & Physical/Virtual Resources:** Không chỉ là con người (Dev, QC, BA, Ops) mà còn là **môi trường test/staging, hạ tầng cloud, license phần mềm, pipeline CI/CD** (*Virtual Resource Assignments*, tr. 143). Thiếu môi trường test hoặc chậm cấp quyền truy cập là nguyên nhân trực tiếp gây chậm tiến độ và giảm chất lượng.
- **Phát triển đội ngũ & Văn hóa PM cần làm gương (Mục 2.6.3, tr. 89–91):**
  - *Transparency on Bias:* Minh bạch hóa định kiến cá nhân (VD: định kiến về công cụ hay cách lập kế hoạch).
  - *6 Hành vi chuẩn mực của PM:* **Transparency, Integrity** (báo tin xấu sớm, nêu rõ giả định), **Respect, Positive Discourse** (*Dialogue > Debate*), **Support, Courage, Celebrate Success**.
  - **Employee Well-being & Ngăn ngừa Quiet Quitting (tr. 91):** Trong giai đoạn Maintenance, team rất dễ kiệt sức (*burnout*) vì trực sự cố, việc lặp lại nhàm chán, hoặc bị xoay như chong chóng giữa 3–6 dự án → Dẫn đến *quiet quitting* (chỉ làm tối thiểu, ngại phát biểu, tăng tỷ lệ nghỉ việc). PM phải bảo vệ nhịp làm việc bền vững, tạo cơ hội học tập (*Mastery*) và công nhận kịp thời.
- **Resource Optimization (tr. 193–194):**
  - *Resource Leveling:* Điều chỉnh lịch trình khi nhân sự bị quá tải (có thể làm thay đổi Critical Path).
  - *Resource Smoothing:* Điều chỉnh trong phạm vi *Free/Total Float* để không làm trễ hạn cuối.

#### 5.7 Risk Performance Domain (Guide, Mục 2.7)
- **Phân loại nhận thức rủi ro (Hình 2-46, tr. 93):**
  1. *Known–Known:* Sự thật/yêu cầu đã biết → Quản lý trong Scope (không phải Risk).
  2. *Known–Unknown:* Rủi ro cổ điển → Có dữ liệu ước lượng Xác suất × Tác động, lập *Contingency Reserve*.
  3. *Unknown–Known (Hidden Fact):* Tri thức đã tồn tại ở người khác/cộng đồng nhưng team chưa biết → Giải quyết bằng Onboarding, phỏng vấn SME, học từ tiền nhiệm!
  4. *Unknown–Unknown (Emergent Risk / Black Swan):* Rủi ro mới phát sinh chưa từng biết → Đối phó bằng **Project Resilience** & *Management Reserve*.
- **Risk vs. Issue:** *Risk* là tương lai chưa xảy ra (cấu trúc: *Cause – Event – Consequence*); *Issue* là việc đã/đang xảy ra, cần xử lý ngay trong *Issue Log*.
- **Risk Appetite & Risk Threshold:** Khẩu vị rủi ro của tổ chức/khách hàng được lượng hóa thành ngưỡng dung sai (VD: chi phí ±5%, downtime tối đa 99.9%).
- **Chiến lược ứng phó (tr. 202–204):**
  - *Threats (Tiêu cực):* **Escalate, Avoid, Transfer, Mitigate, Accept** (Active/Passive).
  - *Opportunities (Tích cực):* **Escalate, Exploit, Share, Enhance, Accept**.
  - *Overall Project Risk:* Quản trị ở cấp toàn dự án; nếu vượt ngưỡng không thể cứu vãn → đề xuất dừng/hủy dự án.

---

## Phần 6: Tailoring — Nghệ Thuật "May Đo" Cho 3–6 Dự Án (Guide, Section 3)

*"Quá ít quy trình gây hỗn loạn; quá nhiều quy trình gây lãng phí và quan liêu."* (Mục 3.2, tr. 104).

### 6.1 Quy trình Tailoring 4 Bước (Hình 3-1 & 3-3)
1. **Select Initial Development Approach:** Dùng **Suitability Filter** đánh giá văn hóa, đội ngũ, mức độ ổn định yêu cầu để chọn Predictive / Adaptive / Hybrid.
2. **Tailor for the Organization:** Điều chỉnh theo chính sách PMO/tổ chức (VD: phân loại dự án nhỏ vs. dự án lớn/nhạy cảm bảo mật — Hình 3-2).
3. **Tailor for the Project:** Thêm (*Add*), Sửa (*Modify*), Bỏ (*Remove*), Pha trộn (*Blend*), Căn chỉnh (*Align*) dựa trên đặc thù sản phẩm, team và văn hóa từng dự án.
4. **Implement Ongoing Improvement:** Inspect & Adapt liên tục qua *Retrospectives* và *Phase Gates*.

### 6.2 Ma Trận Chẩn Đoán & Điều Chỉnh Nhanh (*Diagnostics*, Bảng 3-1, tr. 112)
- *Deliverables kém chất lượng:* Phân tích nguyên nhân gốc (*RCA*) và tăng cường *Quality Assurance / quy trình*, **không chỉ tăng thêm bước kiểm tra (QC)**.
- *Team không rõ cách làm:* Cung cấp hướng dẫn, *mentoring*, đào tạo và chia sẻ tri thức.
- *Team làm việc tách biệt (silos):* Tổ chức *team-building*, trao đổi 1-1 tìm nguyên nhân và tăng cường phối hợp.
- *Chờ phê duyệt quá lâu:* Phân quyền quyết định theo **ngưỡng giá trị (value thresholds)** (VD: CR < 8h hoặc bug P2 cho phép PM/Tech Lead tự duyệt).
- *Quá nhiều WIP và lãng phí:* Áp dụng *Value Stream Mapping* và *Kanban Board* giới hạn WIP.
- *Stakeholders không gắn kết hoặc phản hồi tiêu cực:* Tinh chỉnh phương thức & tần suất giao tiếp cân bằng giữa đơn giản và chiều sâu.
- *Thiếu minh bạch tiến độ:* Chuẩn hóa thu thập/phân tích dữ liệu và thống nhất bộ thước đo với team & stakeholders.
- *Sự cố/rủi ro bất ngờ liên tục nổ ra khiến team chỉ chạy theo chữa cháy:* Truy tìm lỗ hổng trong quy trình hiện tại (*RCA*).

---

## Phần 7: Procurement, Contracting & AI Governance (Appendices X3 & X4)

### 7.1 Procurement & Contract Types (Appendix X4)
PM nhìn hợp đồng từ **2 góc độ** (*Dual Perspective*): vừa là nhà thầu phục vụ khách hàng, vừa có thể thuê vendor/đối tác ngoài:
- **Các mô hình hợp đồng cơ bản (X4.8.1):**
  - *Fixed-Price:* Giá cố định cho phạm vi rõ ràng (rủi ro chi phí thuộc nhà thầu → PM Maintenance phải kiểm soát chặt *Scope Creep*!).
  - *Cost-Reimbursable:* Thanh toán chi phí thực + phí lợi nhuận (rủi ro chi phí thuộc khách hàng).
  - *Time & Materials (T&M):* Phổ biến nhất cho **Maintenance** khi phạm vi chưa rõ trước; cần theo dõi sát thời gian/nguồn lực và minh bạch báo cáo giờ công.
  - *Target-Cost:* Chia sẻ phần tiết kiệm hoặc vượt chi theo mục tiêu.
- **Xu hướng hiện đại (X4.8.2):** *Agile Contracting* (T&M theo từng iteration/deliverable), *Outcome-based Contracts* (trả theo kết quả SLA/KPI đạt được), *Collaborative Contracting* (VD: T&M có trần chi phí/cap hoặc thưởng hiệu suất).
- **Claims Administration & Đạo đức giao tiếp (X4.9):** Mọi email/văn bản giao tiếp với khách hàng/vendor đều có thể trở thành bằng chứng pháp lý (*Nuanced Communication*). Luôn giữ chứng từ đầy đủ, khách quan (*Impartiality*), tuân thủ quy trình leo thang (*Escalation Protocols*) trước khi tranh chấp.

### 7.2 Trí Tuệ Nhân Tạo Trong Quản Lý Dự Án (Appendix X3)
- **3 Chiến lược áp dụng AI theo mức độ phức tạp & giám sát con người (X3.1.1 & Hình X3-2):**
  1. **Automation** *(Ít phức tạp, ít can thiệp)*: Tự động tổng hợp báo cáo trạng thái, tóm tắt biên bản họp & action items, nhắc việc, quản lý ticket lặp lại.
  2. **Assistance** *(Trung bình, cần review)*: Hỗ trợ tạo bản nháp Risk Register, phân tích tác động lịch trình, dự báo tắc nghẽn (*Early Warning Signaling*), tối ưu điều phối lịch giữa nhiều dự án.
  3. **Augmentation** *(Phức tạp, đối tác tư duy)*: Phân tích đánh đổi *Baseline Optimization* (Scope–Schedule–Cost), phân tích cảm xúc stakeholders (*Sentiment Analysis* từ email/chat), mô phỏng kịch bản danh mục 3–6 dự án, tính *Risk-adjusted ROI*.
- **5 Nguyên tắc sử dụng AI có trách nhiệm (X3.3):** Kiểm soát **Bias**, bảo vệ **Privacy/IP** (không đưa dữ liệu nhạy cảm/source code mật của khách hàng lên công cụ AI công cộng miễn phí không có cam kết bảo mật), rõ ràng **Accountability** (con người chịu trách nhiệm cuối cùng), kiểm chứng **Reliability** (chống *AI Hallucinations*), và cân nhắc **Sustainability**.
