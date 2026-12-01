# Phân Tích: Iris Maintenance Service Process
> **Nguồn:** `Iris _ Maintenance Service Process.pptx` — Kyanon Digital  
> **Ngày phân tích:** 30/11/2026

---

## 1. Tổng Quan

Slide mô tả **quy trình xử lý sự cố và bảo trì cấp độ ban đầu (Initial Level Support)** trong mối quan hệ **External Process** giữa Kyanon Digital (KD) và Client (hệ thống Iris).

Quy trình được thiết kế nhằm:
- Đảm bảo **phân tầng trách nhiệm rõ ràng** giữa các bên
- Kiểm soát chất lượng **2 lớp** (UAT → PROD) trước khi triển khai
- Duy trì **minh bạch** với Client trong suốt quá trình xử lý

---

## 2. Các Bên Tham Gia

| Vai Trò | Mô Tả |
|---|---|
| **Client's User** | Người dùng cuối của Client — người trực tiếp phát hiện vấn đề |
| **Client's Product Owner** | Đại diện phía Client — làm rõ, xác nhận và verify các gói fix |
| **Tech/Business Supporter** | Đội ngũ KD — tiếp nhận ticket, trung gian liên lạc giữa các bên |
| **Support Team (In-House)** | Đội kỹ thuật nội bộ KD — điều tra, phân tích và xử lý kỹ thuật |
| **UAT / PROD Package Release** | Bộ phận QC Testing — kiểm tra chất lượng gói fix trước khi release |
| **Vendor** | Đối tác bên ngoài — xử lý các task thuộc scope của Vendor theo chỉ định KD |

---

## 3. Luồng Quy Trình Chi Tiết

### 🔵 Giai Đoạn 1 — Tiếp Nhận & Phân Tích Vấn Đề

```
Client's User
    │ Raise Problem
    ▼
Client's Product Owner
    • Clarify the problem
    • Raise ticket to KD Digital Team
    │ Raise Ticket / Clarify Problem
    ▼
Tech/Business Supporter
    • Receive ticket
    • Clarify the problem
    │ Assign Tasks
    ▼
Support Team
    • Investigate root cause & propose resolution
    • Assign tasks to Vendor (nếu thuộc scope Vendor)
    • Rectify
    │ (nếu có Vendor)
    ▼
Vendor
    • Handling tasks given by KD
    • Rectify & report back
```

> [!NOTE]  
> Tasks sẽ được assign cho Vendor bởi KD Team **chỉ khi** task đó nằm trong phạm vi công việc (scope of work) của Vendor cho hợp đồng bảo trì đó.

---

### 🟡 Giai Đoạn 2 — UAT (User Acceptance Testing)

```
Support Team / In-house Team
    │ chuẩn bị fix
    ▼
UAT Package Release
    • QC Testing
    │ Pass QA Check
    ▼
Tech/Business Supporter
    • Inform customer to deploy and verify UAT Package
    • Inform In-house Support Team verification result
    │ Feedback UAT Package / Inform Results
    ▼
Client's Product Owner
    • Verify package on UAT environment
    • Feedback UAT package
    │
    ▼
[Customer Satisfaction Check]
    ├── ✅ PASS → Chuyển sang Giai Đoạn 3 (PROD)
    └── ❌ FAIL → Quay lại vòng xử lý
```

---

### 🟢 Giai Đoạn 3 — PROD Release

```
In-house Support Team
    • Prepare PROD Package
    │
    ▼
PROD Package Release
    • QC Testing
    │ Pass QA Check
    ▼
Tech/Business Supporter
    • Inform customer to deploy and verify PROD Package
    • Inform In-house Support Team verification result
    │ Verification Result / Inform Result
    ▼
Client's Product Owner
    • Verify package on PROD environment
    │ Notice problem solved
    ▼
Client's User ✅ — Vấn đề được giải quyết
```

---

## 4. Sơ Đồ Tổng Quan (Mermaid)

