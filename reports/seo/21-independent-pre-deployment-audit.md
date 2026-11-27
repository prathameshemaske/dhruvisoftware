# 21 — Independent Pre-Deployment Audit: Dhruvi Software Solutions

**Audit Date:** 2026-11-27  
**Audited Codebase & Live Site:** `d:\Prathamesh\My Projects\Dhruvi Software Solutions` (commit `f2d85e0`, Next.js `16.3.4`, React `19.2.8`, TypeScript `5.x`) & `https://www.dhruvisoftwaresolutions.com`  
**Target Production Host:** `https://www.dhruvisoftwaresolutions.com`

---

## Final Verdict: **GO WITH CONDITIONS**

The codebase (`f2d85e0`, deployed live on `https://www.dhruvisoftwaresolutions.com`) is lint-clean, type-safe, accessible (`100 / 100`), fast on Vercel Edge (Mobile Performance `98`, LCP `2.3s`; Desktop Performance `100`, LCP `0.5s`), and verified across all 42 canonical routes and 6 responsive viewports (`360px`–`1440px`). Two operational conditions remain external to the repository: fixing the `.in` edge `307` -> `308` domain redirect in Vercel Settings and executing one labeled real contact-form smoke test against the live `/contact` form + Search Console/GA4 setup.

---

## 1. Canonical & Domain Verification

- **Codebase Consistency (PASS):** Independent inspection confirmed `SITE_URL = "https://www.dhruvisoftwaresolutions.com"` in `src/lib/seo.ts`, used consistently across `src/app/layout.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/components/JsonLd.tsx`, `src/proxy.ts`, and `next.config.ts`. No `vercel.json` exists in the repository, and zero non-www canonical URLs exist in code.
- **Live Domain Redirect Matrix (Reproduced 2026-11-27):**
  - `https://www.dhruvisoftwaresolutions.com/` -> `200 OK`
  - `https://dhruvisoftwaresolutions.com/` -> `308` -> `https://www.dhruvisoftwaresolutions.com/`
  - `http://www.dhruvisoftwaresolutions.com/` -> `308` -> `https://www.dhruvisoftwaresolutions.com/`
  - `http://dhruvisoftwaresolutions.com/` -> `308` -> `https://dhruvisoftwaresolutions.com/` -> `308` -> `https://www.dhruvisoftwaresolutions.com/`
  - `http://dhruvisoftwaresolutions.in/` -> `308` -> `https://dhruvisoftwaresolutions.in/`
  - `https://dhruvisoftwaresolutions.in/` & `https://www.dhruvisoftwaresolutions.in/` -> **`HTTP 307 Temporary Redirect`** -> `https://www.dhruvisoftwaresolutions.com/` (**Action Required:** set `.in` domain redirect in Vercel Project -> Settings -> Domains to `308 Permanent` because Vercel edge redirects before `next.config.ts` / `proxy.ts`).

---

## 2. Production Route Verification (All 42 Canonical Sitemap URLs)

Independently reproduced against **both** local `next build` + `next start` (`http://127.0.0.1:3111`) and live `https://www.dhruvisoftwaresolutions.com/`:
- **HTTP Status:** `42 / 42` sitemap URLs returned `200 OK`. Unknown route `/this-page-does-not-exist-test` returned `404` with `<meta name="robots" content="noindex">`.
- **Canonicals & Robots:** `42 / 42` emit exact matching `https://www.dhruvisoftwaresolutions.com/...` canonical tags (`badCanonicals: []`, `noindexPages: []`). `/robots.txt` (`200`) allows `/` and disallows `/api/`, referencing `https://www.dhruvisoftwaresolutions.com/sitemap.xml`.
- **Titles & Meta Descriptions:** `0` duplicates across all 42 URLs (`duplicateTitles: []`, `duplicateDescriptions: []`).
- **Headings (`<h1>`):** `42 / 42` contain exactly one `<h1>` (`missingH1: []`).
- **Social Metadata:** `42 / 42` emit `og:image`, `og:url`, and `twitter:image` pointing to `/opengraph-image` (`200 OK`, `image/png`).
- **Internal Links & Orphans:** `0` broken internal links (`brokenInternalLinks: []`) and `0` orphan pages across all 42 live routes (minimum inbound internal links per page: `3`).

---

## 3. Content & Business Accuracy Verification

- **Neojan Parity (`https://www.neojan.com`):** Live check confirmed `200 OK`, title `Neojan | Modern HRMS & Task Management`, description *"The all-in-one platform for modern teams. Manage tasks, bugs, HR, payroll, and team collaboration in one place."* `src/data/productsData.ts` aligns cleanly and UI previews are labeled as design illustrations / architectural diagrams (`VisualAssetSlot.tsx`).
- **Talentgate (`src/data/productsData.ts`):** Clearly marked `In Development · Launching Soon` / `Launching Soon` with zero fabricated metrics.
- **Case Studies (`src/data/caseStudiesData.ts`):** Preserves `Client Domain Engagement` vs `In-House Product Engineering` (`Talentgate by Dhruvi`) labels and the repo's existing `14 warehouse locations` problem context, with zero invented client names, testimonials, certifications (`ISO 27001`, `SOC 2`, `HIPAA`, `PCI`), or fabricated percentages.
- **Company Metrics (`src/data/companyData.ts`):** Uses strictly factual figures (`2` In-House Platforms, `100%` Code & IP Ownership, `12` Core & Specialized Services, `7-Step` Structured Delivery, founded `2021` in `Maharashtra, India`).

