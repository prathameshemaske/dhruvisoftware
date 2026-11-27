# Day 0 Baseline Report — 90-Day Global SEO & Conversion Growth Phase

**Reporting Period:** Day 0 Baseline (`2026-11-27`)  
**Canonical Property:** `https://www.dhruvisoftwaresolutions.com/`  
**Target Markets:** Global (`United States`, `United Kingdom`, `Canada`, `Australia`, `United Arab Emirates`, `India`, `Europe`)  
**Prepared After:** Technical SEO overhaul, editorial redesign, and pre-deployment verification (commit `f2d85e0`)

---

## 1. Access & Telemetry Status (No Fabricated Metrics)

Per reporting policy, **zero organic search or analytics numbers are fabricated or estimated** where source dashboards are not yet connected:

| Data Source | Current Access Status | What Is Verified Today | Action Required to Unlock Monthly Metrics |
| --- | --- | --- | --- |
| **Google Search Console (GSC)** | **Unavailable / Not Connected** (no API/plugin/account credentials linked; verification tag not present in `src/app/layout.tsx`) | Live `sitemap.xml` (`200 OK`, `42` canonical `www` URLs) and `robots.txt` (`200 OK`) are live on `https://www.dhruvisoftwaresolutions.com/`. | Owner must verify `dhruvisoftwaresolutions.com` Domain property (DNS TXT) and `https://www.dhruvisoftwaresolutions.com/`, submit `sitemap.xml`, and export monthly GSC Performance CSVs (Queries, Pages, Countries, Devices) + Page Indexing report. |
| **Google Analytics 4 (GA4) / GTM** | **Unavailable / Inactive** (`src/app/layout.tsx` does not load `gtag.js` or GTM yet; `trackConversionEvent` in `src/lib/analytics.ts` safely no-ops until `window.gtag` or `window.dataLayer` is present) | `ProjectPlannerForm.tsx` already emits `project_inquiry_start`, `project_inquiry_submit`, and `project_inquiry_error`; `Navbar.tsx` emits `cta_click`. | Owner must supply GA4 Measurement ID (`G-...`) or GTM Container ID (`GTM-...`), mount it cleanly in `src/app/layout.tsx`, and mark **`project_inquiry_submit`** as the sole Key Event / Conversion (not button clicks or starts). |
| **Google Sheet Lead Log (`/api/contact`)** | **Owner-Only** (server posts sanitized inquiries to Google Form `entry.1500870667` + FormSubmit fallback) | Form validation (`400` on invalid email/short description), honeypot bot drop (`200`), and error states verified locally (`127.0.0.1:3111`). | Owner must run 1 labeled live smoke test on `/contact` and track monthly `Qualified` vs. `Spam / Unqualified` lead count alongside GA4 `project_inquiry_submit`. |
| **Technical & Lighthouse Baseline** | **Available & Verified** (`2026-11-27`) | Full live crawl of `42 / 42` URLs + live Vercel Lighthouse CLI run directly on `https://www.dhruvisoftwaresolutions.com/`. | Re-run at Days 30, 60, and 90 against live production. |

---

## 2. Executive Baseline Scorecard (Day 0)

### 2.1 Search & Conversion Metrics (Baseline = Pending Telemetry)
- **Organic Clicks (Last 28d):** `Pending GSC verification`
- **Organic Impressions (Last 28d):** `Pending GSC verification`
- **Average CTR:** `Pending GSC verification`
- **Average Position:** `Pending GSC verification`
- **Branded vs. Non-Branded Split:** `Pending GSC verification`
- **Qualified Contact Enquiries (Google Sheet):** `Pending owner baseline tally`
- **Organic Inquiry Conversion Rate (`project_inquiry_submit / Organic Sessions`):** `Pending GA4 setup`

