# Month 1 (Days 1–30) SEO & Conversion Performance Report

**Reporting Period:** `YYYY-MM-DD` to `YYYY-MM-DD` (Month 1 Post-Launch)  
**Canonical Site:** `https://www.dhruvisoftwaresolutions.com/`  
**Data Sources Required:** Google Search Console (Search Results + Pages/Indexing), GA4 Explorations/Events, Vercel/Google Sheet Qualified Lead Log

> **Integrity Rule:** Populate every metric cell strictly from exported GSC, GA4, and owner-verified Google Sheet records. Leave uncollected rows as `N/A — Data Pending` rather than estimating.

---

## 1. Access & Data Completeness Check

- [ ] GSC Property (`www.dhruvisoftwaresolutions.com`) verified & `sitemap.xml` submitted
- [ ] Legacy `.in` redirect changed from `HTTP 307` to `HTTP 308` in Vercel
- [ ] GA4 / GTM active in production (`project_inquiry_submit` marked as Key Event)
- [ ] Live `/contact` Google Sheet delivery smoke-tested

---

## 2. Executive KPI Summary (Month 1 vs. Day 0)

| KPI | Day 0 Baseline | Month 1 Actual | Target / Benchmark | Status & Notes |
| --- | --- | --- | --- | --- |
| **Total Organic Clicks (GSC)** | `N/A (Pre-GSC)` | `_` | Baseline establishment | `_` |
| **Total Organic Impressions (GSC)** | `N/A (Pre-GSC)` | `_` | Confirm indexing pickup | `_` |
| **Sitewide Average CTR** | `N/A (Pre-GSC)` | `_` | Monitor snippet truncation | `_` |
| **Sitewide Average Position** | `N/A (Pre-GSC)` | `_` | Monitor non-www -> www transition | `_` |
| **Indexed Canonical URLs (of 42)** | `42 Live (HTTP 200)` | `_ / 42` | `>= 35 / 42` within 30 days | `_` |
| **Organic Sessions (GA4)** | `N/A` | `_` | Baseline establishment | `_` |
| **Form Starts (`project_inquiry_start`)** | `Instrumented` | `_` | Funnel top | `_` |
| **Successful Submissions (`project_inquiry_submit`)** | `Instrumented` | `_` | **Counted as Conversions only** | `_` |
| **Submission Errors (`project_inquiry_error`)** | `Instrumented` | `_` | Keep `< 2%` of starts | `_` |
| **CTA Clicks (`cta_click`)** | `Navbar active` | `_` | Engagement metric (not conversion) | `_` |
| **Qualified Contact Enquiries (Google Sheet Verified)** | `_` | `_` | Filter spam/bot/solicitations | `_` |
| **Organic Conversion Rate (`Qualified / Organic Sessions`)** | `N/A` | `_ %` | `_` | `_` |

---

## 3. Branded vs. Non-Branded Search Performance (GSC)

Filter queries containing `dhruvi`, `neojan`, `talentgate` as **Branded**; all service/solution/tech queries as **Non-Branded**:

| Segment | Clicks | Impressions | CTR | Average Position | Share of Clicks | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| **Branded** (`dhruvi*`, `neojan*`, `talentgate*`) | `_` | `_` | `_` | `_` | `_ %` | `_` |
| **Non-Branded** (Commercial & Informational) | `_` | `_` | `_` | `_` | `_ %` | `_` |
| **Total** | `_` | `_` | `_` | `_` | `100%` | `_` |

---

## 4. Primary Commercial Keyword Group Performance

| Keyword Group | Canonical Owner URL | Clicks | Impressions | CTR | Avg Position | Competing URLs? (Cannibalization Check) |
| --- | --- | --- | --- | --- | --- | --- |
| **Software Development Company** | `/` | `_` | `_` | `_` | `_` | `_` |
| **Custom Software Development Company** | `/services/custom-software-development` | `_` | `_` | `_` | `_` | `_` |
| **Mobile App Development Company** | `/services/mobile-app-development` | `_` | `_` | `_` | `_` | `_` |
| **Web Application Development Company** | `/services/web-application-development` | `_` | `_` | `_` | `_` | `_` |
| **SaaS Development Company** | `/services/saas-development` | `_` | `_` | `_` | `_` | `_` |
| **Enterprise Software Development** | `/services/enterprise-software-development` | `_` | `_` | `_` | `_` | `_` |

---

## 5. Top Search Queries (GSC — Non-Branded Focus)

