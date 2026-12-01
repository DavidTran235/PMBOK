# Báo Cáo Hiện Trạng Dự Án — Chan Brothers Travel (CBT)

> **Người báo cáo:** Project Manager (PM)  
> **Người nhận:** Delivery Manager (DM) & Vice President (VP)  
> **Khách hàng:** Chan Brothers Group (Trọng tâm: CBT & 5 dự án vệ tinh)  
> **Ngày báo cáo:** 30/11/2026  
> **Trạng thái tổng thể:** 🟡 **AMBER** *(Vận hành ổn định ở mức 66.67 MDs/năm, nhưng tồn tại rủi ro phụ thuộc nhân sự khi transfer chưa hoàn tất và cần hành động sớm để nắm bắt 4 cơ hội mở rộng lớn)*

---

## 1. Executive Summary (Tóm Tắt Điều Hành)

- **Chuyển giao (Handover) mới đạt một phần:** Hiện tại mới chỉ transfer **60–70% role QC**; toàn bộ các role còn lại (Dev, Tech Lead, PM/Coordination) vẫn do **team Titan (Delivery)** xử lý. PM đề xuất được **loop vào team nội bộ Delivery trước** để nắm toàn cảnh trước khi tiếp quản hoàn toàn.
- **Vận hành Maintenance ổn định nhưng phân mảnh kênh tiếp nhận:** Tổng effort đạt **66.67 MDs/năm** (trung bình **4–8 MDs/tháng**, thấp điểm **2–3 MDs/tháng**; tháng gần nhất ghi nhận **21 tickets**). Tuy nhiên, yêu cầu đang vào từ nhiều kênh (*Email, WhatsApp, Weekly Meeting*) và trao đổi kỹ thuật phụ thuộc trực tiếp vào **Dũ** (rủi ro Single Point of Failure).
- **Phạm vi thực tế mở rộng ra toàn tập đoàn:** Trong weekly meeting, **Zul** không chỉ hỏi về CBT mà còn trao đổi kỹ thuật cho **5 dự án khác** thuộc Chan Brothers Group (*CWH, CBE, CWL, CBP, GoBeyond Journeys*).
- **Cơ hội tăng trưởng lớn & Stakeholder chiến lược mới:** Xuất hiện **4 cơ hội Pipeline tiềm năng** (*Split Server, Mobile App, Travel Insurance Enhancement, CBE Clinky Membership*) cùng sự tham gia của **Alvin (IT Director)** — người rất quan tâm đến **User Persona (Mobile App)** và **Cơ chế Bảo mật / Bảo vệ dữ liệu (Middleware & KD)**. Account Team đề xuất bố trí **1 PM chuyên trách** để nắm tổng thể cụm dự án CBT và đồng hành làm việc với khách hàng.

---

## 2. Sơ Đồ Toàn Cảnh Hiện Trạng Dự Án (Current State Overview)

