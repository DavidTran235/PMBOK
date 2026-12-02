# Bảng Câu Hỏi Khai Thác Pain Point & Làm Rõ Hiện Trạng Dự Án — Iris Maintenance Service

> **Nguồn phân tích:** `Iris _ Maintenance Service Process.pptx` (27 slides) & `CBx _ Transfer _ Document.docx.pdf` (11 trang — v1.0)  
> **Khung tham chiếu:** PMBOK Guide (Scope, Schedule, Cost, Quality, Resource, Communications, Risk, Procurement, Stakeholder, Integration)  
> **Vai trò thực hiện:** Project Manager (PM)  
> **Ngày cập nhật:** 01/12/2026

---

## 1. Bối Cảnh & Mục Tiêu

Tài liệu PPTX cung cấp quy trình tổng thể gồm **2 phần lớn (6 module)**:
1. **External Process:** Initial Level Support (Slide 4) & Escalation Process (Slide 6)
2. **Internal Process:** Handover 3 Phases & 8 tài liệu bàn giao (Slide 8–14) & L3 Support cho Bug / Change Request (Slide 16–17)
3. **SLA:** Standard Maintenance SLA (Slide 19–20) & 24/7 Maintenance SLA + Shift Handover 6 bước (Slide 22–26)

Bộ câu hỏi dưới đây giúp PM **khai thác các điểm mù (gaps), mâu thuẫn trong quy trình, rủi ro vận hành (pain points)** và nắm rõ **bức tranh thực tế hiện tại** của dự án Iris trước khi tiếp quản/điều hành.

### Quy ước Trạng thái (Status)
- `Pending` — Chưa hỏi / chờ phiên làm việc với người phụ trách
- `In Progress` — Đã gửi câu hỏi, đang chờ phản hồi / làm rõ thêm
- `Blocked` — Đang vướng quyết định từ cấp trên / khách hàng
- `Done` — Đã có câu trả lời và chốt phương án xử lý

---

## 2. Tóm Tắt Các Red Flags / Pain Points Nổi Bật Phát Hiện Trong Slide

> [!WARNING]
> Một số điểm mâu thuẫn và lỗ hổng quy trình cần ưu tiên làm rõ ngay:
> 1. **Công thức SLA L3 bị xung đột (Slide 16):** Yêu cầu Delivery Team đưa timeline `< SLA - 4h * Priority`. Nếu áp dụng cho gói 24/7 (P1 = 1–4h) thì `4h - 4*1 = 0h` → **không khả thi**.
> 2. **Thiếu mốc thời gian tự động Escalate (Slide 6):** Quy trình leo thang 3 tầng chỉ kích hoạt khi *Customer tự gửi email*, không có ngưỡng thời gian/SLA cảnh báo nội bộ trước khi khách hàng bức xúc.
> 3. **Không rõ dự án đang chạy gói Standard hay 24/7 (Slide 20 vs 22):** Slide đưa cả 2 bộ SLA rất khác nhau về thời gian phản hồi và nhân sự trực ca.
> 4. **Lỗ hổng Back-to-Back SLA với Vendor (Slide 4):** KD có chuyển task sang Vendor nhưng không có cơ chế tạm dừng SLA hay ràng buộc SLA ngược với Vendor.
> 5. **Rủi ro thiếu người Delivery cho L3 (Slide 16–17):** Sau khi handover xong (Phase 3), Delivery Team phải phản hồi timeline L3 trong vòng **1 giờ** — thực tế team Delivery thường đã chuyển sang dự án khác.
> 6. **Chưa có quy trình Rollback & Auto-Close Ticket (Slide 4, 6):** Thiếu kịch bản khôi phục khi deploy PROD lỗi và thiếu cơ chế tự đóng ticket nếu Client không phản hồi UAT/PROD.