> [!TIP]
> **Muốn Zoom / Kéo thả toàn bộ sơ đồ?** Mở file tương tác [Iris_Maintenance_Service_Process_Viewer.html](./Iris_Maintenance_Service_Process_Viewer.html) bằng trình duyệt (hỗ trợ cuộn chuột để phóng to/thu nhỏ và kéo để di chuyển).

```mermaid
flowchart TB
    subgraph P1["🔵 GIAI ĐOẠN 1 — Tiếp Nhận & Phân Tích"]
        direction LR
        CU(["👤 Client's User\nRaise Problem"])
        CPO1["🔴 Client's Product Owner\n• Clarify the problem\n• Raise ticket to KD"]
        TBS1["⬛ Tech / Business Supporter\n• Receive ticket\n• Clarify the problem"]
        ST["⬛ Support Team\n• Investigate root cause\n• Propose resolution\n• Rectify"]
        VD["🟫 Vendor\n• Handle KD tasks\n• Rectify & report back"]

        CU -->|"Raise Problem"| CPO1
        CPO1 -->|"Raise Ticket / Clarify"| TBS1
        TBS1 -->|"Assign Tasks"| ST
        ST -->|"Thuộc scope Vendor"| VD
        VD -->|"Report back"| ST
    end

    subgraph P2["🟡 GIAI ĐOẠN 2 — UAT Verification"]
        direction LR
        UAT_QC["📦 UAT Package Release\n• QC Testing"]
        TBS2["⬛ Tech / Business Supporter\n• Notify Client deploy & verify UAT\n• Inform In-house team result"]
        CPO2["🔴 Client's Product Owner\n• Verify on UAT env\n• Feedback UAT package"]
        SAT{"✅ Customer\nSatisfaction?"}

        UAT_QC -->|"Pass QA Check"| TBS2
        TBS2 -->|"Feedback / Inform"| CPO2
        CPO2 --> SAT
    end

    subgraph P3["🟢 GIAI ĐOẠN 3 — PROD Release"]
        direction LR
        IHS["⬛ In-house Support Team\n• Prepare PROD Package"]
        PROD_QC["📦 PROD Package Release\n• QC Testing"]
        TBS3["⬛ Tech / Business Supporter\n• Notify Client deploy & verify PROD\n• Inform In-house team result"]
        CPO3["🔴 Client's Product Owner\n• Verify on PROD env"]
        CU2(["👤 Client's User\n✅ Problem Solved"])

        IHS --> PROD_QC
        PROD_QC -->|"Pass QA Check"| TBS3
        TBS3 -->|"Verification / Inform"| CPO3
        CPO3 -->|"Problem Solved"| CU2
    end

    %% Kết nối giữa 3 giai đoạn
    ST -->|"Chuyển sang UAT"| UAT_QC
    SAT -->|"❌ Fail — Xử lý lại"| ST
    SAT -->|"✅ Pass — Lên PROD"| IHS

    %% Styling
    classDef clientUser fill:#e74c3c,color:#fff,stroke:#c0392b
    classDef clientPO fill:#fff,color:#e74c3c,stroke:#e74c3c,stroke-width:2px
    classDef kyanonTeam fill:#555,color:#fff,stroke:#333
    classDef vendor fill:#7b2d2d,color:#fff,stroke:#5a1f1f
    classDef qcBox fill:#ecf0f1,color:#2c3e50,stroke:#bdc3c7,stroke-dasharray:5 5
    classDef decision fill:#f39c12,color:#fff,stroke:#e67e22

    class CU,CU2 clientUser
    class CPO1,CPO2,CPO3 clientPO
    class TBS1,TBS2,TBS3,ST,IHS kyanonTeam
    class VD vendor
    class UAT_QC,PROD_QC qcBox
    class SAT decision
```

### Chú Thích Màu Sắc

| Màu | Vai Trò |
|---|---|
| 🔴 Đỏ (nền) | Client's User |
| 🔴 Đỏ (viền) | Client's Product Owner |
| ⬛ Xám tối | KD Team (Tech/Business Supporter, Support Team, In-house) |
| 🟫 Nâu đỏ | Vendor |
| 🟡 Vàng cam | Decision Point — Customer Satisfaction |
| ⬜ Nét đứt | QC / Package Release |

