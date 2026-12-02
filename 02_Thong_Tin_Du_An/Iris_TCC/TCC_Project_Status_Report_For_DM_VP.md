# Báo Cáo Phân Tích Hiện Trạng & Kế Hoạch Tiếp Quản — Dự Án TCC

> **Người báo cáo:** Tan Tran (Project Manager — Dự kiến tiếp quản)  
> **Người nhận:** Delivery Manager (DM), Vice President (VP) & Management Team  
> **Khách hàng:** TCC (Đội ChMS & Đội App) | **Đối tác hạ tầng:** Nova  
> **Ngày báo cáo:** 02/12/2026  
> **Trạng thái chuyển giao:** 🟡 **PRE-HANDOVER (High Sensitivity)** *(Khách hàng gắn bó từ 2019 — 7 năm, dữ liệu ~50,000 thành viên PII, đang chuẩn bị Go Live Drupal 11 sau Giáng sinh 2026 & ký Maintenance 2027)*

---

## 1. Executive Summary (Tóm Tắt Điều Hành)

- **Quy mô tài chính lớn & tăng trưởng ổn định:** Năm 2026 đạt tổng **372.9 MDs**, trong đó **Maintenance & DevOps Support là 140.0 MDs (37.5%)** và **Upgrades/Security (Billable) chiếm 232.9 MDs (62.5%)** — nổi bật nhất là dự án **Upgrade Drupal 11 (172.2 MDs)**. Năm 2027 dự kiến đạt **> 200 MDs** (riêng Maintenance đã tăng từ 120 lên **140 MDs**, cộng thêm 5+ hạng mục upgrade & phát triển module mới `DN/LCE Attendance Taking`).
- **Hệ sinh thái kỹ thuật đa dạng (5 hệ thống):** `ChMS`, `Courses`, `TCC App` (React Native/Xcode), `TCC Web` (Drupal 11), và `Mass Comm` (Node.js/Next.js) — vận hành trên hạ tầng do bên thứ 3 **Nova** quản lý (AKS, Redis Cache, CSI Database/Storage).
- **Rủi ro lớn nhất khi chuyển giao — Giữ vững niềm tin & Tri thức 7 năm (2019–2026):** Hai đội ChMS/App của khách và đội KD gần như không thay đổi nhân sự suốt 7 năm. Khách hàng (đặc biệt là **Jasmine**) hỏi rất kỹ về logic nghiệp vụ, cực kỳ quan tâm **Knowledge Retention** (quy trình, bảo mật **~50k thành viên PII**, lịch sử upgrade, sự cố cũ) và trực tiếp **approve quyền truy cập** cho mọi nhân sự onboard mới.
- **2 điểm phụ thuộc bắt buộc trước khi bàn giao hoàn toàn:** (1) Lead cũ trực tiếp dẫn dắt **Go Live Drupal 11** (sau tháng 12/2026) và (2) Hoàn tất ký **hợp đồng Maintenance 2027 (140 MDs)**. Hiện cần chốt sớm **Resource PM, Dev Drupal/FE/App, QC** để kịp vào giai đoạn Shadowing song song.

---

## 2. Sơ Đồ Toàn Cảnh Hệ Sinh Thái & Vận Hành TCC (Mermaid)

```mermaid
flowchart TB
    subgraph EXT["🏢 CLIENT & INFRA PARTNER"]
        direction LR
        CHMS["👥 Team ChMS\nJasmine (Key DM)\nTammy, Kit Mei"]
        APP["📱 Team App\nJasmine\nElizabeth, Gabriel"]
        NOVA["☁️ Nova (Infra Partner)\nDexter + 3 members\nQuản lý AKS / Cloud / Security"]
    end

    subgraph GOV["🔄 CƠ CHẾ PHỐI HỢP & QUẢN TRỊ"]
        direction LR
        ASANA["📋 ASANA & Email\nQuản lý Ticket Maintenance"]
        WEEKLY["📅 Weekly Meeting\nStatus & Logic phức tạp\n(Jasmine hỏi rất kỹ)"]
        BIWEEK["🌐 Bi-Weekly (3 bên)\nKD / TCC / Nova\nInfra, DevOps, Security, Perf\n(Yêu cầu tiếng Anh tốt)"]
    end

    subgraph KD["⚙️ TEAM KD HIỆN TẠI (Gắn bó từ 2019)"]
        direction LR
        LEAD["👔 Delivery Lead (Cũ)\nLead Go Live Drupal 11\nKý Maintenance 2027\nHọp trực tiếp Jasmine"]
        CHAU["📌 Châu Phạm\nQuản lý toàn bộ Backlog\nDaily Asana/Email & Họp KH"]
        HIEU["💻 Hiếu Phạm (Tech Lead)\nShared với AEON\nTiếng Anh tốt — Họp Bi-Weekly"]
        NHO["🛠️ Anh Nho\nDevOps Ad-hoc\nPhối hợp trực tiếp Hiếu"]
    end

    subgraph SYS["🧩 5 HỆ THỐNG (~50,000 PII MEMBERS)"]
        direction LR
        S1["ChMS & Courses"]
        S2["TCC Web\n(Drupal 11 — 172.2 MDs)"]
        S3["TCC App\n(React Native / Xcode)"]
        S4["Mass Comm\n(Node.js / Next.js)"]
        S5["Infra / Data\n(AKS, CSI DB, Redis)"]
    end

    CHMS & APP --> ASANA & WEEKLY
    CHMS & APP & NOVA --> BIWEEK
    ASANA & WEEKLY --> CHAU & LEAD
    BIWEEK --> HIEU
    HIEU <--> NHO
    KD --- SYS

    classDef client fill:#fff,color:#c0392b,stroke:#e74c3c,stroke-width:2px
    classDef nova fill:#7b2d2d,color:#fff,stroke:#c0392b
    classDef kd fill:#2c3e50,color:#fff,stroke:#3498db
    classDef gov fill:#f39c12,color:#fff,stroke:#e67e22
    classDef sys fill:#1e8449,color:#fff,stroke:#27ae60

    class CHMS,APP client
    class NOVA nova
    class LEAD,CHAU,HIEU,NHO kd
    class ASANA,WEEKLY,BIWEEK gov
    class S1,S2,S3,S4,S5 sys
```