> [!CAUTION]
> **Red Flags / Pain Points nghiêm trọng phát hiện thêm từ tài liệu thực tế `CBx _ Transfer _ Document.docx.pdf`:**
> 7. **Lộ mật khẩu Production dạng plaintext trong tài liệu bàn giao (Trang 5–8):** Dù Mục 5 ghi cấm lưu mật khẩu trong tài liệu, toàn bộ mật khẩu Admin CMS Production của cả 6 website + Basic Auth + dùng chung mật khẩu admin Dev đang bị ghi công khai — **rủi ro cực lớn** khi IT Director (Alvin) đang kiểm tra Security & Data Protection (`CMSP-1843`).
> 8. **5/6 Website KHÔNG CÓ môi trường UAT (Trang 5–6):** Chỉ CBT có UAT; `CBP, CBE, CWH, CWL, CBY` chỉ có Dev → Production (+ Beta tạm cho Migration), **đi ngược quy trình chuẩn 2 lớp UAT → PROD của Iris**.
> 9. **Single Point of Failure cực đoan vào Tech Lead Du Giang (Trang 9–10):** Du Giang một mình gánh vai trò **Tech Lead kiêm DevOps cho cả 6 projects** với lịch deploy kín từ Thứ 2 đến Thứ 5 hàng tuần.
> 10. **Bàn giao chưa hoàn tất & thiếu phê duyệt (Trang 1, 4, 6, 9):** Tài liệu bàn giao QC chưa có người ký `Approved By`, còn nhiều mục `[Cần bổ sung]` (vị trí file tính maintenance, trạng thái cutover AWS từng site), và **0/8 ô Checklist bàn giao** được tick xác nhận.
> 11. **Rủi ro Migration Server AWS & Mock dịch vụ thanh toán (Trang 3–8):** CBT (công ty cha, có cổng thanh toán Red Dot & PayNow) vẫn **chưa có Beta AWS**; các site trên Beta lại **mock/bỏ qua thanh toán, email, SMS** nên tiềm ẩn lỗi nghiêm trọng khi cutover lên Production thật.
> 12. **Phân mảnh công cụ & tồn đọng Sign-off (Trang 4, 8–9):** Phải cập nhật song song **Plane** (chung 1 project cho 6 site) + **6 file Google Sheet riêng** + **Email/WhatsApp/Viber**; ngoài ra CBY đã Go-live nhưng vẫn chưa chốt file Sign-off, CWH đang treo Sign-off Cruise Travel Style.

---

## 3. Bảng Tổng Hợp Câu Hỏi & Pain Points (Theo PMBOK)

