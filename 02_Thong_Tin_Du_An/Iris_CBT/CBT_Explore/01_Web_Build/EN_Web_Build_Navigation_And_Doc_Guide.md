# Web Build Screen Navigation & Documentation Guide (CBT)

> **System:** Chan Brothers Travel Singapore — Web Build  
> **Test URL:** https://dev-web.cbt.kyanon.dev/  
> **Scope:** Dedicated documentation set for **Web Build** (separated from CMS documentation).  
> **Updated:** 2026-12-06

---

## 1. How to Read the Web Build Documentation

This Web Build exploratory testing package consists of 3 files:

1. **`EN_Web_Build_Screen_Function_Inventory.xlsx`** (Functional Inventory):
   - **Sheet `Overview & QC Summary`**: Summarizes test scope and key QC findings on DEV for quick PM reference.
   - **Sheet `Screen & Function Matrix`**: Details all 35 screens/modules (`WEB-01` to `WEB-35`) with exact routes, UI controls, business purpose, navigation links, and QC notes.
   - **Sheet `TAM Matrix Reference (TA)`**: Summarizes Travel Agent entity/department visibility rules from `[CBT x KD] TAM_Matrix.xlsx`.

2. **`EN_Web_Build_User_Manual_And_Guide.docx`** (Visual User Manual):
   - Walks through the end-to-end user journey with **17 real screenshots** captured from `dev-web.cbt.kyanon.dev`.

3. **`EN_Web_Build_Navigation_And_Doc_Guide.md`** (This File):
   - Explains screen-to-screen navigation flows and how to use the Excel & Word files together.

---

## 2. Screen-to-Screen Navigation Flow

```mermaid
flowchart LR
    Home["WEB-02: Homepage"] -->|Trip Finder or Search| Search["WEB-03: Search"]
    Home -->|Menu DESTINATIONS| Region["WEB-04: Region"]
    Region --> Country["WEB-05: Country"]
    Home -->|Menu TRAVEL STYLES| Styles["WEB-06 to 09: Travel Styles"]
    Home -->|Menu INSPIRATIONS| Insp["WEB-16 to 19: Inspirations"]
    Home -->|Booking Retrieval| Retrieval["WEB-20: Booking Tracking"]
    Home -->|Log In or Sign Up| Login["WEB-21: Travel Club Login"]
    Home -->|Header or Footer| Support["WEB-22 to 29: Support Pages"]

    Search -->|Click Tour| Detail["WEB-10: Tour Detail"]
    Country -->|Click Tour| Detail
    Styles -->|Click Tour| Detail

    Detail -->|CHECK AVAILABILITY| Dates["WEB-11: Dates and Prices"]
    Detail -->|ENQUIRE NOW| Enquire["WEB-12: Enquire Modal"]
    Enquire -->|LOGIN NOW| Login
    Detail -->|ADD TO COMPARE| Compare["WEB-13: Compare Trips"]
    Detail -->|ADD TO WISHLIST| Wishlist["WEB-14: Wish List"]
    Detail -->|ADD TO BROCHURE| Brochure["WEB-15: Your Brochure"]

    Login -->|Authenticated| Member["WEB-31 to 35: Member Portal"]
```

---

## 3. Key Takeaways for PM & Client Q&A

- **Booking & Enquiry Flow:** Users explore tours at `WEB-10` -> click `CHECK AVAILABILITY` for departure dates & pricing (`WEB-11`) or `ENQUIRE NOW` (`WEB-12`) to log in or continue as a guest.
- **Customer Retention Tools:** **Compare Trips** (up to 3 tours), **Wish List** (Trips, Promotions, Brochures, Stories), and **Your Brochure** (`/customization-itinerary`).
- **Guest Lookup:** **Booking Retrieval** (`WEB-20`) supports Email + Booking Number + reCAPTCHA without login.
- **Known DEV Issues to Note Before Client Demo:**
  1. `/contact-us/travel-insurance` shows *"This Page Is Off-Grid"* (404).
  2. Homepage Hero Carousel still has *"LOREM IPSUM"*, *"TESTTT1"*, and *lipsum.com* links.
  3. FAQ and T&C `<title>` tags carry an incorrect *"Privacy Policy -"* prefix.