---

## 5. Ý Nghĩa & Nhận Xét

### ✅ Điểm mạnh của quy trình

| Điểm mạnh | Chi tiết |
|---|---|
| **Phân tầng trách nhiệm rõ ràng** | Mỗi bên có vai trò cụ thể, không chồng chéo |
| **Kiểm soát chất lượng 2 lớp** | UAT Pass → PROD, không triển khai thẳng lên production |
| **Tích hợp Vendor linh hoạt** | KD điều phối trung tâm, Vendor chỉ vào khi thuộc scope |
| **Vòng phản hồi có kiểm soát** | Customer Satisfaction checkpoint ngăn fix chưa đạt chất lượng |
| **Minh bạch với Client** | Product Owner tham gia verify ở cả UAT và PROD |

### 🎯 Mục đích sử dụng tài liệu

Slide/tài liệu này phù hợp để sử dụng trong các tình huống:

- **Onboarding Client mới** — giúp Client hiểu KD sẽ hỗ trợ như thế nào
- **Ký kết hợp đồng bảo trì** — thiết lập kỳ vọng và trách nhiệm rõ ràng
- **Đào tạo nội bộ** — giúp team KD nắm quy trình chuẩn
- **Review & cải tiến quy trình** — baseline để đánh giá hiệu quả vận hành

---

## 6. Từ Khóa & Thuật Ngữ

| Thuật Ngữ | Giải Nghĩa |
|---|---|
| **UAT** | User Acceptance Testing — môi trường kiểm thử do Client verify trước khi lên PROD |
| **PROD** | Production — môi trường thực tế mà người dùng cuối đang sử dụng |
| **QA Check** | Quality Assurance Check — kiểm tra chất lượng nội bộ trước khi release |
| **QC Testing** | Quality Control Testing — quy trình kiểm thử cụ thể trong mỗi Package Release |
| **Scope of Work** | Phạm vi công việc được định nghĩa trong hợp đồng bảo trì với Vendor |
| **Initial Level Support** | Mức hỗ trợ cơ bản/ban đầu — phân biệt với các cấp độ hỗ trợ cao hơn |
| **In-house Support Team** | Đội hỗ trợ nội bộ KD — chịu trách nhiệm kỹ thuật và chuẩn bị PROD package |

---

---

# Slide 2: External Process | IRIS & Client | Escalation Process

## 1. Tổng Quan

Slide mô tả **quy trình leo thang (Escalation Process)** khi vấn đề của Client không được giải quyết ở cấp độ ban đầu. Quy trình được thiết kế theo **3 tầng leo thang** với mức độ thẩm quyền tăng dần, đảm bảo mọi vấn đề đều có hướng giải quyết.

Quy trình được thiết kế nhằm:
- Đảm bảo **không có ticket nào bị bỏ sót** — luôn có cấp cao hơn tiếp nhận
- **Tăng thẩm quyền xử lý** theo từng cấp độ leo thang
- Duy trì **Customer Satisfaction** là tiêu chí đóng ticket duy nhất

---

## 2. Các Bên Tham Gia

| Vai Trò | Mô Tả |
|---|---|
| **Customer** | Client của KD — người raise ticket và escalate vấn đề |
| **Customer Service** | Tầng 1 — tiếp nhận và xử lý ticket ban đầu |
| **Service Leader / Technical Leader** | Tầng 2 — tiếp nhận escalation, lập kế hoạch chi tiết giải quyết |
| **Service Director / Account Manager** | Tầng 3 — cấp cao nhất, thảo luận board để giải quyết |
| **Close The Ticket** | Trạng thái kết thúc — ticket được đóng khi Customer hài lòng |

---

## 3. Luồng Quy Trình Chi Tiết

### 🔵 Tầng 1 — Customer Service (Initial)

