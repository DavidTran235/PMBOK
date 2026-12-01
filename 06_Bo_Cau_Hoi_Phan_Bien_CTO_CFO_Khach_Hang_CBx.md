# 06. Bộ Câu Hỏi Chất Vấn Từ CTO, CFO & Khách Hàng Dành Cho PM — Cụm Dự Án Chan Brothers Group (CBT & Hệ Sinh Thái IRIS)

> **Mục tiêu tài liệu:** Trang bị cho bạn (Project Manager) **bộ "Battle Card" câu hỏi thực chiến** mà **CTO**, **CFO** và **Khách hàng (Alvin — IT Director, Zul — Technical Advisor)** chắc chắn sẽ đặt ra để đánh giá mức độ thấu hiểu dự án của bạn — đi kèm **câu trả lời chuẩn PMBOK® 8th Edition**, **phương án xử lý Pain Point thực tế**, và **chiến lược chuyển hóa vận hành thành 4 cơ hội tăng trưởng**.
>
> **Cập nhật theo thông tin mới nhất:** Hiện trạng vận hành CBT (`66.67 MDs/năm`, `4–8 MDs/tháng`, thấp điểm `2–3 MDs`, tháng gần nhất `21 tickets`), cơ chế Weekly với **Zul – Dũ** (`CBT + 5 dự án vệ tinh`), định hướng **chuyển về IRIS** (phối hợp sắp xếp với Trúc & Account), và buổi họp sắp tới với **Alvin (IT Director)** về **Security/Data Protection & User Persona**.

---

## Mục Lục