```mermaid
flowchart TB
    subgraph CLIENT["🏢 CHAN BROTHERS GROUP (CLIENT SIDE)"]
        direction LR
        ALVIN["👔 Alvin — IT Director\n• Quan tâm: User Persona Mobile App\n• Book meeting: Security & Data Protection\n  cho Middleware & KD"]
        ZUL["🔧 Zul — Technical Advisor\n• Hỏi sâu Technical trong Weekly\n• Cover CBT + 5 dự án vệ tinh"]
        CHANNELS["📥 Kênh tiếp nhận phân mảnh\nEmail | WhatsApp | Weekly Meeting"]
    end

    subgraph OPS["⚙️ VẬN HÀNH HIỆN TẠI (KD INTERNAL)"]
        direction LR
        TITAN["🏗️ Delivery Team — TITAN\n• Đang giữ 100% Dev/Tech/Lead\n• Điểm nghẽn kỹ thuật: Dũ (SPOF)"]
        MTN["🛠️ Maintenance Team\n• Mới nhận 60–70% role QC\n• Đề xuất loop PM vào Delivery trước"]
        METRICS["📊 Khối lượng Maintenance\n• 66.67 MDs / năm\n• 4–8 MDs/tháng (thấp: 2–3 MDs)\n• Tháng gần nhất: 21 tickets"]
    end

    subgraph SCOPE["🌐 PHẠM VI KỸ THUẬT & HỆ SINH THÁI"]
        direction LR
        CBT_CORE["🎯 CBT Core Maintenance\n• Website / CMS (Drupal, FE)\n• Travel Insurance\n• Middleware / API Integration\n• Security Patching"]
        GROUP_PRJ["🔗 5 Dự án vệ tinh (Cross-inquiry)\n• CWH | CBE | CWL\n• CBP | GoBeyond Journeys"]
    end

    subgraph PIPE["🚀 PIPELINE CƠ HỘI MỞ RỘNG (GROWTH)"]
        direction LR
        P1["1. CBT Split Server"]
        P2["2. CBT Mobile App\n(User Persona focus)"]
        P3["3. CBT Travel Insurance\nEnhancement"]
        P4["4. CBE Clinky\nMembership Solution"]
    end

    CHANNELS --> TITAN
    ZUL -->|"Trao đổi kỹ thuật trực tiếp với Dũ"| TITAN
    TITAN -->|"Transfer 60–70% QC"| MTN
    TITAN --- CBT_CORE
    ZUL -.->|"Hỏi thêm trong Weekly"| GROUP_PRJ
    ALVIN -->|"Thúc đẩy & Đánh giá năng lực KD"| PIPE

    classDef clientBox fill:#fff,color:#c0392b,stroke:#e74c3c,stroke-width:2px
    classDef titanBox fill:#444b57,color:#fff,stroke:#8b949e
    classDef mtnBox fill:#2c3e50,color:#fff,stroke:#3498db
    classDef pipeBox fill:#1e8449,color:#fff,stroke:#27ae60
    classDef warnBox fill:#d35400,color:#fff,stroke:#e67e22

    class ALVIN,ZUL clientBox
    class TITAN titanBox
    class MTN,METRICS,CBT_CORE,GROUP_PRJ mtnBox
    class P1,P2,P3,P4 pipeBox
    class CHANNELS warnBox
```

---

## 3. Chi Tiết Hiện Trạng Vận Hành & Chuyển Giao

### 3.1. Tiến độ Chuyển giao (Handover Status)

| Hạng mục / Vai trò | Đơn vị đang phụ trách | Mức độ chuyển giao | Ghi chú hiện trạng |
|---|---|---:|---|
| **QC (Quality Control)** | Maintenance Team & Titan | **60% – 70%** | Đang trong quá trình chuyển giao, chưa hoàn tất 100% |
| **Developer / Tech Lead (Dũ)** | Titan (Delivery Team) | **0%** | Vẫn trực tiếp xử lý kỹ thuật & trả lời Zul trong Weekly |
| **PM / Project Coordination** | Titan (Delivery Team) | **0%** | Đề xuất loop PM mới vào team nội bộ Delivery trước để nắm luồng |
| **CS / Ticketing Control** | Chưa chuẩn hóa tập trung | **Chưa rõ** | Yêu cầu vẫn đi qua nhiều kênh (Email, WhatsApp, Weekly) |

### 3.2. Số Liệu & Phạm Vi Maintenance

| Chỉ số / Hạng mục | Thực tế hiện tại |
|---|---|
| **Tổng effort bảo trì / năm** | **66.67 MDs / năm** *(trung bình ~5.56 MDs/tháng)* |
| **Biên độ hàng tháng** | Bình thường: **4 – 8 MDs/tháng** \| Tháng thấp điểm: **2 – 3 MDs/tháng** |
| **Số lượng ticket tháng gần nhất** | **21 tickets** |
| **Phạm vi kỹ thuật (Technical Scope)** | Website/CMS (Drupal, Frontend), Travel Insurance, Middleware/API Integration, Security Patching |
| **Kênh tiếp nhận yêu cầu** | Email, WhatsApp, Weekly Meeting *(phân mảnh, chưa gom về 1 Ticketing System duy nhất)* |

### 3.3. Cơ Chế Họp Weekly & Mở Rộng Sang Chan Brothers Group