| STT | Title | Phạm vi | Câu hỏi | Trạng thái | Assign |
|---:|---|---|---|---|---|
| 1 | **Gói dịch vụ & Hợp đồng hiện tại** | Integration & Scope *(Slide 19–26)* | Dự án Iris hiện đang ký hợp đồng theo gói **Standard Maintenance** (giờ hành chính) hay **24/7 Maintenance**? Thời hạn hợp đồng, ngày bắt đầu/kết thúc và phạm vi các module/hệ thống thuộc diện bảo trì là gì? | `Pending` | Account Manager / Sales |
| 2 | **Hiện trạng giai đoạn Handover** | Integration & Transition *(Slide 8–11)* | Hiện tại dự án đang ở giai đoạn nào của lộ trình Handover (Phase 1, 2 hay đã sang Phase 3 vận hành độc lập)? Có hạng mục bàn giao nào đang bị trễ hoặc còn tồn đọng (snagging issues) không? | `Pending` | Delivery PM & Maintenance Lead |
| 3 | **Chất lượng & Độ đầy đủ 8 tài liệu Handover** | Integration & Quality *(Slide 13–14)* | Trong danh sách **8 tài liệu Handover** và **3 tài liệu L1**, tài liệu nào đã có, tài liệu nào thiếu hoặc đã lỗi thời so với code PROD hiện tại? Tiêu chí nghiệm thu (Sign-off Criteria) để Maintenance Team chính thức nhận bàn giao là gì? | `Pending` | Delivery PM & Tech Lead |
| 4 | **Ranh giới Bug vs. Change Request (CR)** | Scope & Change Control *(Slide 16–17)* | Tiêu chí phân định rõ ràng giữa **Bug** (thuộc gói bảo trì) và **Change Request** (tính phí riêng) là gì? Khi Khách hàng không đồng ý phân loại CR của Maintenance Team, ai là người có thẩm quyền cuối cùng (CCB) để chốt và quy trình báo giá/duyệt PO diễn ra trước hay sau khi chuyển sang Delivery Team? | `Pending` | Account Manager & Service Leader |
| 5 | **Hạng mục loại trừ (Out-of-Scope)** | Scope Management *(Slide 4, 19)* | Những trường hợp nào nằm ngoài phạm vi bảo trì của KD (VD: lỗi hạ tầng Client, lỗi API bên thứ 3, lỗi do user nhập sai dữ liệu, tấn công bảo mật)? Có được ghi rõ trong hợp đồng để tránh tranh chấp không? | `Pending` | Account Manager & Legal/PM |
| 6 | **Quy tắc tạm dừng đồng hồ SLA (SLA Clock Pause)** | Schedule & SLA *(Slide 4, 20, 22)* | Đồng hồ SLA có được **tạm dừng (pause)** khi ticket đang ở trạng thái *chờ Client làm rõ (Clarify)*, *chờ Client verify UAT/PROD*, hoặc *chờ Vendor xử lý* không? Nếu không pause, làm sao tránh việc KD bị tính vi phạm SLA do chậm trễ từ phía Client/Vendor? | `Pending` | Service Leader & Account Manager |
| 7 | **Mâu thuẫn công thức SLA cho L3 Support** | Schedule & SLA *(Slide 16)* | Slide 16 ghi: Delivery Team phải gửi timeline trong **1 giờ** và nhỏ hơn `SLA - 4h * Priority`. Công thức này bị âm/bằng 0 nếu áp dụng cho gói 24/7 (P1: 1–4h). Công thức tính thời gian cam kết thực tế giữa Maintenance Team và Delivery Team hiện nay đang áp dụng như thế nào? | `Pending` | Service Leader & Delivery PM |
| 8 | **Ngưỡng kích hoạt Escalation nội bộ** | Schedule & Escalation *(Slide 6)* | Quy trình Escalation hiện chỉ chạy khi *Customer tự gửi email khiếu nại*. Có ngưỡng **tự động cảnh báo/escalate nội bộ** (VD: đã dùng 70% thời gian SLA hoặc ticket chưa có hướng xử lý sau X giờ) để Service Leader / Director chủ động can thiệp trước khi khách hàng phàn nàn không? | `Pending` | Service Leader & CS Lead |
| 9 | **SLA phản hồi cho Tầng 2 & Tầng 3 Escalation** | Schedule & Escalation *(Slide 6)* | Khi ticket bị escalate lên Tầng 2 (Service/Tech Leader) và Tầng 3 (Service Director/AM), thời gian cam kết phản hồi khách hàng và xử lý ở mỗi tầng là bao lâu? | `Pending` | Service Director & Service Leader |
| 10 | **Chính sách Auto-Close Ticket** | Quality & Acceptance *(Slide 4, 6)* | Ticket chỉ được đóng khi `Customer Satisfaction = Yes`. Thực tế nếu Client chậm hoặc quên phản hồi kết quả UAT/PROD trong nhiều ngày thì xử lý thế nào? Có điều khoản **tự động đóng ticket (Auto-close)** sau X ngày làm việc không? | `Pending` | CS Lead & Client PO |
| 11 | **Kế hoạch Rollback & Emergency Hotfix** | Quality & Release *(Slide 4, 23)* | Quy trình hiện tại bắt buộc đi qua UAT → PROD. Khi xảy ra sự cố **P1 nghiêm trọng lúc nửa đêm (Shift 3)**, có cơ chế **Emergency Hotfix** bỏ qua UAT không và ai có quyền phê duyệt? Nếu gói PROD Release gây lỗi hệ thống, quy trình **Rollback** mất bao lâu và ai chịu trách nhiệm thực hiện? | `Pending` | Tech Lead & Infra/DevOps Lead |
| 12 | **Kiểm soát vòng lặp UAT Fail & Chất lượng Fix** | Quality Management *(Slide 4)* | Khi UAT bị `Fail` và quay ngược lại Support Team, dự án có theo dõi tỷ lệ **Reopen Rate / Defect Escape Rate** không? Hiện tại tỷ lệ ticket bị trả lại ở UAT hoặc phát sinh lỗi mới sau khi fix (regression) có đang là pain point không? | `Pending` | QC Lead & Maintenance Lead |
| 13 | **Chuẩn hóa vai trò & Ma trận RACI** | Resource Management *(Slide 4, 6, 16, 23)* | Tài liệu dùng nhiều tên gọi khác nhau (*Tech/Business Supporter, Customer Service, Support Team, In-house Support Team, Maintenance Team*). Thực tế các vai trò này là cùng 1 đội hay nhiều đội tách biệt? Đã có **bảng RACI** rõ ràng phân định ai là R/A/C/I cho từng bước chưa? | `Pending` | Service Leader & PM |
| 14 | **Năng lực nhân sự thực tế & Chính sách trực ca 24/7** | Resource Management *(Slide 23)* | Nếu áp dụng 24/7 (Shift 1: 5–8 người; Shift 2 & 3: 2–3 người on-call), quân số thực tế hiện tại của dự án Iris có đủ để xoay ca mà không gây quá tải/burnout không? Chính sách phụ cấp trực ca, nghỉ bù (CTO) và nhân sự dự phòng (backup) khi người trực ốm/không bắt máy là gì? | `Pending` | Maintenance Lead & HR/Resource Mgr |
| 15 | **Cam kết nguồn lực Delivery Team cho L3** | Resource Management *(Slide 11, 16–17)* | Sau khi kết thúc bàn giao, các thành viên Delivery Team (Dev/PM) có còn được giữ **allocation/retainer** cho Iris để đáp ứng cam kết phản hồi L3 trong **1 giờ** không, hay họ đã chuyển sang dự án khác? Nếu họ bận dự án mới, mức độ ưu tiên giữa dự án mới và L3 Iris được quyết định thế nào? | `Pending` | Delivery PM & Delivery Director |
| 16 | **Thống nhất công cụ & Tránh phân mảnh thông tin** | Communications *(Slide 6, 16, 22, 25–26)* | Thông tin hiện đi qua quá nhiều kênh: *Ticketing System (Jira?), Email, Chat/Slack, Hotline, Google Meet, Google Drive*. Hệ thống nào là **Single Source of Truth**? Làm sao đảm bảo mọi trao đổi qua Hotline/Chat/Email đều được log đầy đủ vào Ticket để không thất thoát dữ liệu khi bàn giao ca? | `Pending` | CS Lead & Maintenance Lead |
| 17 | **Kiểm soát rủi ro trao đổi trực tiếp giữa Delivery PM & Client** | Communications *(Slide 16–17)* | Trong quy trình L3, *Delivery PM làm việc trực tiếp với Customer* trong khi *CS theo dõi và đàm phán SLA*. Quy định phối hợp như thế nào để tránh tình trạng Delivery PM và CS đưa ra **2 timeline hoặc 2 cam kết trái ngược** cho khách hàng? | `Pending` | Delivery PM & CS Lead |
| 18 | **Hệ thống báo cáo & Chỉ số KPI vận hành** | Communications & Monitoring *(Slide 22, 26)* | Báo cáo định kỳ (tuần/tháng/quý) hiện gồm những chỉ số KPI nào (MTTA, MTTR, % SLA Compliance, Backlog Aging, CSAT)? Ai chịu trách nhiệm lập báo cáo và tần suất họp review SLA với khách hàng hiện tại có đang duy trì đều đặn không? | `Pending` | Service Leader & CS Lead |
| 19 | **Danh sách Stakeholder & Đầu mối liên hệ** | Stakeholder Management *(Slide 4, 6, 14)* | Đã có **Stakeholder Register** đầy đủ gồm đầu mối phía Client (PO, Business, Infra), phía KD (CS, Support, Leader, Director, AM) và phía Vendor chưa? Có Stakeholder nào phía Client đang khó tính hoặc có kỳ vọng chưa đồng nhất về dịch vụ bảo trì không? | `Pending` | Account Manager & Client PO |
| 20 | **Bảo mật, Phân quyền & Dữ liệu nhạy cảm** | Risk & Security *(Slide 9, 12, 14)* | Quy trình quản lý tài khoản truy cập môi trường UAT/PROD, dữ liệu nhạy cảm (PII) và thu hồi quyền (offboarding) được kiểm soát thế nào — đặc biệt khi có **Vendor bên ngoài** và nhân sự **On-call** tham gia? Hạng mục "Database Tidying up" (Slide 9) đã được kiểm tra bảo mật chưa? | `Pending` | Tech Lead & InfoSec/DevOps |
| 21 | **Rủi ro Single Point of Failure (SPOF)** | Risk Management *(Slide 16, 23)* | Hệ thống Iris hiện có module/tính năng lõi nào mà chỉ 1–2 người (bên Delivery hoặc Vendor) nắm rõ không? Nếu sự cố P1 xảy ra đúng lúc người đó nghỉ phép hoặc ngoài giờ, phương án dự phòng là gì? | `Pending` | Tech Lead & Delivery PM |
| 22 | **Xử lý bế tắc ở Tầng 3 Escalation** | Risk & Governance *(Slide 6)* | Ở Tầng 3 (Service Director / Account Manager), sơ đồ chỉ có nhánh `Yes → Close Ticket`, không có nhánh `No`. Nếu tranh chấp về chất lượng dịch vụ hoặc lỗi hệ thống vẫn chưa đạt đồng thuận ở cấp Director, cơ chế giải quyết tranh chấp theo hợp đồng (VD: Service Credit, chấm dứt/điều chỉnh phạm vi) là gì? | `Pending` | Service Director & Account Manager |
| 23 | **Phạm vi & Back-to-Back SLA với Vendor** | Procurement Management *(Slide 4)* | Vendor cụ thể trong dự án Iris là đơn vị nào, phụ trách hạng mục gì? KD có ký **Back-to-Back SLA** tương xứng với SLA mà KD cam kết với Client không? Nếu Vendor trễ hạn dẫn đến KD vi phạm SLA với Client, trách nhiệm và chi phí phạt được phân bổ ra sao? | `Pending` | Account Manager & Vendor Manager |
| 24 | **Cơ chế tính phí, Hạn mức Effort & Phạt SLA** | Cost & Commercial *(Slide 17, 20, 22)* | Hợp đồng bảo trì tính theo gói cố định (Fixed Monthly Retainer) hay có hạn mức man-day/giờ mỗi tháng (Ticket/CR quota)? Effort của Delivery Team khi hỗ trợ L3 Bug/CR được hạch toán nội bộ (P&L) vào ngân sách Maintenance hay dự án gốc? Hợp đồng có điều khoản **phạt tiền / Service Credit** khi vi phạm SLA không? | `Pending` | Account Manager & Finance/PMO |
| 25 | **Tình trạng Backlog & Nợ kỹ thuật (Tech Debt) hiện tại** | Integration & Risk *(Toàn bộ dự án)* | Hiện tại dự án đang có bao nhiêu ticket tồn đọng (Backlog) theo từng mức P1–P4? Những lỗi lặp đi lặp lại (recurring incidents) hoặc điểm yếu về hiệu năng/kiến trúc nào đang gây tốn nhiều effort bảo trì nhất cho team? | `Pending` | Maintenance Lead & Tech Lead |
| 26 | **🚨 Rò rỉ mật khẩu Production & Tuân thủ bảo mật (`CMSP-1843`)** | Risk & Security *(CBx Doc — Trang 5–8)* | Tài liệu `CBx Transfer Document` đang chứa **plaintext toàn bộ mật khẩu Admin CMS Production của 6 website** và dùng chung mật khẩu Dev, trái với quy định ở Mục 5. Khi nào sẽ **thu hồi/xóa file chứa mật khẩu, chuyển sang Password Manager và đổi (rotate) toàn bộ mật khẩu Production** trước buổi họp Security & `CMSP-1843` với Alvin (IT Director)? | `Pending` | Tech Lead (Du Giang) & InfoSec/DevOps |
| 27 | **5/6 Website thiếu môi trường UAT** | Quality & Environment *(CBx Doc — Trang 5–6)* | Hiện chỉ có CBT có UAT; 5 site (`CBP, CBE, CWH, CWL, CBY`) **không có môi trường UAT** (chỉ có Dev → PROD và Beta tạm). Làm sao đảm bảo quy trình chuẩn 2 lớp `UAT → PROD` của Iris? Khách hàng CBE đang thực hiện UAT MICE Landing Page trên môi trường nào, và có kế hoạch giữ lại Beta làm Staging/UAT sau khi migration AWS xong không? | `Pending` | Tech Lead (Du Giang) & QC Lead |
| 28 | **Quá tải & SPOF vào Tech Lead Du Giang (6 projects + DevOps)** | Resource & Risk *(CBx Doc — Trang 9–10)* | Hiện **Du Giang** đang gánh vai trò **Tech Lead kiêm DevOps cho cả 6 websites** (`CBT, CBP, CBE, CWH, CWL, CBY`) với lịch deploy dày đặc từ Thứ 2 đến Thứ 5. Mức độ quá tải hiện tại ra sao? Có kế hoạch bổ sung backup Tech Lead / chuyển giao dần sang Maintenance Team không? | `Pending` | Delivery Manager & Tech Lead (Du Giang) |
| 29 | **Hoàn tất Checklist bàn giao QC (0/8) & Phê duyệt chính thức** | Integration & Transition *(CBx Doc — Trang 1, 9)* | Tài liệu bàn giao từ **Nhu Dang → Moi Truong Thi Cam** (ngày 10/11/2026) hiện vẫn **trống cột `Approved By`** và **0/8 mục Checklist bàn giao** được tick. Tiến độ thực tế đã đạt bao nhiêu % (so với ước tính 60–70%), còn vướng hạng mục nào để hai bên ký xác nhận hoàn tất? | `Pending` | Nhu Dang, Moi Truong & QC Lead |
| 30 | **Lộ trình Beta AWS & Cutover Plan cho CBx Migration Server** | Schedule & Release *(CBx Doc — Trang 3–8)* | Vì sao **CBT** (Priority Cao nhất) vẫn **chưa có môi trường Beta trên AWS**? Kế hoạch hoàn thành Performance Test cho 4 site (`CBE, CBP, CWH, CWL`), lịch **Cutover Production từ CloudMile sang AWS** cho từng site (hiện ghi `[Cần bổ sung]`) và phương án Rollback khi cutover lỗi là gì? | `Pending` | DevOps (Du Giang, Viet Hoang Bui) & Tai Chang |
| 31 | **Rủi ro Mock dịch vụ bên thứ 3 trên môi trường Beta** | Quality & Integration *(CBx Doc — Trang 6)* | Khi test trên Beta AWS, các dịch vụ **Thanh toán (Red Dot, PayNow), Email và SMS bị mock hoặc bỏ ra ngoài**. Team sẽ kiểm thử tích hợp thực tế (End-to-End Payment/Email/SMS) ở bước nào trước khi cutover Production để không làm gián đoạn giao dịch đặt tour của CBT? | `Pending` | Tech Lead (Du Giang) & QC (Moi Truong) |
| 32 | **Chuẩn hóa Tracking: Plane chung + 6 file Sheet + Đa kênh chat** | Communications & Tools *(CBx Doc — Trang 4, 8–9)* | Team đang phải cập nhật đồng thời **Plane** (dùng chung 1 project cho 6 site), **6 file Google Sheet tracking maintenance riêng**, và check hàng ngày qua **Email, WhatsApp** (và **Viber** cho NOVA 50+). Vị trí file tổng hợp tính maintenance (`[Cần bổ sung]`) ở đâu? Có thể gộp quy trình về 1 công cụ duy nhất (Plane) để tránh sót ticket và giảm thao tác thủ công không? | `Pending` | Maintenance Lead, QC & PM |
| 33 | **Cơ chế phối hợp & SLA với bên thứ 3 — Psibertech (AppyFlo)** | Procurement & Integration *(CBx Doc — Trang 3–4)* | 4/6 website (`CBT, CWH, CWL, CBY`) đều tích hợp với **Psibertech team (AppyFlo)**. Khi phát sinh lỗi liên quan đến API/Middleware AppyFlo (VD: `TAM Issue – Child Turning Adult During Tour unable to capture DOB`), ai là đầu mối làm việc với Psibertech và có cam kết SLA phối hợp giữa 2 bên không? | `Pending` | Tech Lead (Du Giang) & Account (Joanne, Alissa) |
| 34 | **Tồn đọng Sign-off sau Go-live / Enhancement (CBY, CWH, CBE)** | Scope & Closing *(CBx Doc — Trang 4, 8–9)* | Cần làm rõ trạng thái chốt nghiệm thu các hạng mục quá hạn/đang treo: (1) **CBY** đã Go-live nhưng chưa xong file Sign-off với Joanne; (2) **CWH Cruise Travel Style** đang chờ KH update status Sign-off; (3) **CBE MICE Landing Page** (dự kiến release 16/11/2026) đã release PROD và chốt nghiệm thu chưa? | `Pending` | Sale/Account (Joanne, Alissa) & QC |
| 35 | **Phạm vi dự án NOVA 50+ & Tác động tới nguồn lực nhóm CBx** | Scope & Resource *(CBx Doc — Trang 4)* | Tài liệu có nhắc đến dự án **NOVA 50+** (đang development, liên lạc qua Email và Viber) trong mục kênh feedback của nhóm CBx. NOVA 50+ có nằm trong phạm vi quản lý của PM/QC phụ trách cụm CBT không, và đang dùng chung nguồn lực với team bảo trì CBx như thế nào? | `Pending` | Delivery Manager & Account (Joanne, Alissa) |

