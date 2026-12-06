# CMS Architecture & Documentation Guide (CBT)

> **System:** Chan Brothers Travel — Drupal CMS Admin  
> **Admin URL:** https://dev-cms.cbt.kyanon.dev/  
> **Scope:** Dedicated documentation set for **CMS** (separated from Web Build documentation).  
> **Updated:** 2026-12-06

---

## 1. How to Read the CMS Documentation

This CMS exploratory testing package consists of 3 files:

1. **`EN_CMS_Screen_Function_Inventory.xlsx`** (CMS Module Inventory):
   - **Sheet `CMS Overview & Architecture`**: Summarizes Drupal CMS structure, test credentials, and key QC observations.
   - **Sheet `CMS Screen & Module Matrix`**: Details all 18 CMS modules (`CMS-01` to `CMS-18`) with exact admin routes, actions, and their impact on Web Build.
2. **`EN_CMS_User_Manual_And_Guide.docx`** (Visual CMS Manual):
   - Step-by-step guide for each CMS module with **8 real admin screenshots**.
3. **`EN_CMS_Navigation_And_Doc_Guide.md`** (This File):
   - Explains how CMS modules map to Web Build screens.

---

## 2. CMS Modules & Web Build Data Flow

```mermaid
flowchart LR
    Login["CMS-01: Login"] --> Toolbar["Admin Toolbar"]
    Toolbar --> PageCfg["CMS-11 to 12: Page Config"]
    Toolbar --> Trip["CMS-03 to 04: Trip Management"]
    Toolbar --> Dest["CMS-09: Destination Taxonomy"]
    Toolbar --> Insp["CMS-06 to 08: Inspiration"]
    Toolbar --> Ins["CMS-10: Travel Insurance"]
    Toolbar --> Webform["CMS-13: Webforms"]
    Toolbar --> Booking["CMS-05: Tour Booking Logs"]

    PageCfg -->|Banner and Popular Trips| WebHome["Web: Homepage and Static"]
    Trip -->|Sync Package or Manual Tours| WebTour["Web: Search and Tour Detail"]
    Dest -->|Region and Country Tree| WebDest["Web: Destinations"]
    Insp -->|Promotions, Brochures, Stories| WebInsp["Web: Inspirations"]
    WebTour -->|Customer Enquiry| Webform
    WebTour -->|Customer Booking| Booking
```

---

## 3. Key Takeaways for PM & Client Q&A

- **Homepage Content Control:** All 9 Hero Banner slides, Dream Destinations, and Popular Trips on Web Build are controlled at `CMS-11` (`/admin/pages/homepage`). The *"Lorem Ipsum"* slides on DEV originate from test banners still enabled in the Carousel tab.
- **Tour Data Sources:** Package Tours are synced via **`+ Sync Package Tour`** at `/admin/content/trip`, whereas Cruises, Free & Easy+, and Private Tours are authored directly in CMS.
- **Enquiry & Booking Capture:** Web Build enquiries are stored in **Webforms** (`/admin/structure/webform`), and checkout/booking sessions are logged in **Tour Booking** (`/admin/content/tour_booking`).