---

## 3. Phân Tích Cơ Cấu Khối Lượng & Ngân Sách (2026 vs. 2027)

### 3.1. Cơ cấu 372.9 MDs năm 2026 (Phân tách Billable vs. Maintenance)

| Nhóm | Mã dự án / Hạng mục | Effort (MDs) | Tỷ trọng | Ghi chú |
|---|---|---:|---:|---|
| **Maintenance** | `TCC018` – Maintenance 2026 (5 hệ thống) | **120.0** | 32.2% | Trung bình 10.0 MDs/tháng |
| **Maintenance** | `TCC016` – DevOps Support 2026 | **20.0** | 5.4% | Hỗ trợ vận hành hạ tầng |
| *Tổng Maintenance* | | ***140.0*** | ***37.5%*** | |
| **Billable / Upgrade** | `TCC017` – Upgrade Drupal 11 | **172.2** | 46.2% | Dự kiến Go Live sau Giáng sinh 2026 |
| **Billable / Security** | Pentest | **21.0** | 5.6% | Kiểm thử bảo mật (~50k PII) |
| **Billable / Upgrade** | `TCC018` – AKS Upgrade Support | **10.5** | 2.8% | Nâng cấp Kubernetes |
| **Billable / Upgrade** | `TCC018` – React Native Upgrade | **10.0** | 2.7% | Nâng cấp TCC App |
| **Billable / Upgrade** | `TCC018` – CSI Redis | **9.6** | 2.6% | Nâng cấp Redis Cache |
| **Billable / Upgrade** | `TCC018` – CSI Storage Migration | **5.6** | 1.5% | Di chuyển lưu trữ CSI |
| **Billable / Upgrade** | `TCC018` – Xcode Upgrade | **4.0** | 1.1% | Nâng cấp build iOS |
| *Tổng Billable* | | ***232.9*** | ***62.5%*** | |
| **TỔNG CỘNG 2026** | | **372.9** | **100.0%** | **Tỷ lệ Billable : Maintenance ≈ 62 : 38** |

### 3.2. Dự phóng Năm 2027 (> 200 MDs — Khả năng thực tế 250–340 MDs)

- **Maintenance 2027 (đang ký):** **140.0 MDs** *(tăng +20 MDs / +16.7% so với 2026)* cho 5 hệ thống.
- **Danh mục Billable / Upgrade / New Module 2027:**
  1. Go Live **Drupal 11** *(đầu Q1/2027 — sau dịp Giáng sinh 2026)*
  2. Upgrade **AKS 1.35 → 1.37**
  3. Upgrade **React Native** (TCC App)
  4. Upgrade **Mass Comm (Node.js / Next.js)**
  5. Các upgrade **Hạ tầng & Security** phát sinh
  6. Các **Enhancement** phát sinh
  7. Phát triển module mới: **DN/LCE Attendance Taking Module**

---

## 4. Phân Tích Rủi Ro & Điểm Nghẽn Chuyển Giao (PMBOK Risk Analysis)