---

## 4. Visual & Responsive Verification (`360px`–`1440px`)

Independently verified in headless Chromium across **20 routes × 6 viewports** (`360px`, `390px`, `768px`, `1024px`, `1280px`, `1440px` = **120 rendered checks**, covering Homepage, Services hub + 3 core service detail pages, About, Work hub + all 3 case studies, Products hub + Neojan + Talentgate, Insights hub + guide article, Industries hub + industry detail, Technologies hub + technology detail, and Contact):
- **Layout Overflow:** `0` horizontal overflow issues (`issues: []`).
- **Images (`next/image`):** After scrolling lazy images into view, `0` broken images across all 120 checks.
- **Console & Network:** `0` console errors (`consoleErrors: []`), `0` failed requests (`failedRequests: []`).
- **Interactive Controls:** Mobile navigation drawer opens cleanly at `390px` (`mobileDrawerWorks: true`), keyboard `Tab` reaches navigation (`keyboardTabActiveTag: "A"`), and empty `/contact` submission renders accessible client alert (`"Please enter your full name (at least 2 characters)."`).
- **Non-AI Editorial Design:** Architectural diagrams (`VisualAssetSlot.tsx`) and existing verified image assets replace decorative AI template tropes.

---

## 5. Contact Form Security & Workflow Audit

- **Client Validation (`src/components/ProjectPlannerForm.tsx`):** Explicitly bound `<label htmlFor>` fields, trimmed checks (`name >= 2`, `EMAIL_REGEX`, `description >= 15`), duplicate submission guard (`if (loading) return` + `disabled={loading}`), accessible `role="alert"` error banner, and honest failure state (`if (!response.ok || !result?.success)` does not mark `formSubmitted = true`).
- **Server Validation (`src/app/api/contact/route.ts`):** Control-character stripping + max-length truncation (`sanitizeText`), silent honeypot (`website`) bot drop (`200` without forwarding), required validation (`400`), and awaited Google Form (`entry.1500870667`) + `formsubmit.co` delivery returning `502` if both fail.
- **Tested Non-Polluting Requests (Local `http://127.0.0.1:3111`):** Invalid email -> `400`, short description -> `400`, honeypot payload -> `200` (not forwarded). Real Google Form delivery was intentionally **not** triggered to avoid adding test rows to the production Google Sheet.
- **Noted Gap (`RISK-003`):** No per-IP rate limiting exists in `route.ts`.

---

## 6. SEO, Schema & Cannibalization

- **JSON-LD:** All 42 live pages parsed cleanly (`invalidJsonLd: []`) covering `Organization`, `WebSite` (with `/insights?q={search_term_string}` `SearchAction`), `Service`, `BreadcrumbList`, `Article`, `FAQPage`, and `SoftwareApplication`.
- **Cannibalization & Orphans:** Primary keywords map 1:1 in `reports/seo/10-keyword-to-url-mapping.csv`; `0` orphan pages (`42 / 42` receive >= 3 inbound internal links).

---

## 7. Performance & Accessibility (Equivalent-Environment Lighthouse Verification)

Measured via Lighthouse CLI in headless Chrome directly against **live production Vercel (`https://www.dhruvisoftwaresolutions.com/`)**, matching the live baseline environment:

| Metric | Live Baseline Mobile | Live Post-Audit Mobile | Live Baseline Desktop | Live Post-Audit Desktop |
| --- | --- | --- | --- | --- |
| **Performance** | `97` | **`98`** | `100` | **`100`** |
| **Accessibility** | `91` | **`100`** | `91` | **`100`** |
| **Best Practices** | `100` | **`100`** | `100` | **`100`** |
| **SEO** | `100` | **`100`** | `100` | **`100`** |
| **FCP** | `1.3 s` | **`1.2 s`** | `0.3 s` | **`0.3 s`** |
| **LCP** | `2.6 s` | **`2.3 s`** | `0.6 s` | **`0.5 s`** |
| **TBT** | `40 ms` | `100 ms` | `0 ms` | **`0 ms`** |
| **CLS** | `0` | **`0`** | `0` | **`0`** |
| **Speed Index** | `1.6 s` | **`1.2 s`** | `0.5 s` | **`0.4 s`** |
| **Total Bytes** | `400 KiB` | **`330 KiB`** | `414 KiB` | **`376 KiB`** |

*(For reference, local Windows `next start` measured Accessibility/Best Practices/SEO `100`, Desktop Performance `100` with `0.7s` LCP, and Mobile Performance `94` with `3.0s` LCP due to absence of edge CDN compression.)*