```
Customer
    • Raise ticket to KD CS Team
    │ Raise Ticket
    ▼
Customer Service
    • Receive ticket
    • Clarify the problem
    │ Resolve Ticket
    ▼
[Customer Satisfaction?]
    ├── ✅ Yes → Close The Ticket
    └── ❌ No  → Ticket isn't resolved
                 Maintenance service doesn't meet expectation
                 → Escalate lên Tầng 2
```

---

### 🟡 Tầng 2 — Service Leader / Technical Leader (Escalation 1)

```
Customer
    • Escalate the problem
    │ Send escalation email
    ▼
Service Leader / Technical Leader
    • Receive escalation email
    • Guide detailed plan to resolve the ticket
    │ Resolve Ticket
    ▼
[Customer Satisfaction?]
    ├── ✅ Yes → Close The Ticket
    └── ❌ No  → Ticket isn't resolved
                 Maintenance service doesn't meet expectation
                 → Escalate lên Tầng 3
```

---

### 🔴 Tầng 3 — Service Director / Account Manager (Escalation 2)

```
Customer
    • Escalate the problem
    │ Send escalation email
    ▼
Service Director / Account Manager
    • Receive escalation email
    • Board discussion to resolve the ticket
    │ Resolve Ticket
    ▼
[Customer Satisfaction?]
    └── ✅ Yes → Close The Ticket ✅
```

> [!IMPORTANT]
> **Close The Ticket** chỉ xảy ra khi:
> - Ticket đã được giải quyết thỏa mãn kỳ vọng của Customer
> - Ticket được đóng chính thức trên hệ thống Maintenance System

---

## 4. Sơ Đồ Tổng Quan (Mermaid)

> [!TIP]
> **Muốn Zoom / Kéo thả toàn bộ sơ đồ?** Mở file tương tác [Iris_Maintenance_Service_Process_Viewer.html](./Iris_Maintenance_Service_Process_Viewer.html) (chọn tab **2. Escalation Process**).

```mermaid
flowchart TB
    subgraph T1["🔵 TẦNG 1 — Customer Service (Initial)"]
        direction LR
        C1(["👤 Customer\n• Raise ticket to KD CS Team"])
        CS["⬛ Customer Service\n• Receive ticket\n• Clarify the problem"]
        SAT1{"Customer\nSatisfaction?"}
        C1 -->|"Raise Ticket"| CS -->|"Resolve Ticket"| SAT1
    end

    subgraph T2["🟡 TẦNG 2 — Service / Technical Leader (Escalation 1)"]
        direction LR
        C2(["👤 Customer\n• Escalate the problem"])
        SL["⬛ Service / Technical Leader\n• Receive escalation email\n• Guide detailed resolution plan"]
        SAT2{"Customer\nSatisfaction?"}
        C2 -->|"Send escalation email"| SL -->|"Resolve Ticket"| SAT2
    end

    subgraph T3["🔴 TẦNG 3 — Service Director / AM (Escalation 2)"]
        direction LR
        C3(["👤 Customer\n• Escalate the problem"])
        SD["⬛ Service Director / AM\n• Receive escalation email\n• Board discussion to resolve"]
        SAT3{"Customer\nSatisfaction?"}
        C3 -->|"Send escalation email"| SD -->|"Resolve Ticket"| SAT3
    end

    CLOSE["📋 Close The Ticket\n• Ticket resolved & meets expectations\n• Closed on Maintenance System"]

    SAT1 -->|"❌ No — Escalate"| C2
    SAT2 -->|"❌ No — Escalate"| C3
    SAT1 -->|"✅ Yes"| CLOSE
    SAT2 -->|"✅ Yes"| CLOSE
    SAT3 -->|"✅ Yes"| CLOSE

    %% Styling
    classDef customer fill:#fff,color:#e74c3c,stroke:#e74c3c,stroke-width:2px
    classDef kdTeam fill:#555,color:#fff,stroke:#333
    classDef decision fill:#f39c12,color:#fff,stroke:#e67e22
    classDef closeBox fill:#27ae60,color:#fff,stroke:#1e8449

    class C1,C2,C3 customer
    class CS,SL,SD kdTeam
    class SAT1,SAT2,SAT3 decision
    class CLOSE closeBox
```