| # | Query | Branded / Non-Branded | Ranking URL | Clicks | Impressions | CTR | Avg Position | Intent / Next Action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `_` | `_` | `_` | `_` | `_` | `_` | `_` | `_` |
| 2 | `_` | `_` | `_` | `_` | `_` | `_` | `_` | `_` |
| 3 | `_` | `_` | `_` | `_` | `_` | `_` | `_` | `_` |

---

## 6. Top Landing Pages & 42-URL Indexation Audit

*(Record full 42-URL status in `42-url-tracking-register.csv` and highlight top performers and exceptions below.)*

### 6.1 Top Organic Landing Pages
| Landing Page | GSC Clicks | GSC Impressions | CTR | Avg Position | GA4 Organic Sessions | `project_inquiry_submit` Conversions |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | `_` | `_` | `_` | `_` | `_` | `_` |
| `/services/custom-software-development` | `_` | `_` | `_` | `_` | `_` | `_` |
| `/services/mobile-app-development` | `_` | `_` | `_` | `_` | `_` | `_` |
| `/services/web-application-development` | `_` | `_` | `_` | `_` | `_` | `_` |
| `/products/neojan` | `_` | `_` | `_` | `_` | `_` | `_` |

### 6.2 GSC Indexing Issues & Non-WWW / `.in` Canonical Transition
- **Total Indexed of 42 Sitemap URLs:** `_ / 42`
- **Discovered – currently not indexed:** `_` (List URLs)
- **Crawled – currently not indexed:** `_` (List URLs)
- **Duplicate, Google chose different canonical than user (watch non-www `dhruvisoftwaresolutions.com` legacy URLs):** `_`
- **Redirect / `307` vs `308` `.in` check result:** `_`

---

## 7. Country & Device Performance Breakdown

### 7.1 Target Country Performance (GSC + GA4)
| Country | GSC Clicks | GSC Impressions | CTR | Avg Position | GA4 Sessions | `project_inquiry_submit` | Qualified Leads |
| --- | --- | --- | --- | --- | --- | --- | --- |
| United States | `_` | `_` | `_` | `_` | `_` | `_` | `_` |
| United Kingdom | `_` | `_` | `_` | `_` | `_` | `_` | `_` |
| Canada | `_` | `_` | `_` | `_` | `_` | `_` | `_` |
| Australia | `_` | `_` | `_` | `_` | `_` | `_` | `_` |
| United Arab Emirates | `_` | `_` | `_` | `_` | `_` | `_` | `_` |
| India | `_` | `_` | `_` | `_` | `_` | `_` | `_` |
| Europe (Other) | `_` | `_` | `_` | `_` | `_` | `_` | `_` |

### 7.2 Device Performance (GSC + GA4)
| Device | GSC Clicks | GSC Impressions | CTR | Avg Position | GA4 Bounce / Engagement | `project_inquiry_submit` | Conversion Rate |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Desktop | `_` | `_` | `_` | `_` | `_` | `_` | `_` |
| Mobile | `_` | `_` | `_` | `_` | `_` | `_` | `_` |
| Tablet | `_` | `_` | `_` | `_` | `_` | `_` | `_` |

---

## 8. Conversion Funnel & Lead Quality Review

- **CTA Clicks (`cta_click`):** `_` *(navigational indicator only)*
- **Form Starts (`project_inquiry_start`):** `_`
- **Successful Submissions (`project_inquiry_submit` — Primary Conversion):** `_`
- **Form Failures (`project_inquiry_error`):** `_` *(Investigate validation vs upstream `502` causes if `> 0`)*
- **Start-to-Submit Completion Rate:** `_ %`
- **Google Sheet Lead Qualification Breakdown:**
  - Total raw entries: `_`
  - Qualified target software/web/mobile/SaaS enquiries: `_`
  - Unqualified / vendor spam / wrong target: `_`

---

## 9. Approved Recommendations & Month 2 Execution Plan

1. **CTR Improvements (Require Data + Owner Approval Before Editing):** List only pages with verified high impressions + low CTR for title/description refinement (see Day 0 candidates in `00-baseline-day0-report.md`).
2. **Cannibalization Fixes (Only if GSC Confirms Split Ranking URLs):** `_`
3. **Service Page / Article Priorities for Month 2:** Review `/services/enterprise-software-development` and `/services/saas-development` depth against observed impressions; commission max 1–2 query-validated technical guides supporting the 3 core categories.