1. [Bức Tranh Toàn Cảnh Dự Án Theo Thông Tin Mới Nhất (Cheat Sheet)](#1-bức-tranh-toàn-cảnh-dự-án-theo-thông-tin-mới-nhất-cheat-sheet)
2. [Nhóm 1: Câu Hỏi Từ CTO — Kiến Trúc, Bảo Mật (Middleware & KD), Chuyển Giao Về IRIS & Năng Lực Scale](#2-nhóm-1-câu-hỏi-từ-cto--kiến-trúc-bảo-mật-middleware--kd-chuyển-giao-về-iris--năng-lực-scale)
3. [Nhóm 2: Câu Hỏi Từ CFO — Ngân Sách 66.67 MDs, Scope 5 Dự Án Vệ Tinh, ROI & 4 Cơ Hội Pipeline](#3-nhóm-2-câu-hỏi-từ-cfo--ngân-sách-6667-mds-scope-5-dự-án-vệ-tinh-roi--4-cơ-hội-pipeline)
4. [Nhóm 3: Câu Hỏi Từ Khách Hàng (Alvin & Zul) — Security, User Persona, Technical Depth & Tính Liên Tục](#4-nhóm-3-câu-hỏi-từ-khách-hàng-alvin--zul--security-user-persona-technical-depth--tính-liên-tục)
5. [Ma Trận Chuyển Hóa Pain Point Thành Cơ Hội Kinh Doanh (PMBOK Value Delivery)](#5-ma-trận-chuyển-hóa-pain-point-thành-cơ-hội-kinh-doanh-pmbok-value-delivery)
6. [Checklist 5 Việc Phải Chốt Trước Khi Họp Với Trúc, Leadership & Khách Hàng](#6-checklist-5-việc-phải-chốt-trước-khi-họp-với-trúc-leadership--khách-hàng)

---

## 1. Bức Tranh Toàn Cảnh Dự Án Theo Thông Tin Mới Nhất (Cheat Sheet)

Để thể hiện bạn nắm chắc mạch máu dự án ngay khi tiếp quản và chuẩn bị chuyển về **IRIS**, hãy ghi nhớ 4 trục thông tin cốt lõi sau:

| Trục Quản Trị (PMBOK 8th) | Hiện trạng ĐÃ & ĐANG chạy | Pain Point / Rủi ro cốt lõi | Triển vọng & Cơ hội (Future) |
| :--- | :--- | :--- | :--- |
| **Maintenance Scope & Volume** | Bảo trì **Website/CMS, Travel Insurance, Middleware/API Integration, Security Patching**. Quỹ **66.67 MDs/năm**; trung bình **4–8 MDs/tháng** (tháng thấp điểm **2–3 MDs**); tháng gần nhất **21 tickets**. | Kênh tiếp nhận phân mảnh (**Email, WhatsApp, Weekly Meeting**) → dễ sót việc, khó kiểm soát SLA và thiếu bức tranh tổng thể effort thực tế. | Gom về 1 cổng quản trị thống nhất khi chuyển sang **IRIS**, chuẩn hóa phân loại Bug vs. Enhancement/CR. |
| **Weekly Governance & Ecosystem** | Sau phần cập nhật ticket, **Zul** hỏi sâu kỹ thuật (*Middleware, API, Drupal, Frontend, application logs, API responses*) trực tiếp với **Dũ** — đồng thời hỏi chéo **5 dự án khác**: `CWH, CBE, CWL, CBP, GoBeyond Journeys`. | **1) Phụ thuộc nặng vào cá nhân Dũ (SPOF)**.<br>**2) Rò rỉ phạm vi (Scope Creep):** Effort tư vấn cho 5 site vệ tinh trong weekly CBT chưa được tách bạch thương mại. | Thiết lập quy trình **Knowledge Transfer** giảm tải cho Dũ; tách log hỗ trợ 5 site vệ tinh làm cơ sở mở rộng gói dịch vụ (như **CBE Clinky Membership**). |
| **Transition to IRIS & Org Setup** | **Account** đề xuất bố trí **1 PM chuyên trách** follow up toàn bộ cụm dự án CBT để làm việc với khách và nắm bức tranh tổng thể; sắp họp với **Trúc** để sắp xếp cơ cấu phù hợp sau khi chuyển về **IRIS**. | Nếu chuyển về IRIS mà không có lộ trình chuyển giao tri thức kỹ thuật từ team đang làm (Dũ) sang team IRIS, chất lượng trả lời Zul sẽ bị đứt gãy. | PM đóng vai trò cầu nối trung tâm giữa **Account – Delivery/Dũ – Team IRIS – Khách hàng (Alvin, Zul)**. |
| **Growth Pipeline & Key Stakeholder** | Xuất hiện **4 cơ hội lớn**: *(1) CBT Split Server, (2) CBT Mobile App, (3) CBT Travel Insurance Enhancement, (4) CBE Clinky Membership Solution*. **Alvin (IT Director)** đã book meeting về **Security & Data Protection** (Middleware & KD) và rất quan tâm **User Persona (Mobile App)**. | Buổi họp Security với Alvin là **cửa ải quyết định niềm tin**. Nếu KD trả lời hời hợt về bảo mật dữ liệu giữa KD và Middleware, cả 4 cơ hội Pipeline có thể bị chậm hoặc mất. | Chuẩn bị bài bản tài liệu bảo mật 2 phía (**Middleware + KD**) và góc nhìn **User Persona** để ghi điểm tuyệt đối với Alvin. |

---

## 2. Nhóm 1: Câu Hỏi Từ CTO — Kiến Trúc, Bảo Mật (Middleware & KD), Chuyển Giao Về IRIS & Năng Lực Scale

> **Tâm thế của CTO:** CTO quan tâm nhất đến **độ sâu kỹ thuật khi gặp Alvin (Security & Data Protection)**, **rủi ro đứt gãy kỹ thuật vào tay Dũ khi chuyển về IRIS**, và **năng lực kiến trúc để nhận `Split Server` & `Mobile App`**.

### Q1.1. [Security & Data Protection — Ưu tiên số 1] *"Alvin (IT Director) đã book meeting để hỏi về cơ chế bảo mật và bảo vệ dữ liệu người dùng cho cả hai bên Middleware và KD. Em (PM) đã chuẩn bị những gì để team mình không bị động về mặt kỹ thuật?"*
* **PMBOK® 8th Reference:** *Risk Performance Domain (Sec 2.7)*, *Governance & Compliance (Sec 2.1)*, *Embed Quality Principle (Standard 3.5)*.
* **Pain Point giải quyết:** Khách hàng (Alvin) đang đánh giá năng lực an toàn thông tin của KD trước khi giao các dự án lớn hơn (`Mobile App`, `Split Server`).
* **Câu trả lời chuẩn PM:**
  * *"Em xác định đây là cuộc họp mang tính bản lề để xây dựng niềm tin với Alvin. Vì bản chất bảo trì hiện tại của CBT bao gồm cả **Middleware/API Integration** lẫn **Security Patching**, em không đi họp tay không mà đang điều phối chuẩn bị 3 lớp thông tin:"*
    1. **Kiến trúc luồng dữ liệu & ranh giới trách nhiệm (Data Flow & Shared Responsibility):** Vẽ rõ dữ liệu người dùng đi qua đâu giữa **Website/Drupal (KD)** ↔ **Middleware/API** ↔ **Travel Insurance / Các hệ thống đích**, chỉ rõ cơ chế mã hóa truyền tải (TLS), lưu trữ và kiểm soát log (*application logs / API responses* không lộ dữ liệu nhạy cảm PII).
    2. **Cơ chế bảo vệ & phân quyền phía KD (KD Governance):** Quy trình quản lý tài khoản truy cập môi trường Production/UAT, nguyên tắc *Least Privilege*, quản lý secrets/credentials, và lịch vá lỗi bảo mật (*Security Patching*) định kỳ.
    3. **Thành phần tham dự chuẩn:** Đề xuất CTO phân công **Tech Lead (Dũ)** cùng **Solution Architect / Security Specialist** tham gia cùng PM để trả lời sắc bén các câu hỏi chuyên sâu của Alvin.

### Q1.2. [SPOF & Knowledge Transfer sang IRIS] *"Hiện tại trong weekly meeting, Zul hỏi rất sâu về Middleware, API, Drupal, Frontend, logs và toàn bộ đều đẩy thẳng sang Dũ. Khi chuyển nhóm CBT về IRIS, làm sao tránh tình trạng team IRIS không trả lời được và mất điểm với Zul?"*
* **PMBOK® 8th Reference:** *Manage Project Knowledge — Tacit vs. Explicit (Sec 2.1.6.5)*, *Resources Performance Domain (Sec 2.6)*, *Closing / Transition (Sec 2.1.6.11)*.
* **Pain Point giải quyết:** *Single Point of Failure (SPOF)* vào Dũ và nguy cơ mất tri thức ngầm (*Tacit Knowledge*) khi chuyển sang IRIS.
* **Câu trả lời chuẩn PM:**
  * *"Đây chính là nội dung trọng tâm em sẽ thống nhất với **Trúc** trong buổi họp sắp xếp cơ cấu sắp tới. Em đề xuất **không cắt chuyển đột ngột** mà chạy chuyển giao theo 3 bước kiểm soát:"*
    1. **Shadowing có lộ trình:** Trong giai đoạn đầu chuyển về IRIS, Dũ vẫn giữ vai trò cố vấn kỹ thuật (*L3 / Technical Anchor*) trong các buổi weekly với Zul, còn team kỹ thuật IRIS và PM tham gia nghe và ghi nhận toàn bộ ngữ cảnh (*context*).
    2. **Chuyển hóa Tacit → Explicit Knowledge:** Tổng hợp lại lịch sử các câu hỏi quen thuộc của Zul (*application logs, API responses, luồng Middleware, Drupal*) thành **Runbook & Technical FAQ** dùng chung cho team IRIS.
    3. **Tách tầng xử lý:** Các ticket maintenance thông thường (21 tickets/tháng) do team IRIS xử lý độc lập; chỉ các ca kiến trúc phức tạp hoặc liên quan tới `Split Server` / `Mobile App` mới escalate lên Dũ hoặc Architect.

### Q1.3. [Ticket Intake & Engineering Flow] *"Yêu cầu hiện vào từ Email, WhatsApp và cả lúc họp Weekly. Làm sao team kỹ thuật không bị nhiễu, làm sai hoặc bỏ sót khi vận hành 21 tickets/tháng trong khi vẫn phải đáp ứng nhanh?"*
* **PMBOK® 8th Reference:** *Tailoring & Hybrid Flow (Standard 4.2)*, *Definition of Ready / Full Kit (Sec 5, p. 151)*, *Single Source of Truth (Sec 4)*.
* **Câu trả lời chuẩn PM:**
  * *"Sự phân mảnh kênh tiếp nhận là nguyên nhân gây context switching lớn nhất cho Dev/QC. Khi sắp xếp quy trình về IRIS, em áp dụng nguyên tắc **Multi-channel Intake, Single-source Execution**: khách hàng vẫn có thể gửi qua Email/WhatsApp hoặc trao đổi ở Weekly để đảm bảo sự thuận tiện, nhưng mọi yêu cầu trước khi giao Dev phải được PM/CS tạo thành **1 Ticket chuẩn trên hệ thống quản lý của IRIS** với đủ thông tin tái hiện (logs, API response, acceptance criteria). Nhờ đó team kỹ thuật chỉ nhìn 1 nơi duy nhất để làm việc."*

### Q1.4. [Future Readiness — Split Server & Mobile App] *"Với 2 cơ hội kỹ thuật lớn là `CBT Split Server` và `CBT Mobile App`, việc nắm cụm dự án Maintenance hiện tại giúp ích gì cho khâu thiết kế và triển khai sau này?"*
* **PMBOK® 8th Reference:** *Product Life Cycle (Standard Fig 2-5)*, *Value Delivery System (Standard Fig 2-2)*.
* **Câu trả lời chuẩn PM:**
  * *"Nắm maintenance thực chất là nắm **bản đồ điểm yếu thực tế của hệ thống**. Qua `21 tickets/tháng` và các câu hỏi về `application logs / Middleware / API responses` của Zul hàng tuần, chúng ta biết chính xác module nào đang quá tải (cơ sở thuyết phục cho **CBT Split Server**) và những API nào cần chuẩn hóa/tối ưu trước khi mở rộng cho **CBT Mobile App**. PM sẽ gom toàn bộ các technical pain point này thành đầu vào cho đội Architecture/Pre-sales."*

---

## 3. Nhóm 2: Câu Hỏi Từ CFO — Ngân Sách 66.67 MDs, Scope 5 Dự Án Vệ Tinh, ROI & 4 Cơ Hội Pipeline

> **Tâm thế của CFO:** CFO quan tâm đến **Biên lợi nhuận (Margin) của gói 66.67 MDs/năm**, **Chi phí ẩn từ 5 dự án vệ tinh**, và **ROI khi bố trí 1 PM chuyên trách cho cụm CBT**.

### Q2.1. [Budget Control — 66.67 MDs/năm] *"Gói CBT maintenance có tổng effort `66.67 MDs/năm` (bình quân ~5.56 MDs/tháng), nhưng thực tế dao động `4–8 MDs/tháng` (tháng gần nhất tới `21 tickets`). Em kiểm soát thế nào để cuối năm không bị lố quỹ MDs?"*
* **PMBOK® 8th Reference:** *Finance Performance Domain (Sec 2.4)*, *Cost Baseline & Reserves (Fig 2-25)*, *Earned Value / Burn Rate Tracking (Sec 5, Table 5-1)*.
* **Pain Point giải quyết:** Biến động khối lượng theo tháng (2–3 MDs vs. 8 MDs) dễ làm vượt ngân sách nếu không theo dõi lũy kế và không kiểm soát phạm vi.
* **Câu trả lời chuẩn PM:**
  * *"Với tổng quỹ `66.67 MDs/năm`, tốc độ tiêu chuẩn là `5.56 MDs/tháng`. Việc có những tháng `4–8 MDs` là bình thường nếu được bù trừ bởi các tháng thấp điểm `2–3 MDs`, **miễn là lũy kế năm không vượt trần**."*
  * **Cơ chế kiểm soát của PM:**
    1. **Theo dõi Burn Rate lũy kế hàng tháng:** Đối chiếu Actual MDs đã dùng so với đường chuẩn `5.56 MDs/tháng` và phân tích cơ cấu effort (bao nhiêu % cho fix bug/security vs. hỗ trợ yêu cầu mới).
    2. **Phân định rạch ròi Maintenance vs. Enhancement (CR):** Các yêu cầu phát sinh lớn như `CBT Travel Insurance Enhancement` hay nâng cấp tính năng mới phải được tách thành **Change Request tính phí riêng**, tuyệt đối không để "trộn" vào gói `66.67 MDs` bảo trì.
    3. **Cảnh báo sớm (Early Warning):** Nếu 2 tháng liên tiếp burn chạm mức `8 MDs`, PM chủ động làm việc với Account và Khách hàng để điều chỉnh mức độ ưu tiên backlog hoặc đề xuất Top-up.

### Q2.2. [Scope Creep & Revenue Leakage — 5 Dự án vệ tinh] *"Trong weekly của CBT, Zul còn hỏi kỹ thuật cho 5 dự án khác là `CWH, CBE, CWL, CBP, GoBeyond Journeys`. Có phải chúng ta đang lấy effort của gói CBT để làm miễn phí cho 5 dự án kia không?"*
* **PMBOK® 8th Reference:** *Scope Performance Domain (Sec 2.2 — Scope Creep Prevention)*, *Commercial & Procurement Governance (Appendix X4)*.
* **Pain Point giải quyết:** Thất thoát doanh thu (*Revenue Leakage*) và làm méo số liệu chi phí của hợp đồng CBT.
* **Câu trả lời chuẩn PM:**
  * *"Đây là điểm rất nhạy cảm về thương mại nhưng cũng là **cơ hội bán hàng** nếu xử lý khéo. Hiện tại Zul là Technical Advisor chung của cả Chan Brothers Group nên việc anh ấy hỏi chéo 5 site trong weekly là thói quen tự nhiên."*
  * **Cách xử lý 2 lớp của PM:**
    1. **Ghi nhận minh bạch nội bộ:** PM yêu cầu log tách biệt thời gian chuẩn bị, điều tra logs và trả lời cho 5 dự án (`CWH, CBE, CWL, CBP, GoBeyond Journeys`) khỏi quỹ `66.67 MDs` của CBT để CFO và Account thấy đúng chi phí thực của từng brand.
    2. **Phối hợp Account chuyển hóa thành hợp đồng:** Không cắt ngang thô bạo làm mất lòng Zul, mà dùng dữ liệu khối lượng hỗ trợ thực tế ở 5 site này để Account đề xuất **gói maintenance/retainer riêng hoặc mở rộng phạm vi** — điển hình là cơ hội **CBE Clinky Membership Solution** đang hình thành.

### Q2.3. [ROI của 1 PM chuyên trách] *"Account đề xuất bố trí 1 PM follow up toàn bộ cụm CBT. Với gói maintenance chỉ `66.67 MDs/năm` (~5.5 MDs/tháng), việc thêm một PM có làm đội chi phí và giảm biên lợi nhuận không?"*
* **PMBOK® 8th Reference:** *Value Delivery System (Standard Sec 2)*, *Benefits Realization & Portfolio Alignment (Standard 1.3.4)*.
* **Câu trả lời chuẩn PM:**
  * *"Nếu chỉ nhìn trên doanh thu của riêng gói `66.67 MDs/năm` thì một PM full-time 100% sẽ tốn chi phí. Nhưng theo đề xuất của Account và định hướng chuyển về **IRIS**, PM không chỉ ngồi đếm `21 tickets` của CBT mà thực hiện **3 nhiệm vụ tạo giá trị vượt xa chi phí phân bổ**:"*
    1. **Giải phóng thời gian kỹ thuật đắt đỏ của Dũ:** Chặn nhiễu từ Email/WhatsApp và chuẩn hóa quy trình IRIS để kỹ sư tập trung xử lý chuyên môn thay vì làm điều phối.
    2. **Bảo vệ biên lợi nhuận:** Khóa chặt ranh giới `66.67 MDs`, không để các yêu cầu của 5 site vệ tinh hay enhancement ăn mòn quỹ bảo trì.
    3. **Mở khóa 4 Pipeline giá trị cao:** Làm đầu mối tổng thể đồng hành cùng Account và **Alvin (IT Director)** để chuyển hóa thành công `Split Server`, `Mobile App`, `Travel Insurance Enhancement` và `CBE Clinky Membership` — đây mới là nguồn doanh thu và lợi nhuận lớn cho công ty.

### Q2.4. [Pricing & Risk cho 4 Pipeline mới] *"Khi tư vấn và báo giá cho 4 cơ hội mới (`Split Server`, `Mobile App`, `Travel Insurance Enhancement`, `CBE Clinky Membership`), chúng ta có dữ liệu gì từ giai đoạn maintenance để báo giá sát thực tế và tránh lỗ?"*
* **PMBOK® 8th Reference:** *Cost Estimating & Historical Information (Sec 2.4, OPAs Standard 2.2)*.
* **Câu trả lời chuẩn PM:**
  * *"Chính dữ liệu vận hành hiện tại (`Middleware/API Integration`, `Travel Insurance`, `Drupal`, `21 tickets/tháng`, và các điểm nghẽn được Zul chất vấn hàng tuần) là **Historical Information** chính xác nhất. Khi báo giá 4 cơ hội mới, PM sẽ tham gia cùng Pre-sales/Tech để tính đủ **effort tích hợp Middleware**, **effort kiểm thử hồi quy (QC)** và **Risk Contingency**, tránh báo giá thiếu như các dự án không hiểu nền tảng cũ."*

---

## 4. Nhóm 3: Câu Hỏi Từ Khách Hàng (Alvin & Zul) — Security, User Persona, Technical Depth & Tính Liên Tục

> **Tâm thế của Khách hàng:**
> - **Alvin (IT Director):** Người ra quyết định chiến lược, vừa nhìn **Góc độ người dùng cuối (User Persona cho Mobile App)**, vừa soi **Góc độ kỹ thuật & bảo mật (Security/Data Protection cho Middleware & KD)**.
> - **Zul (Technical Advisor):** Người gác cổng kỹ thuật cho cả Chan Brothers Group (`CBT + CWH, CBE, CWL, CBP, GoBeyond Journeys`), cần **độ sâu kỹ thuật chuẩn xác** và **không muốn quy trình rườm rà làm chậm tiến độ**.

### Q3.1. [Alvin — Security & Data Protection] *"Trong hệ thống hiện tại và khi mở rộng lên Mobile App / Split Server, KD và phía Middleware bảo vệ dữ liệu người dùng và hệ thống trước các rủi ro bảo mật như thế nào?"*
* **PMBOK® 8th Reference:** *Risk & Security Governance (Sec 2.7)*, *Transparency & Trust (Sec 2.5 Stakeholders)*.
* **Pain Point khách hàng:** Lo ngại lỗ hổng bảo mật ở điểm giao tiếp giữa website/app (KD) và hệ thống trung gian (Middleware), đặc biệt với dữ liệu khách hàng và thanh toán bảo hiểm/tour.
* **Câu trả lời chuẩn PM:**
  * *"Chúng tôi tiếp cận bảo mật theo nguyên tắc **Defense-in-Depth (Bảo vệ đa lớp)** xuyên suốt cả hai phía:"*
    1. **Tại lớp kết nối Middleware ↔ KD:** Áp dụng xác thực chặt chẽ giữa các API, mã hóa dữ liệu truyền tải, kiểm soát log (`application logs / API responses`) để không lưu trữ hoặc làm lộ thông tin cá nhân (PII) dạng thô.
    2. **Tại lớp vận hành & bảo trì của KD:** Duy trì lịch rà soát và **vá lỗi Security định kỳ** nằm trong scope maintenance hàng tháng; phân quyền truy cập tối thiểu cho đội ngũ vận hành và tách biệt môi trường phát triển với dữ liệu thực tế của khách hàng.
    3. **Cam kết minh bạch:** Tại buổi họp Security riêng với anh Alvin, team kỹ thuật của KD sẽ cùng rà soát kiến trúc hiện tại và đề xuất các điểm nâng cấp đồng bộ khi triển khai **CBT Split Server** và **CBT Mobile App**.

### Q3.2. [Alvin — User Persona cho CBT Mobile App] *"Mobile App không thể chỉ bê nguyên website lên điện thoại. Đội ngũ của bạn có hiểu User Persona của khách hàng Chan Brothers để thiết kế trải nghiệm phù hợp không?"*
* **PMBOK® 8th Reference:** *Focus on Value Principle (Standard 3.4)*, *Design Thinking & Stakeholder Alignment (Guide Sec 5)*.
* **Pain Point khách hàng:** Sợ nhà cung cấp chỉ làm theo yêu cầu kỹ thuật khô khan, thiếu thấu hiểu chân dung khách hàng đặt tour và mua bảo hiểm du lịch.
* **Câu trả lời chuẩn PM:**
  * *"Điểm mạnh của team đang vận hành CBT là chúng tôi tiếp xúc hàng ngày với các nghiệp vụ lõi từ **Website/CMS, Travel Insurance đến Middleware** và trực tiếp giải quyết những vướng mắc thực tế của người dùng qua các ticket hàng tháng. Trước khi vào thiết kế UI/UX cho **CBT Mobile App**, PM sẽ phối hợp cùng BA/UX tổ chức workshop làm rõ **User Persona** (ví dụ: khách tìm tour nhanh, khách cần xem lịch trình & mua Travel Insurance khi đang di chuyển, hay khách hàng thân thiết) — biến hiểu biết nghiệp vụ sẵn có thành trải nghiệm mượt mà trên mobile."*

### Q3.3. [Zul — Continuity khi chuyển về IRIS & Phối hợp với Dũ] *"Khi chuyển việc vận hành về team IRIS và có PM mới tham gia, tôi có còn được trao đổi trực tiếp các vấn đề sâu về Middleware, API, Drupal, application logs như trước đây với Dũ không, hay phải qua thêm một tầng trung gian gây chậm?"*
* **PMBOK® 8th Reference:** *Stakeholder Engagement Matrix (Fig 5-23)*, *Communications Management — Interactive & Pull (Sec 5, p. 153)*.
* **Pain Point khách hàng:** Sợ quy trình mới hoặc người mới làm chậm tốc độ trao đổi kỹ thuật trong buổi weekly meeting.
* **Câu trả lời chuẩn PM:**
  * *"Vai trò của PM không phải là 'người chặn cửa' làm chậm trao đổi kỹ thuật của anh và Dũ, mà là người **dọn đường và giữ nhịp**. Trong các buổi weekly, sau phần cập nhật tiến độ ticket, phần technical clarification về Middleware, API, Drupal hay logs vẫn diễn ra trực tiếp và nhanh chóng với đầu mối kỹ thuật (Dũ và đội kỹ thuật IRIS đang tiếp nhận). PM sẽ phụ trách ghi nhận chính xác mọi kết luận kỹ thuật thành action item có người chịu trách nhiệm và deadline rõ ràng, để anh Zul không bao giờ phải hỏi lại một vấn đề ở tuần tiếp theo."*

### Q3.4. [Zul — Hỗ trợ 5 dự án vệ tinh (`CWH, CBE, CWL, CBP, GoBeyond Journeys`)] *"Tôi phụ trách kỹ thuật cho cả 5 site kia nữa nên hay hỏi gộp trong weekly CBT. Team có hỗ trợ được đồng bộ cả cụm hay sẽ tách biệt?"*
* **PMBOK® 8th Reference:** *Portfolio & Program Alignment (Standard 1.3.4)*, *Scope Transparency (Sec 2.2)*.
* **Câu trả lời chuẩn PM:**
  * *"Với vai trò PM nắm bức tranh tổng thể cụm CBT khi chuyển về IRIS, em luôn sẵn sàng ghi nhận các vấn đề anh Zul nêu ra cho cả 5 dự án (`CWH, CBE, CWL, CBP, GoBeyond Journeys`) để đảm bảo tính đồng bộ kỹ thuật toàn tập đoàn — đặc biệt khi có các giải pháp mở rộng như **CBE Clinky Membership Solution**. Tuy nhiên, để minh bạch tiến độ và ngân sách giữa các brand, em sẽ tách riêng phần theo dõi các site vệ tinh khỏi danh sách `21 tickets` bảo trì của CBT và phối hợp với Account báo rõ phạm vi xử lý tương ứng cho từng dự án."*

### Q3.5. [Alvin & Zul — Kênh tiếp nhận Email / WhatsApp / Weekly] *"Chúng tôi quen nhắn nhanh qua WhatsApp, gửi Email hoặc nói trực tiếp trong Weekly Meeting. Quy trình mới bên IRIS có bắt chúng tôi phải đổi hoàn toàn thói quen không?"*
* **PMBOK® 8th Reference:** *Tailoring (Sec 3)*, *Customer-Centric Service Governance (Sec 2.5)*.
* **Câu trả lời chuẩn PM:**
  * *"Không ạ. Chúng tôi thiết kế quy trình **thích ứng với thói quen của khách hàng (Tailoring)**: với các trao đổi nhanh trên WhatsApp, Email hay Weekly Meeting, team vẫn tiếp nhận bình thường. Điểm khác biệt là PM/team IRIS sẽ chủ động chuyển hóa mọi yêu cầu đó thành **Ticket có mã số theo dõi**, gửi lại link/báo cáo tổng hợp hàng tuần để cả anh Alvin và anh Zul luôn nhìn thấy bức tranh minh bạch: tháng này đang có bao nhiêu ticket (như `21 tickets` tháng vừa rồi), trạng thái từng việc tới đâu và quỹ `66.67 MDs` đang được dùng hiệu quả thế nào."*

---

## 5. Ma Trận Chuyển Hóa Pain Point Thành Cơ Hội Kinh Doanh (PMBOK Value Delivery)

Đây là tư duy giúp bạn đứng ở tầm **Strategic PM** trước mặt CTO, CFO và Khách hàng:

| Pain Point hiện tại | Bản chất vấn đề | Cách giải quyết chuẩn PMBOK | Cơ hội tăng trưởng gắn liền |
| :--- | :--- | :--- | :--- |
| **Kênh tiếp nhận phân mảnh (Email, WhatsApp, Weekly)** | Dễ sót yêu cầu, khó đo burn rate `4–8 MDs/tháng` và kiểm soát trần `66.67 MDs/năm`. | Gom thành 1 luồng theo dõi tập trung khi chuyển về **IRIS**; giữ sự linh hoạt đầu vào cho khách. | Tạo báo cáo minh bạch thuyết phục khách gia hạn & mở rộng gói dịch vụ. |
| **Phụ thuộc kỹ thuật vào Dũ trong Weekly** | *Single Point of Failure*; khó mở rộng khi nhận thêm dự án mới. | Chuyển giao tri thức có lộ trình (*Shadowing + Runbook*) cho team IRIS trong buổi làm việc với Trúc. | Giải phóng Dũ để dẫn dắt kỹ thuật cho **CBT Split Server** & **CBT Mobile App**. |
| **Zul hỏi chéo 5 dự án (`CWH, CBE, CWL, CBP, GoBeyond`)** | Nguy cơ *Scope Creep* ăn vào gói `66.67 MDs` của CBT. | Ghi nhận & tách bạch tracking theo từng brand; phối hợp Account định giá minh bạch. | Mở đường bán giải pháp mới cho các brand vệ tinh, khởi đầu bằng **CBE Clinky Membership Solution**. |
| **Quan ngại của Alvin về Security & Trải nghiệm Mobile** | Quyết định ngân sách phụ thuộc vào niềm tin bảo mật và hiểu biết nghiệp vụ. | Chuẩn bị kỹ kiến trúc bảo mật 2 phía (**Middleware & KD**) + góc nhìn **User Persona**. | Chốt thành công **CBT Mobile App**, **CBT Split Server** và **CBT Travel Insurance Enhancement**. |

---

## 6. Checklist 5 Việc Phải Chốt Trước Khi Họp Với Trúc, Leadership & Khách Hàng

1. **Trong buổi họp sắp xếp với Trúc (Chuyển về IRIS):** Chốt rõ mô hình nhân sự tối ưu (vai trò **1 PM chuyên trách**, mức độ tham gia của **Dũ** trong giai đoạn chuyển tiếp, và ai trong team IRIS sẽ shadow phần *Middleware, API, Drupal, Frontend*).
2. **Trước buổi họp Security với Alvin (IT Director):** Phối hợp **Dũ** và đội kỹ thuật/bảo mật dựng sẵn 1 bộ tài liệu ngắn gọn (3–5 slides) về **cơ chế bảo mật & bảo vệ dữ liệu người dùng cho cả 2 phía Middleware và KD**.
3. **Chuẩn bị góc nhìn cho `CBT Mobile App`:** Trao đổi trước với BA/UX để mang tới cuộc họp với Alvin ít nhất 2–3 câu hỏi gợi mở sắc bén về **User Persona** (nhóm người dùng mục tiêu, hành trình đặt tour & mua bảo hiểm).
4. **Thống nhất với Account về 5 dự án vệ tinh & 4 Pipeline:** Xác định ranh giới giữa việc hỗ trợ tư vấn kỹ thuật miễn phí trong weekly cho `CWH, CBE, CWL, CBP, GoBeyond Journeys` với các cơ hội tính phí mới (`CBE Clinky Membership`, `Travel Insurance Enhancement`, `Split Server`, `Mobile App`).
5. **Thiết lập Baseline theo dõi ngay từ tháng đầu chuyển về IRIS:** Ghi nhận mốc `21 tickets/tháng`, biên độ `4–8 MDs/tháng` và trần `66.67 MDs/năm` vào Dashboard theo dõi hàng tuần để chứng minh hiệu quả quản trị bằng số liệu.

---

> **Liên kết hệ sinh thái tài liệu PM:** [`00_INDEX`](file:///d:/OneDrive/Desktop/PM/00_INDEX_Lo_Trinh_Chuyen_Doi_QC_Sang_PM.md) · [`01_PMBOK8`](file:///d:/OneDrive/Desktop/PM/01_PMBOK8_Nen_Tang_Kien_Thuc_Chuan_PM.md) · [`02_Onboarding`](file:///d:/OneDrive/Desktop/PM/02_Bo_Tai_Lieu_Onboarding_An_Tuong.md) · [`03_Frameworks`](file:///d:/OneDrive/Desktop/PM/03_Frameworks_Thuc_Chi_Hanh_Du_An_Maintenance.md) · [`04_Templates`](file:///d:/OneDrive/Desktop/PM/04_Bo_Templates_Chuan_PM_Thuc_Chien.md) · [`05_Toc_Chien`](file:///d:/OneDrive/Desktop/PM/05_Ke_Hoach_Toc_Chien_Toc_Thang.md)