### Chú Thích Màu Sắc

| Màu | Vai Trò |
|---|---|
| 🔴 Đỏ (viền) | Customer (Client of KD) |
| ⬛ Xám tối | KD Team (Customer Service / Leader / Director) |
| 🟡 Vàng cam | Decision Point — Customer Satisfaction |
| 🟢 Xanh lá | Close The Ticket (trạng thái kết thúc) |

---

## 5. Ý Nghĩa & Nhận Xét

### ✅ Điểm mạnh của quy trình

| Điểm mạnh | Chi tiết |
|---|---|
| **Leo thang có cấu trúc 3 tầng** | CS → Leader → Director, thẩm quyền tăng dần |
| **Customer là trọng tâm** | Mỗi tầng đều có checkpoint Customer Satisfaction |
| **Không có điểm chết** | Luôn có cấp cao hơn tiếp nhận nếu tầng dưới không giải quyết được |
| **Trách nhiệm rõ ràng** | Mỗi tầng có phương thức xử lý khác nhau (clarify → plan → board discussion) |
| **Tiêu chí đóng ticket nhất quán** | Chỉ đóng khi Customer thỏa mãn, tránh đóng ticket ép buộc |

### 🎯 Mục đích sử dụng tài liệu

- **Trình bày với Client** — cam kết không bỏ sót vấn đề, luôn có escalation path
- **Đào tạo CS Team** — biết khi nào cần escalate và lên ai
- **SLA & Hợp đồng bảo trì** — cơ sở định nghĩa thời gian phản hồi mỗi tầng
- **Quản lý kỳ vọng** — Client hiểu cơ chế escalation và không cần lo vấn đề bị treo

---

## 6. So Sánh Hai Quy Trình

| Tiêu chí | Slide 1 — Initial Level Support | Slide 2 — Escalation Process |
|---|---|---|
| **Mục đích** | Xử lý ticket thông thường | Xử lý khi ticket không được giải quyết |
| **Số tầng** | 1 luồng chính (UAT → PROD) | 3 tầng leo thang |
| **Người kích hoạt** | Client's Product Owner | Customer (tự escalate) |
| **Phương thức** | Raise ticket → Fix → Deploy | Escalation email → Leader → Director |
| **Kết thúc** | Client verify PROD | Close The Ticket (Maintenance System) |
| **Checkpoint chất lượng** | QA Check + Customer Satisfaction | Customer Satisfaction (mỗi tầng) |

---

---

# Phần 3: Hiện Trạng Thực Tế & Các Việc Đã / Đang Làm (CBx Transfer Document)

> **Nguồn bổ sung:** `CBx _ Transfer _ Document.docx.pdf` (v1.0 — Ngày 10/11/2026)  
> **Người bàn giao:** Nhu Dang (QC) → **Người nhận:** Moi Truong Thi Cam (QC)  
> **Trạng thái duyệt (Approved By):** *Chưa có chữ ký phê duyệt* | **Checklist bàn giao:** *0/8 mục được xác nhận hoàn tất*

---

## 1. Tổng Quan Phạm Vi 6 Dự Án & Hạ Tầng Chung (CBx)

Cả **6 website** của Chan Brothers Group đều đang ở giai đoạn **Maintenance** kết hợp triển khai các **Enhancement** và dự án hạ tầng **CBx Migration Server (CloudMile → AWS)**. Ngoài ra tài liệu có ghi nhận thêm dự án **NOVA 50+** *(đang development, liên lạc qua Email và Viber)*.