---

## 4. Đề Xuất Lộ Trình Khai Thác (Action Plan cho PM)

Để không làm loãng thông tin và tối ưu thời gian các bên, PM nên chia thành **3 đợt làm việc (Waves)**:

1. **Wave 1 — Nội bộ thương mại & quản trị (Account Manager — Joanne/Alissa, Service Director, Delivery Manager):**
   - Chốt trước các câu `1, 2, 4, 5, 6, 15, 22, 23, 24, 28, 33, 34, 35` (Hợp đồng, Gói SLA Standard vs 24/7, Ngân sách, Psibertech/Vendor, Nguồn lực Delivery & Du Giang, Sign-off tồn đọng CBY/CWH/CBE, phạm vi NOVA 50+).
2. **Wave 2 — Nội bộ vận hành kỹ thuật (Tech Lead Du Giang, DevOps Viet Hoang Bui, QC Nhu Dang/Moi Truong, Service/Maintenance Lead):**
   - **Ưu tiên khẩn cấp câu `26`** (Xử lý rò rỉ mật khẩu Production & chuẩn bị `CMSP-1843` trước buổi họp với Alvin).
   - Chốt tiếp các câu `3, 7, 8, 9, 11, 12, 13, 14, 16, 17, 18, 20, 21, 25, 27, 29, 30, 31, 32` (Thiếu UAT 5 site, Migration AWS & CBT Beta, Mock thanh toán, Checklist bàn giao 0/8, chuẩn hóa Plane vs 6 file Sheet).
3. **Wave 3 — Đồng bộ với Khách hàng (Alvin, Zul, Wendy, Tai Chang, các đầu mối site vệ tinh):**
   - Chốt các câu `6, 10, 18, 19, 30` (SLA Clock Pause, Auto-close policy, Báo cáo KPI định kỳ, Cutover AWS từng site, Danh sách liên hệ & Escalation).

---

*Tài liệu phục vụ công tác PM Discovery & Risk Assessment — Kyanon Digital (Iris Maintenance Project)*

