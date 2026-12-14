# Annex 7 Analysis: Production Support Services (Nick Scali × Kyanon Digital)

> **Source Document:** [To Delivery Annex_7_Production_Support_Services_Same_Format_Annex6.docx](https://docs.google.com/document/d/1nc209OTo12YOCimGb0YIBaDxu37Fqiyq/edit)  
> **Master Agreement:** Master Service Contract for Software Development and IT Technical Support (dated 20 April 2026)  
> **Contracting Parties:** Nick Scali Limited (*Client*) and KYANON DIGITAL CO., LTD (*Service Provider / KD*)  
> **Annex Effective Date:** 15 December 2026 | **Service Commencement (Go-Live):** Monday, 21 December 2026  
> **Framework Alignment:** ITIL v4 Service Operation & Continual Improvement / PMBOK Guide  
> **Document Version:** 1.0 (Standardized English Terminology)

---

## 1. Executive Summary

**Annex 7** establishes a standalone **Production Support Services** agreement between Nick Scali Limited and Kyanon Digital, legally and operationally separated from **Annex 6** (which continues to govern Website and WebHub software development and dedicated delivery capacity).

- **Core Mandate:** 24/7 P1 incident response, staffed L1/L2 monitoring and service restoration, L3 hotfix coordination, DevOps & production change support, monthly SLA/Scorecard reporting, and structured transition of production pipeline operations from **iCube**.
- **Initial Minimum Term & Renewal:** **6 months** initial lock-in (no termination for convenience by either Party), followed by automatic **3-month** renewals (non-renewal requires **≥ 30 calendar days'** written notice prior to term expiry).
- **Commercial Exposure (Service Credits & Early Termination):**
  - **Service Credits:** **5%** of monthly support fee per missed **P1 or P2** Response or Restore target within KD's control, capped at **20%** of monthly support fee per calendar month (deducted from the next invoice).
  - **Termination for Cause (SLA Failure):** **2 consecutive Red months** OR **3 Red months in any rolling 6-month period** entitles Nick Scali to terminate on **30 days' written notice**, overriding the minimum term and active renewal lock-in.

---

## 2. Service Scope & Support Tier Model

### 2.1 Systems in Scope
- **E-Commerce Websites:** Markets for **AU/NZ, Plush, and UK**, spanning the **Next.js frontend** and **Magento platform**.
- **WebHub:** Store-facing / internal web operations hub.
- **Production Pipeline & Hosting:** CI/CD and cloud infrastructure, subject to Stage A/B handover and change-control governance.
- **Third-Party Integrations:** **Adyen** (payments), **ERP**, **Nosto** (personalization), **Dotdigital** (marketing automation), **Contentful** (headless CMS), and **Product Feeds**.

### 2.2 Three-Tier Support Model (L1 / L2 / L3)

| Support Tier | Assigned Role / Team | Operational Responsibilities |
|---|---|---|
| **L1: Detect & Triage** | KD Support Engineers | Continuous monitoring of **Better Stack** and **AWS CloudWatch**, alert acknowledgement, severity classification, Client notification, and first-line runbook diagnostics. |
| **L2: Service Restoration** | KD Support Engineers + Senior DevOps | Service restarts, auto/manual scaling, cache & queue purging, configuration adjustments, rollback to last known good release, documented data fixes, and third-party vendor liaison. |
| **L3: Code Remediation** | KD Website / WebHub Development Team | Root-cause code-level diagnosis, hotfix development through approved release governance, regression testing, and production deployment. |

### 2.3 Exclusions (Out of Scope)
- **Store IT & End-User Support:** Store hardware/devices, in-store networks, and end-user IT remain exclusively with the **Client's internal Helpdesk**.
- **Third-Party SaaS Outages:** For external SaaS provider outages, KD's responsibility is limited to **liaison, vendor escalation, and stakeholder status communication**.
- **Out-of-Scope Requests:** Any service outside Annex 7 requires the Client's **prior written approval** and separate commercial agreement.

---

## 3. Service Coverage & Time Allocation Matrix

> **Timezone Baseline:** Sydney operates on **AEDT** (UTC+11) during daylight saving; Vietnam operates on **GMT+7** (UTC+7). Observed **NSW and Australian national public holidays** (including substitute days) follow **Weekend & Public Holiday** staffing.

| Window (Sydney, AEDT) | Vietnam Time (GMT+7) | Weekdays (Mon–Fri) | Weekends & NSW/AU Public Holidays |
|---|---|---|---|
| **07:30–12:30** | 03:30–08:30 | **On-Call P1 Only** (L1/L2 Website & WebHub)<br>L3: KD Dev Team during office hours<br>*DevOps: Support DevOps* | **Staffed All Priorities** (L1/L2 Website & WebHub)<br>L3: KD Dev Team during office hours<br>*DevOps: Support DevOps* |
| **12:30–18:00** | 08:30–14:00 | **Staffed All Priorities** (L1/L2 Website & WebHub)<br>L3: KD Dev Team during office hours<br>*DevOps: Development DevOps* | **Staffed All Priorities** (L1/L2 Website & WebHub)<br>L3: KD Dev Team during office hours<br>*DevOps: Support DevOps* |
| **18:00–22:00** | 14:00–18:00 | **Staffed All Priorities** (L1/L2 Website & WebHub)<br>L3: KD Dev Team during office hours<br>*DevOps: Development DevOps* | **Staffed All Priorities** (L1/L2 Website & WebHub)<br>L3: KD Dev Team during office hours<br>*DevOps: Support DevOps* |
| **22:00–04:00** | 18:00–24:00 | **Staffed All Priorities** (L1/L2 Website & WebHub)<br>L3: KD Dev Team during office hours<br>*DevOps: Support DevOps* | **Staffed All Priorities** (L1/L2 Website & WebHub)<br>L3: KD Dev Team during office hours<br>*DevOps: Support DevOps* |
| **04:00–07:30** | 24:00–03:30 | **On-Call P1 Only** (L1/L2 Website & WebHub)<br>L3: KD Dev Team during office hours<br>*DevOps: Support DevOps* | **On-Call P1 Only** (L1/L2 Website & WebHub)<br>L3: KD Dev Team during office hours<br>*DevOps: Support DevOps* |

**Release Freeze Rule:** No non-urgent production releases are permitted on peak trading weekends or public holidays without explicit Client approval.

---

## 4. Service Level Agreements (SLAs) & Clock Governance

### 4.1 Priority & SLA Targets Matrix

| Severity | Incident Definition & Examples | Response Target | Restore / Workaround Target | Permanent Fix Target | Client Update Cadence |
|---|---|---|---|---|---|
| **P1 Critical** | Outage > 5 minutes, recurring ≥ 3 times in 24h, or confirmed customer/store impact. Any AU/NZ/UK website outage during trading hours is P1. Includes WebHub store unavailability, checkout/payment failure, and suspected security incidents. | **15 minutes** *(24/7 incl. on-call)* | **2 hours** *(24/7 incl. on-call)* | **RCA within 3 business days**; permanent fix schedule agreed in RCA | **Every 30 minutes** on Slack |
| **P2 High** | Major feature degraded with no workaround (order variation, delivery fee engine, product feeds, ERP sync); severe performance degradation. | **30 minutes** *(Staffed support hours only; excl. weekday 04:00–12:30 AEDT)* | **4 hours** *(Staffed support hours only; excl. weekday 04:00–12:30 AEDT)* | **2 business days** | **Every 2 hours** on Slack *(Staffed support hours only)* |
| **P3 Medium** | Single feature or single store affected with an available workaround; non-urgent data discrepancy. | **4 Sydney business hours** | **2 Sydney business days** | **Next sprint** | **Daily** |
| **P4 Low** | Cosmetic defects, general inquiries, or minor service requests. | **1 Sydney business day** | **N/A** | **Backlog** (prioritized in sprint planning) | **Weekly** |

### 4.2 SLA Clock & Third-Party Pause Rules
- **Automated Alert Acknowledgement:** P1 automated alerts must be acknowledged within **5 minutes (24/7)**; P2–P4 alert acknowledgements apply during their respective SLA coverage windows.
- **Clock Start Trigger:** Starts at automated alert timestamp OR Client report timestamp (whichever occurs first) if within applicable coverage hours; otherwise starts at the opening of the next applicable coverage window. **WWS queue** response clocks start when the ticket is routed to the dedicated KD Website/WebHub queue.
- **Severity Reclassification:** Client may escalate severity unilaterally; KD may downgrade severity **only with Client agreement**.
- **Business Hours Definition (P3/P4):** Sydney time, **Monday–Friday, 09:00–17:00**, excluding NSW public holidays.
- **Third-Party Dependency Clock Pause:**
  - **Restore and Resolution clocks pause** when KD engages a third party within the Response target and logs the dependency in the incident Slack channel, resuming once control returns to KD or the dependency resolves.
  - **Exclusions from "Third Party" (Clock does NOT pause):** (a) AWS services or hosting administered/modifiable by KD; (b) KD staff or subcontractors; (c) tools/services selected or operated by KD.
  - **Non-Pausable Obligations:** **Response, Update, and Communication targets NEVER pause**—even during third-party or iCube dependencies.
- **Measurement Sources:** Timestamps from **Jira, Better Stack, AWS CloudWatch, and Slack**, reconciled monthly by the Nick Scali Technical Lead and KD Project Manager.

---

## 5. Escalation Matrix, Security Controls & Intake

### 5.1 Four-Level Escalation Matrix

| Escalation Level | Role | Accountability & SLA |
|---|---|---|
| **Level 1** | Support Engineer on Shift | Duty Incident Lead: acknowledges alerts, triages, executes runbooks, and owns stakeholder communications. Named backup required for every shift. |
| **Level 2** | Senior DevOps Lead | Infrastructure, pipeline, recovery, and rollback escalation. Available within **15 minutes** of P1 escalation **24/7**. *(Must be interviewed and approved by Nick Scali prior to go-live).* |
| **Level 3** | KD Tech Lead (Website / WebHub) | Code-level root cause diagnosis and hotfix engineering. |
| **Level 4** | Client Leadership | **Josh Wong:** technical decisions & access control; **Elliot Scali:** business impact & customer communication; **Eitan Schleissner:** major & security incidents. |

### 5.2 Access, Security & Change Control (Section 5)
- **Identity & Least Privilege:** Individual Client-owned named accounts (no shared/generic logins); strict role separation across Support, DevOps, and Developers; production write access restricted to DevOps and named seniors.
- **Segregation of Duties (SoD):** **Josh Wong** remains the Access Owner and approves all production changes. **KD DevOps is strictly prohibited from self-approving production changes.**
- **Authentication & Auditability:** Mandatory **MFA** across cloud consoles, Git, CI/CD, Magento admin, WebHub admin, and Better Stack; production access/change logs retained **≥ 12 months**; time-limited privileged elevation.
- **Endpoint & Data Protection:** Company-managed, patched, encrypted endpoints only; secrets stored in approved vaults (never in code or chat); **Australian Privacy Act** and **UK GDPR** compliance with **zero local copies of production data**.
- **Lifecycle Governance:** Joiner access via Josh; leaver notification within **24 hours**; **quarterly access reviews** with Josh.

### 5.3 Monitoring & Ticket Intake (Section 6)
- **Slack Channels Monitored:** `#nickscali-infra-alerts`, `#kyanon-nickscali`, and `#jira-notifications` (receiving Better Stack & AWS CloudWatch alarms). KD acknowledges alerts in Slack and logs a Jira ticket for **every incident and alert-driven issue**.
- **Jira Projects (`WWS`, `OP`, `WDP`):** Annex 7 SLAs govern production **Bug** or **Incident** issues, or any item flagged **P1/P2** by Nick Scali. Standard feature development in `OP` and `WDP` remains governed by **Annex 6**.

---

## 6. Transition Handover (Stage A / Stage B), Rosters & Governance

### 6.1 iCube Transition & Stage Gates (Section 7)
During transition, **KD acts as Incident Lead from Go-Live (`21 Dec 2026`)**, while Nick Scali retains **iCube** for knowledge/access gaps. Time waiting on iCube (when engaged within Response target and logged in the incident channel) is excluded from KD's Restore SLA and Service Credits until **Stage B** completion.

- **Stage A — Go-Live Readiness Gate (Before 21 December 2026):**
  1. Annex 7 executed by both Parties.
  2. Named KD accounts provisioned and reviewed by Josh Wong.
  3. Better Stack and AWS CloudWatch alarms routed to Slack and end-to-end tested.
  4. KD actively monitoring `#nickscali-infra-alerts`, `#kyanon-nickscali`, `#jira-notifications`, and Jira intake.
  5. Incident response and communications runbook accepted by Josh Wong.
  6. Named contact list and **Boxing Day roster** published.
  7. Dedicated **WWS queue** configured for Website/WebHub tickets.
  8. **Senior DevOps Lead** interviewed and approved by Nick Scali.

- **Stage B — iCube Wind-Back Gate (Target February 2027; Go/No-Go ≥ 5 business days prior):**
  1. All remaining operational runbooks accepted.
  2. One live production deployment AND one rollback rehearsal executed by KD.
  3. Backup restore test executed by KD and observed by Josh Wong.
  4. Production data restored to staging with **all customer personal data masked or purged**.
  5. Ongoing SoD compliance verified (Josh retains access ownership; no KD self-approval).

### 6.2 Peak Rosters & Reporting Cadence (Sections 8–9)
- **Rosters:** Named primary + backup contacts with phone numbers for all shifts; **Boxing Day roster** upfront; **Tet (Lunar New Year) roster due by 15 January 2027** confirming Vietnamese holiday escalation coverage.
- **Monthly Service Report:** Due by the earlier of **(a) 5th business day of the month** or **(b) 1 business day prior to the Monthly Service Review**, covering incident volume/SLA/credits, P1 RCA & repeat-problem trends, support/dev/DevOps hours, access changes, and upcoming changes/risks/peak readiness.
- **Governance Forums:**
  - **Post-Incident Review (PIR):** Uses [TEMPLATE – PIR (Kyanon – Website and WebHub)](https://nickscali.atlassian.net/wiki/spaces/OP/pages/3403644932). Mandatory for all P1s, P2s, repeat problems (same root cause twice within 30 days), failed releases/rollbacks, or upon request. KD drafts within **3 business days** of restore; Client reviews within **2 business days**; action items tracked in Jira with label `pir-action`.
  - **Monthly Scorecard & Service Review:** **First Wednesday of each month at 4:00 PM Sydney** (Chaired by Nick Scali CIO; attended by Head of Digital, Technical Lead, KD Account Director, Delivery Lead, PM, Senior DevOps Lead).
  - **Quarterly Partner Review:** Client CIO/e-commerce lead & KD account leadership.

---

## 7. Schedule 1: Monthly Scorecard Measurement Guidelines

> **Scoring Rules:** Calendar month (Sydney time). **Overall monthly rating equals the worst rating across Service Measures 1–7.** Hygiene Measures (8–10) can downgrade a month to **Amber**, never **Red**. **Month 1 (Dec 2026) is scored without a grace period.** Any Red month requires a formal remediation plan within **5 business days**.

| # | Scorecard Measure | Green | Amber | Red |
|---|---|---|---|---|
| **1** | Alerts acknowledged within 5 minutes (Better Stack & CloudWatch, covered hours) | ≥ 95% | 85–94% | < 85% |
| **2** | P1 response within 15 minutes | 0 misses | 1 miss | ≥ 2 misses, or any no-show |
| **3** | P1 restore within 2 hours (excluding qualified 3rd-party time) | 0 misses | 1 miss | ≥ 2 misses |
| **4** | P2 response (30m) and restore (4h), staffed hours | 0–1 misses | 2 misses | ≥ 3 misses |
| **5** | Incident updates on time (P1 every 30m, P2 every 2h) | ≥ 90% | 75–89% | < 75% |
| **6** | PIR drafted on Nick Scali template within 3 business days | All on time | Any late | Any missing |
| **7** | Jira ticket raised by KD for each incident & alert-driven issue | ≥ 95% | 85–94% | < 85% |
| **8** | *(Hygiene)* Monthly report received by due date | On time | Late | N/A |
| **9** | *(Hygiene)* Rosters and escalation contacts current | Current | Gaps | N/A |
| **10** | *(Hygiene)* Stage B handover conditions on track | On plan | Behind plan | N/A |