| Dự án | Tên đầy đủ & Phạm vi chính | Priority | Khách hàng liên hệ | Kênh feedback | Lịch làm việc & Deploy hàng tuần |
|---|---|:-:|---|---|---|
| **CBx** | Migration server từ **CloudMile về AWS** (AWS S3 & migrate từ GCS) | 🔴 Cao | Tai Chang | WhatsApp, Email | Weekly report status qua email |
| **CBT** | **Chan Brothers Travel** *(Công ty cha)*: CMS, tích hợp Psibertech (AppyFlo), Product, Tour Booking multi-payment (Red Dot, Credit Card, PayNow, Payment Link), Assurance Booking, Dashboard (Member/TA), Cross Selling (Login Matrix) | 🔴 Cao | Zul, Wendy | WhatsApp, Email *(chủ yếu Email & Weekly Meeting)* | **Thứ 4:** Meeting KH<br>**Thứ 5:** Deploy PROD<br>*Sắp tới:* Split Server |
| **CBE** | **Chan Brothers Express**: CMS, view tour, make enquiry without login, Web Content | 🔴 Cao | Winnie, Ginnie, team HOD | WhatsApp, Email | **Thứ 2:** Deploy PROD<br>*Hiện tại:* MICE Landing Page<br>*Sắp tới:* CBE Membership |
| **CWH** | **Chan's World Holidays**: CMS, tích hợp Psibertech (AppyFlo), view tour, enquiry, Cross Selling | 🔴 Cao | Jocelyn, Doreen | WhatsApp, Email | **Thứ 3:** Deploy PROD<br>*Hiện tại:* Cruise Travel Style |
| **CBY** | **Go Beyond Travel**: Maintenance sau go-live; CMS, tích hợp Psibertech (AppyFlo), view tour, enquiry | 🔴 Cao | Julia, Siau Tqing | WhatsApp, Email | **Thứ 2:** Deploy PROD |
| **CBP** | **Chan Brothers Prestige**: CMS, view tour, enquiry without login, Web Content | 🟡 Trung bình | Alvin | WhatsApp, Email | **Thứ 4:** Deploy PROD |
| **CWL** | **Chan's World Leisurelink**: CMS, tích hợp Psibertech (AppyFlo), view tour, enquiry, Cross Selling | 🟡 Trung bình | Yuki | WhatsApp, Email | **Thứ 3:** Deploy PROD |

---

## 2. Tổng Hợp Các Việc ĐÃ LÀM & ĐANG LÀM / TỒN ĐỌNG