- **Diễn biến Weekly Meeting:** Team cập nhật tiến độ & trạng thái ticket → **Zul** đặt câu hỏi làm rõ kỹ thuật chuyên sâu (*Middleware, API, Drupal, Frontend, application logs, API responses*) và trao đổi **trực tiếp với Dũ**.
- **Phạm vi liên dự án (Cross-project):** Do Zul kiêm vai trò tư vấn & hỗ trợ kỹ thuật cho toàn **Chan Brothers Group**, các câu hỏi trong buổi họp còn mở rộng sang **5 dự án khác**: `CWH`, `CBE`, `CWL`, `CBP`, và `GoBeyond Journeys`.

---

## 4. Phân Tích Rủi Ro & Điểm Nghẽn (Risks & Pain Points)

| STT | Rủi ro / Pain Point | Mức độ | Tác động đến dự án & KD | Giải pháp đề xuất |
|---:|---|:-:|---|---|
| 1 | **Phụ thuộc nặng vào Titan & cá nhân Dũ (SPOF)** | 🔴 High | Chưa có kế hoạch transfer Dev/Tech Lead; nếu Dũ bận hoặc chuyển dự án, chất lượng phản hồi với Zul sẽ đứt gãy ngay lập tức. | Lập lộ trình **Knowledge Transfer (KT) & Shadowing** chính thức theo quy trình Iris (Phase 1–3) với timeline và tài liệu bàn giao rõ ràng. |
| 2 | **Buổi họp Security & Data Protection với Alvin (IT Director)** | 🔴 High | Alvin là người quyết định ngân sách cho 4 cơ hội mới. Nếu KD không chuẩn bị kỹ tài liệu kiến trúc bảo mật (cả KD & Middleware), có thể ảnh hưởng trực tiếp đến uy tín và tỷ lệ chốt Pipeline. | Phối hợp **Tech Lead (Dũ) + Solution Architect/Security** chuẩn bị trước slide kiến trúc bảo mật, luồng dữ liệu & cơ chế bảo vệ dữ liệu người dùng trước buổi họp. |
| 3 | **Phân mảnh kênh tiếp nhận (Email, WhatsApp, Weekly)** | 🟠 Medium | Dễ sót yêu cầu, khó đo lường SLA thực tế, không minh bạch effort (đặc biệt khi tháng có tới 21 tickets). | Từng bước chuẩn hóa về **1 cổng Ticketing System (Single Source of Truth)**; mọi yêu cầu từ WhatsApp/Weekly đều phải được log ticket. |
| 4 | **Scope Creep từ 5 dự án vệ tinh (CWH, CBE, CWL, CBP, GoBeyond)** | 🟠 Medium | Effort tư vấn kỹ thuật của Dũ/team cho 5 dự án ngoài CBT không được ghi nhận hoặc tính phí riêng, làm bào mòn biên lợi nhuận gói 66.67 MDs/năm. | PM theo dõi và tách riêng log effort hỗ trợ các dự án ngoài CBT để làm dữ liệu cho Account trao đổi mở rộng gói dịch vụ. |
| 5 | **Thiếu đầu mối PM tổng thể cho toàn bộ cụm CBT** | 🟠 Medium | Giao tiếp bị phân tán giữa Account, Delivery (Titan) và Maintenance; khó kết nối từ bài toán vận hành sang đề xuất bán hàng cho 4 pipeline mới. | Phê duyệt bố trí **1 PM chuyên trách** cho cụm CBT: giai đoạn đầu loop vào Delivery Team để nắm vận hành, sau đó làm đầu mối quản trị tổng thể. |

---

## 5. Cơ Hội Kinh Doanh (Pipeline) & Chiến Lược Stakeholder

### 5.1. Danh Mục Cơ Hội Tiềm Năng (Pipeline)

| STT | Cơ hội (Pipeline) | Điểm cần lưu ý từ khách hàng | Vai trò hỗ trợ của PM |
|---:|---|---|---|
| 1 | **CBT Split Server** | Liên quan mật thiết đến hạ tầng, hiệu năng và bảo mật hệ thống hiện tại. | Phối hợp Tech/Infra nắm hiện trạng server & rủi ro migration. |
| 2 | **CBT Mobile App** | **Alvin (IT Director)** rất quan tâm đến **User Persona** trong thiết kế UI/UX. | Kết nối BA/UX chuẩn bị tư duy User Persona & tích hợp API/Middleware. |
| 3 | **CBT Travel Insurance Enhancement** | Xây dựng trực tiếp trên module Travel Insurance đang bảo trì. | Tận dụng hiểu biết từ các ticket maintenance hiện tại để tư vấn giải pháp sát thực tế. |
| 4 | **CBE Clinky Membership Solution** | Dự án mở rộng sang thương hiệu **CBE** (1 trong 5 dự án vệ tinh Zul đang phụ trách). | Nắm trước bối cảnh CBE qua các buổi weekly với Zul để hỗ trợ Pre-sales. |