### 2.2 Live Technical, Performance & Crawl Baseline (Observed `2026-11-27`)
- **Canonical Sitemap URLs Live:** `42 / 42` returning `HTTP 200`, matching `https://www.dhruvisoftwaresolutions.com/...` canonicals, single `<h1>`, `og:image`, `twitter:image`, valid JSON-LD, `0` broken internal links, `0` orphan pages.
- **Responsive UI Verification:** `120 / 120` Chromium checks (`20` routes × `6` viewports: `360px`–`1440px`) passed with `0` overflow, `0` broken images, `0` console errors.
- **Live Vercel Lighthouse (`https://www.dhruvisoftwaresolutions.com/`):**
  - **Mobile:** Performance **`98`**, Accessibility **`100`**, Best Practices **`100`**, SEO **`100`** | FCP `1.2 s`, LCP `2.3 s`, TBT `100 ms`, CLS `0`, Speed Index `1.2 s`.
  - **Desktop:** Performance **`100`**, Accessibility **`100`**, Best Practices **`100`**, SEO **`100`** | FCP `0.3 s`, LCP `0.5 s`, TBT `0 ms`, CLS `0`, Speed Index `0.4 s`.
- **Critical Domain Redirect Blocker (`RISK-001` Open):**
  - `https://dhruvisoftwaresolutions.com/` → `HTTP 308` → `https://www.dhruvisoftwaresolutions.com/` (PASS)
  - `https://dhruvisoftwaresolutions.in/` & `https://www.dhruvisoftwaresolutions.in/` → **`HTTP 307 Temporary`** → `https://www.dhruvisoftwaresolutions.com/` (ACTION NEEDED in Vercel Dashboard → Domains: change to `308 Permanent` so legacy `.in` equity consolidates properly).

---

## 3. Primary Commercial Keyword Groups & Canonical Ownership (42-URL Map)

| Primary Keyword Group | Canonical Owner URL | Supporting Pages (Non-Competing Intents) | Day 0 Position / Clicks | Cannibalization Watchpoints |
| --- | --- | --- | --- | --- |
| **Software Development Company** | `/` | `/services` (`Software Development Services`), `/about`, `/work` | `Pending GSC` | Watch `/` vs `/services/custom-software-development` if `/` attracts `"custom software development company"` impressions. |
| **Custom Software Development Company** | `/services/custom-software-development` | `/industries/logistics`, `/work/supply-chain-automation`, `/insights/custom-vs-off-the-shelf-software` | `Pending GSC` | Ensure `/services/enterprise-software-development` and `/industries/*` retain distinct sub-intents. |
| **Mobile App Development Company** | `/services/mobile-app-development` | `/technologies/react-native`, `/insights/cross-platform-mobile-app-development-guide` | `Pending GSC` | Watch `/services/mobile-app-development` vs `/technologies/react-native` on `"React Native app development company"`. |
| **Web Application Development Company** | `/services/web-application-development` | `/technologies/nextjs`, `/technologies/react`, `/insights/react-vs-nextjs-for-web-applications` | `Pending GSC` | Keep `/technologies/nextjs` and `/technologies/react` focused on stack-specific buyer queries. |
| **SaaS Development Company** | `/services/saas-development` | `/industries/saas-and-startups`, `/services/mvp-development`, `/products/neojan`, `/products/talentgate`, `/insights/saas-mvp-development-guide` | `Pending GSC` | Monitor `/services/saas-development` vs `/industries/saas-and-startups` and `/work/recruitment-platform-scaling`. |
| **Enterprise Software Development** | `/services/enterprise-software-development` | `/services/software-modernization`, `/work/fintech-portal-modernization`, `/industries/finance` | `Pending GSC` | Track `/services/enterprise-software-development` vs `/services/custom-software-development`. |