| Dự án | ✅ Các việc ĐÃ LÀM | 🔄 Các việc ĐANG LÀM / TỒN ĐỌNG |
|---|---|---|
| **CBx Migration Server** | • DevOps đã dựng xong môi trường **Beta (AWS)** cho 5 site: `CBY, CWH, CWL, CBP, CBE`.<br>• **CBT** đã switch domain UAT.<br>• Đã hoàn thành **Performance Report** cho **CBY Beta** (`CBY \| Beta \| Performance Report`). | • **CBT** vẫn **chưa có môi trường Beta** (đang theo dõi thread DevOps xin beta domain).<br>• Xử lý các task trong **Cycle CBx - Migration** trên Plane.<br>• **Smoke testing Server Beta** và verify các issue đã tạo.<br>• Chạy **Performance Testing** cho 4 site còn lại: `CBE, CBP, CWH, CWL` (theo `CBx \| Performance Test Plan`).<br>• Phối hợp Dev tạo ticket & gửi weekly report `[CBx] Integrate AWS S3 & Migrate from GCS`.<br>• Chưa cập nhật trạng thái **cutover Production** từng site (`[Cần bổ sung]`). |
| **CBT** | • Đã bàn giao thông tin môi trường Dev/UAT/PROD, dữ liệu test Red Dot/PayNow, TAM Matrix, folder `07 - Quality Control` và Plane module `CBT - Maintenance`. | • Xử lý task `To do` cho đợt deploy Thứ 5 và các task `Pending` đang thảo luận với khách hàng.<br>• Xử lý feedback hàng ngày từ **Travel Advisor, Sale, Finance** qua Email & WhatsApp.<br>• Tracking ticket vào file `CBT \| Maintenance`.<br>• **Travel Insurance CRMV** — đang thảo luận.<br>• **Database Security Documentation** (`CMSP-1843 Preliminary Database Security Assessment`) — đang thảo luận.<br>• **TAM Issue – Child Turning Adult During Tour unable to capture DOB** — đang chờ **Zul** xác nhận. |
| **CBE** | • Đã chuẩn bị tài liệu cho **MICE Landing Page**: User Guide (`CBE \| MICE \| Landing Page \| User Guide.docx`) & UAT Scripts (`CBE \| MICE \| UAT Script`).<br>• Khách hàng đã/đang UAT MICE Landing Page. | • Xử lý task **SEO từ HOD team** (`CBE-Content-Enhancement-Check-Nov2026` / Action List).<br>• **Release Production MICE Landing Page** (kế hoạch 16/11/2026) & tạo Release Note *(cần xác nhận trạng thái thực tế sau ngày 16/11)*.<br>• Nhận feedback & hướng dẫn khách hàng cập nhật content MICE.<br>• Tracking ticket vào file `CBE \| WEBSITE MAINTENANCE TRACKING`. |
| **CBY** | • Website đã **Go-live** và chuyển sang giai đoạn Maintenance. | • Xử lý các task tồn đọng trên Plane module CBY.<br>• Thảo luận với khách hàng về **scheme color change** (`CHANBROTHE-194`).<br>• Kiểm tra **Sign Off file sau Go-live** với **Joanne**.<br>• Chuẩn bị Production deployment thứ 2 & tracking vào file `CBY \| WEBSITE MAINTENANCE TRACKING`. |
| **CWH** | • Đã hoàn thiện phần phát triển Enhancement **Cruise Travel Style**. | • Chuẩn bị **Sign Off Cruise Travel Style** *(khách hàng đang update status)*.<br>• Nhận feedback Email/WhatsApp & tracking vào file `CWH \| Website Maintenance Tracking`. |
| **CWL & CBP** | • Đang vận hành Maintenance ổn định, đã có môi trường Beta (AWS). | • Nhận feedback hàng ngày qua Email, WhatsApp.<br>• Tracking vào 2 file riêng: `CWL \| WEBSITE MAINTENANCE TRACKING` và `CBP \| WEBSITE MAINTENANCE TRACKING`. |

---

## 3. Hiện Trạng Môi Trường Test & Công Cụ Quản Lý

### 3.1. Ma trận Môi trường

| Project | Dev | UAT | Production | Beta (AWS — Migration) |
|---|:-:|:-:|:-:|:-:|
| **CBT** | ✅ Có | ✅ Có *(mới switch domain)* | ✅ Có | ❌ **Chưa có** |
| **CBP, CBE, CWH, CWL, CBY** | ✅ Có | ❌ **Không có** | ✅ Có | ✅ Có *(có Basic Auth)* |

> [!NOTE]
> Phạm vi test trên **Beta (AWS)** gồm: Web Frontend, API, Database, Cache. **Các dịch vụ bên thứ 3 (Thanh toán, Email, SMS) đang bị mock hoặc bỏ ra ngoài** trong lúc test Beta.

### 3.2. Công cụ & Đầu mối nội bộ KD (Chung cho cả 6 dự án)

- **Quản lý task:** Hệ thống **Plane** (dùng chung 1 project của team Titan cho cả 6 site) + **6 file Google Sheet tracking maintenance riêng lẻ** *(vị trí file tổng hợp tính maintenance hiện ghi `[Cần bổ sung]`)*.
- **Đầu mối nội bộ KD:**
  - **Sale / Account:** Joanne, Alissa
  - **Tech Lead:** Du Giang *(phụ trách cả 6 projects)*
  - **DevOps:** Du Giang, Viet Hoang Bui *(phụ trách cả 6 projects)*
- **Trạng thái bảo mật tài liệu:** Toàn bộ thông tin tài khoản/mật khẩu môi trường trong file PDF bàn giao cần được **gỡ bỏ khỏi tài liệu text và chuyển ngay sang Password Manager của công ty** theo đúng quy định tại Mục 5 của tài liệu.

---

*Phân tích bởi Antigravity AI | Kyanon Digital — Iris Maintenance Service Process*