| STT | Rủi ro / Pain Point | Mức độ | Tác động đến dự án & Khách hàng | Giải pháp kiểm soát đề xuất |
|---:|---|:-:|---|---|
| 1 | **Sốc chuyển giao & Mất Tri thức 7 năm (2019–2026)** | 🔴 High | Khách hàng rất nhạy cảm với việc đổi team; nếu team mới không nắm lịch sử nghiệp vụ, sự cố cũ & kiến trúc, Jasmine sẽ mất niềm tin ngay lập tức. | Bắt buộc có **Giai đoạn Shadowing tối thiểu 4–6 tuần** (song song giai đoạn Go Live Drupal 11); xây dựng **Knowledge Base** đầy đủ trước khi team cũ rút. |
| 2 | **Rủi ro Bảo mật dữ liệu ~50,000 thành viên (PII / PDPA)** | 🔴 High | Sai sót khi deploy hoặc lộ lọt quyền truy cập gây hậu quả pháp lý và uy tín nghiêm trọng cho cả TCC và KD. | Thiết lập **Release Checklist & Double Sign-off**; mọi nhân sự mới phải được **Jasmine approve quyền truy cập** trước khi chạm môi trường; cấm dùng dữ liệu PII thật trên Dev/UAT chưa masking. |
| 3 | **Phụ thuộc kép vào Hiếu Phạm (Shared AEON) & Châu Phạm** | 🔴 High | Hiếu đang shared với AEON và là cầu nối tiếng Anh với Nova; Châu nắm toàn bộ backlog & logic nghiệp vụ. Nếu rút gấp sẽ đứt gãy cả kỹ thuật lẫn giao tiếp. | PM mới (`Tan Tran`) shadow trực tiếp **Châu Phạm**; chốt sớm **Drupal Dev / Tech Lead PIC** (`Tam Le Minh`) có năng lực **tiếng Anh tốt** để tiếp quản họp Bi-Weekly với Nova. |
| 4 | **Độ trễ chuyển giao do phụ thuộc Go Live Drupal 11 & Ký 2027** | 🟠 Medium | Nếu Go Live Drupal 11 kéo dài sang Q1/2027, team mới phải xử lý đồng thời lỗi hậu Go Live (hypercare) lẫn các bản upgrade 2027. | Chốt rõ ranh giới trách nhiệm (RACI) giữa **Lead cũ (Go Live Drupal 11)** và **Team Iris mới (Maintenance 2027)** ngay từ tháng 12/2026. |
| 5 | **Đa công nghệ (Drupal 11 + React Native + Node/Next + AKS)** | 🟠 Medium | 1 Dev Drupal không thể bao phủ cả Mobile (React Native/Xcode), Mass Comm (Node/Next) và DevOps (AKS/Redis). | Lên kế hoạch cơ cấu nguồn lực linh hoạt: Core Team (PM + Drupal Dev + QC) + On-demand Pool (React Native, Node/Next, DevOps phối hợp Anh Nho & Nova). |

---

## 5. Lộ Trình Tiếp Quản & Đề Xuất Cần DM / VP Phê Duyệt

### 5.1. Lộ trình Onboarding & Shadowing (3 Giai đoạn)

```mermaid
flowchart LR
    P1["📌 Giai đoạn 1 (T12/2026)\nResource & Access Approval\n• Chốt PM (Tan Tran), Dev Drupal, QC\n• Gửi danh sách nhân sự để Jasmine\n  approve quyền truy cập (Asana/Repo)\n• Thu thập Knowledge Base & Quy trình"]
    P2["📌 Giai đoạn 2 (Cuối T12 – T01/2027)\nShadowing & Drupal 11 Go Live\n• PM shadow Châu Phạm (Weekly/Asana)\n• Dev shadow Hiếu Phạm (Bi-Weekly Nova)\n• Đồng hành giai đoạn Go Live Drupal 11\n  (Lead cũ chủ trì)"]
    P3["📌 Giai đoạn 3 (T02/2027+)\nVận hành Độc lập & Mở rộng\n• Iris tiếp quản chính Maintenance 2027\n  (140 MDs)\n• Lập kế hoạch & báo giá các gói\n  Upgrade + Module DN/LCE (>200 MDs)"]

    P1 --> P2 --> P3

    classDef st fill:#2c3e50,color:#fff,stroke:#3498db,stroke-width:2px
    class P1,P2,P3 st
```

### 5.2. 4 Đề xuất cần phê duyệt ngay
1. **Chốt danh sách Resource chuyển giao:** Xác nhận chính thức PM (`Tan Tran`), **Drupal Dev PIC** (`Tam Le Minh` sắp xếp — yêu cầu tiếng Anh tốt để họp Bi-Weekly với Nova), **QC PIC**, và cơ chế hỗ trợ on-demand cho React Native / Node.js / DevOps.
2. **Thông báo Onboarding sớm cho Jasmine:** Gửi kế hoạch chuyển giao minh bạch (có giai đoạn Shadowing cùng team cũ, cam kết giữ nguyên chất lượng & Knowledge Retention) để Jasmine yên tâm và phê duyệt quyền truy cập.
3. **Thống nhất RACI giai đoạn giao thoa:** Lead cũ chịu trách nhiệm Go Live Drupal 11 & ký hợp đồng Maintenance 2027; Team Iris bắt đầu shadow ngay trong tháng 12 để nhận bàn giao trơn tru.
4. **Tách riêng theo dõi tài chính 2027:** Quản lý độc lập gói **Maintenance 140 MDs** với các gói **Billable (AKS 1.35→1.37, React Native, Mass Comm, DN/LCE Attendance Module)** để tối ưu biên lợi nhuận.

---

*Tài liệu phân tích bởi Project Manager — Kyanon Digital | TCC Account (Iris Transition)*