Full 42-URL tracking register: [42-url-tracking-register.csv](file:///d:/Prathamesh/My%20Projects/Dhruvi%20Software%20Solutions/reports/seo/monthly/42-url-tracking-register.csv).

---

## 4. Service Page & Conversion Instrumentation Review (Day 0 Observations — No Unapproved Edits Made)

Per the 90-day governance rule (**do not modify working pages or production copy based on unverified rankings**), the following findings are **queued for Month 1 GSC validation and/or explicit owner approval**:

1. **Conversion Tracking Coverage Gap (`cta_click` & GA4 Script):**
   - `ProjectPlannerForm.tsx` cleanly distinguishes `project_inquiry_start` (first field focus), `project_inquiry_submit` (server returned `200` + `success: true`), and `project_inquiry_error` (validation/network/API failures).
   - However, `src/app/layout.tsx` has no GA4/GTM container loaded yet, and `cta_click` is currently wired only inside `Navbar.tsx` (primary `/contact` links in Homepage, `/services/[slug]`, `/products/[slug]`, and `/work/[slug]` do not yet emit `cta_click` location attribution).
   - **Recommended Approved Code Change (Telemetry-Only, Zero Visual Redesign):** Once owner shares `NEXT_PUBLIC_GA_MEASUREMENT_ID` (or GTM ID), wire GA4 cleanly in `layout.tsx` and optionally add `cta_click` location props on primary `/contact` CTAs to measure funnel drop-off (`cta_click` → `project_inquiry_start` → `project_inquiry_submit`).
2. **Service Depth Balance Across Core & P1 Commercial Pages:**
   - Core P0 service pages already carry deep technical coverage (`711` words on `/services/custom-software-development`, `684` on `/services/mobile-app-development`, `691` on `/services/web-application-development`, plus 3–4 structured FAQs each).
   - Supporting P1 page `/services/enterprise-software-development` (`413` words) currently has only `1` item in `problemsSolved`, `1` in `solutionTypes`, and `1` FAQ in `src/data/servicesData.ts` (compared to 3–4 across P0 services). `/services/saas-development` (`468` words) has `2` problems, `2` solution types, `2` FAQs.
   - **Recommendation (Wait for Month 1 GSC Data):** If GSC shows impressions on Enterprise or SaaS queries with average positions `11–30`, enrich `enterprise-software-development` and `saas-development` with 2–3 additional real operational problem/solution blocks and 2 buyer FAQs without touching P0 pages unnecessarily.
3. **SERP Title Truncation Watch (CTR Optimization Queue):**
   - Rendered `<title>` tags on core service pages currently span `78–93` characters because `buildMetadata` appends ` | Dhruvi Software Solutions` (`27` chars), e.g.:
     - `/services/mobile-app-development`: `91` chars
     - `/services/web-application-development`: `90` chars
     - `/services/enterprise-software-development`: `93` chars
     - `/services/custom-software-development`: `78` chars
   - **Recommendation (Hold Until GSC CTR Baseline Exists):** Do **not** rewrite titles before Month 1 GSC data confirms actual CTR vs. position. Once GSC shows pages with `>= 200` impressions and below-benchmark CTR, test concise `<= 60`-char titles keeping the primary commercial phrase front-loaded.
4. **Editorial Content Queue (Supporting the 3 Main Service Categories Only):**
   - Existing 6 guides in `src/data/insightsData.ts` already cover all 3 categories:
     - **Software Development:** `custom-vs-off-the-shelf-software`, `legacy-software-modernization-guide`, `api-integration-best-practices-for-business-systems`
     - **Mobile App Development:** `cross-platform-mobile-app-development-guide`
     - **Web & SaaS Development:** `react-vs-nextjs-for-web-applications`, `saas-mvp-development-guide`
   - Do **not** publish filler articles. Only commission 1–2 query-backed buyer guides in Days 31–60 where GSC impressions or international sales enquiries show concrete demand (candidate topics supporting Category A/B/C: *Scoping & Estimating Custom Business Software Without Guesswork* supporting `/services/custom-software-development`, or *React Native App Architecture & Offline Sync for Field Teams* supporting `/services/mobile-app-development`).

---

## 5. Immediate Action Checklist (Days 1–14)
- [ ] **Owner:** Switch `dhruvisoftwaresolutions.in` & `www.dhruvisoftwaresolutions.in` from `307` to `308 Permanent` in Vercel Dashboard.
- [ ] **Owner:** Verify `www.dhruvisoftwaresolutions.com` in Google Search Console & Bing Webmaster Tools, submit `sitemap.xml`, and inspect `/` + 3 core service URLs.
- [ ] **Owner:** Provide GA4 Measurement ID (`G-...`) or GTM Container ID (`GTM-...`) so `gtag` is mounted in `src/app/layout.tsx` and `project_inquiry_submit` is set as a Conversion/Key Event.
- [ ] **Owner:** Execute 1 labeled live smoke test on `https://www.dhruvisoftwaresolutions.com/contact` and verify row arrival in the Google Sheet.
- [ ] **Agent (Day 30):** Collect exported GSC + GA4 + Google Sheet figures and populate [01-month-1-report-template.md](file:///d:/Prathamesh/My%20Projects/Dhruvi%20Software%20Solutions/reports/seo/monthly/01-month-1-report-template.md) and `42-url-tracking-register.csv`.