### 5.2. Hồ Sơ Key Stakeholders Phía Khách Hàng

- **Alvin — IT Director (Decision Maker):** Tư duy chiến lược, chú trọng cả **Trải nghiệm người dùng (User Persona)** lẫn **Chiều sâu kỹ thuật & Bảo mật (Security / Data Protection)**. Đây là stakeholder then chốt cần tạo dựng niềm tin ngay từ buổi họp bảo mật sắp tới.
- **Zul — Technical Advisor (Key Influencer):** Nắm sâu kỹ thuật trên toàn bộ hệ sinh thái Chan Brothers Group (CBT + 5 dự án vệ tinh), làm việc sát với team kỹ thuật KD hàng tuần. Cần duy trì sự tin tưởng về mặt kỹ thuật đồng thời từng bước chuẩn hóa quy trình giao tiếp qua PM/Ticket.

---

## 6. Kế Hoạch Hành Động & Đề Xuất Cần DM / VP Phê Duyệt

### 6.1. Lộ Trình Hành Động Đề Xuất Của PM

```mermaid
flowchart LR
    W1["📌 Giai đoạn 1 (Tuần 1–2)\nOnboard & Chuẩn bị họp Alvin\n• Loop vào team nội bộ Titan\n• Tham gia Weekly quan sát\n• Chuẩn bị tài liệu Security\n  & Data Protection cho Alvin"]
    W2["📌 Giai đoạn 2 (Tuần 3–4)\nChuẩn hóa vận hành & Transfer\n• Chốt lộ trình chuyển giao\n  30–40% QC còn lại & Dev/Tech\n• Gom kênh Email/WhatsApp\n  về Ticketing System\n• Tách log effort 5 dự án vệ tinh"]
    W3["📌 Giai đoạn 3 (Tháng 2+)\nQuản trị tổng thể & Mở rộng\n• Làm đầu mối PM cho cụm CBT\n• Đồng hành Account & Pre-sales\n  chốt 4 cơ hội Pipeline\n• Báo cáo KPI/Effort định kỳ"]

    W1 --> W2 --> W3

    classDef step fill:#2c3e50,color:#fff,stroke:#3498db,stroke-width:2px
    class W1,W2,W3 step
```

### 6.2. Các Nội Dung Cần Xin Ý Kiến / Phê Duyệt Từ DM & VP

1. **Phê duyệt phạm vi & lộ trình tiếp quản của PM:** Đồng ý cho PM **loop vào team nội bộ Delivery (Titan) ngay trong tuần này** để nắm bối cảnh trước khi chính thức nhận đầu mối làm việc với khách hàng cho toàn bộ nhóm dự án CBT.
2. **Chốt kế hoạch chuyển giao dứt điểm từ Titan:** Xác nhận timeline hoàn tất **30–40% role QC còn lại** và định hướng chuyển giao (hoặc cơ chế phối hợp L3) đối với các role kỹ thuật (đặc biệt là giảm phụ thuộc vào **Dũ**).
3. **Hỗ trợ nguồn lực cho buổi họp Security với Alvin (IT Director):** Phân bổ thêm **Solution Architect / Security Specialist** (nếu cần) phối hợp cùng Dũ và PM chuẩn bị tài liệu cơ chế bảo mật cho cả **Middleware và KD**.
4. **Định hướng thương mại cho 5 dự án vệ tinh & 4 cơ hội Pipeline:** Thống nhất với Account Team ranh giới hỗ trợ miễn phí trong weekly cho `CWH, CBE, CWL, CBP, GoBeyond Journeys` và cơ chế phối hợp PM – Account – Pre-sales để theo sát 4 cơ hội mới.

---

*Báo cáo chuẩn bị bởi Project Manager — Kyanon Digital | Chan Brothers Travel (CBT) Account*

