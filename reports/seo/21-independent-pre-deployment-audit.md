# 21 — Independent Pre-Deployment Audit: Dhruvi Software Solutions

**Audit Date:** 2026-11-27  
**Audited Codebase:** `d:\Prathamesh\My Projects\Dhruvi Software Solutions` (Next.js `16.3.4`, React `19.2.8`, TypeScript `5.x`)  
**Target Production Host:** `https://www.dhruvisoftwaresolutions.com`

---

## Final Verdict: **GO WITH CONDITIONS**

The codebase is technically sound, lint-clean, type-safe, accessible, and verified across all 42 canonical routes and 6 responsive viewports (`360px`–`1440px`). Deployment to production is **approved with post-deploy operational conditions** (external Vercel `.in` `308` redirect configuration, one safe post-deploy Google Form smoke test, live PageSpeed Insights verification, and Search Console / GA4 setup).

---

## 1. Canonical & Domain Verification

- **Codebase Consistency (PASS):** Independent grep across `src/` and `next.config.ts` confirmed `SITE_URL = "https://www.dhruvisoftwaresolutions.com"` in `src/lib/seo.ts`, `src/app/layout.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/components/JsonLd.tsx`, `src/proxy.ts`, and `next.config.ts`. Zero non-www canonicals remain in code.
- **Live Domain Redirect Matrix (Observed 2026-11-27):**
  - `https://www.dhruvisoftwaresolutions.com/` -> `200 OK`
  - `https://dhruvisoftwaresolutions.com/` -> `308` -> `https://www.dhruvisoftwaresolutions.com/`
  - `http://www.dhruvisoftwaresolutions.com/` -> `308` -> `https://www.dhruvisoftwaresolutions.com/`
  - `http://dhruvisoftwaresolutions.com/` -> `308` -> `https://dhruvisoftwaresolutions.com/` -> `308` -> `https://www.dhruvisoftwaresolutions.com/`
  - `https://dhruvisoftwaresolutions.in/` & `https://www.dhruvisoftwaresolutions.in/` -> **`307 Temporary Redirect`** -> `https://www.dhruvisoftwaresolutions.com/` (**Action Required:** set `.in` domain redirect in Vercel Dashboard to `308 Permanent` because Vercel edge intercepts before `next.config.ts` / `proxy.ts`).

---

## 2. Production Route Verification (All 42 Canonical Sitemap URLs)

Independently reproduced against `next build` + `next start` (`task-328`):
- **HTTP Status:** `42 / 42` sitemap URLs returned `200 OK`. Unknown route returned `404` with `<meta name="robots" content="noindex">`.
- **Canonicals:** `42 / 42` emit exact matching `https://www.dhruvisoftwaresolutions.com/...` canonical tags (`badCanonicals: []`).
- **Titles & Meta Descriptions:** `0` duplicates across all 42 URLs (`duplicateTitles: []`, `duplicateDescriptions: []`).
- **Headings (`<h1>`):** `42 / 42` contain exactly one `<h1>` (`missingH1: []`).
- **Social Metadata:** `42 / 42` emit `og:image`, `og:url`, and `twitter:image` pointing to `/opengraph-image` (`200 OK`, `image/png`, 1200×630).
- **Internal Links:** `0` broken internal links across all crawled pages (`brokenInternalLinks: []`).

---

## 3. Content & Business Accuracy Verification

- **Neojan Parity (`https://www.neojan.com`):** Live check confirmed `Neojan | Modern HRMS & Task Management` (*tasks, bugs, HR, payroll, and team collaboration*). `src/data/productsData.ts`, `src/app/products/neojan/page.tsx`, and `src/components/UiMockups.tsx` match this accurately and label UI mockups explicitly as **Design Illustrations**.
- **Talentgate:** Clearly marked `In Development · Launching Soon` with zero fabricated metrics.
- **Case Studies (`src/data/caseStudiesData.ts`):** Verified against original `HEAD` commit (`14 warehouse locations` and client-domain vs in-house `Talentgate` labels preserved from existing repo without inventing client names, testimonials, certifications, or fake percentages).
- **Capabilities & Stack:** Mobile development honestly framed around React Native cross-platform engineering; unverified Swift/Kotlin/Flutter/.NET/Kubernetes/compliance claims removed; zero `"Coming soon"` or `"Development phase"` strings remain in `src/`.

---

## 4. Visual & Responsive Verification (`360px`–`1440px`)

Independently verified in headless Chromium (`task-391`) across 13 core routes × 6 viewports (`360px`, `390px`, `768px`, `1024px`, `1280px`, `1440px` = **78 rendered checks**):
- **Layout Overflow:** `0` horizontal overflow issues (`scrollWidth <= innerWidth` across all 78 checks).
- **Images (`next/image`):** After scrolling lazy images into view, `0` broken images across all 78 checks (`naturalWidth > 0`).
- **Console & Network:** `0` browser console errors, `0` failed network requests.
- **Interactive Controls:** Mobile menu drawer opens cleanly at `390px`; keyboard `Tab` navigation reaches interactive controls cleanly.
- **Non-AI Design Check:** Repetitive pill badges, ping animations, blur blobs, and gradient text headlines removed; existing verified assets (`brand-logo-full.png`, `brand-banner.png`, `neojan-card-header.png`, `talentgate-card-header.png`) integrated alongside original inline SVG architecture diagrams (`VisualAssetSlot.tsx`).

---

## 5. Contact Form Security & Workflow Audit

- **Client Validation (`ProjectPlannerForm.tsx`):** Explicitly bound `<label htmlFor>` fields, trimmed required checks (name >= 2 chars, email regex, description >= 15 chars), double-submit guard (`disabled={loading}`), accessible `role="alert"` error display, and honest failure behavior (never marks `formSubmitted = true` on failed responses). Verified in Chromium (`Please enter your full name (at least 2 characters).`).
- **Server Validation (`src/app/api/contact/route.ts`):** Control-character stripping, length caps (`name <= 120`, `email <= 180`, `description <= 5000`), silent honeypot (`website`) bot drop (`200` without forwarding), awaited upstream checks returning `502` if both Google Form and FormSubmit fail.
- **Tested Non-Polluting Requests:** Invalid email (`400`), short description (`400`), honeypot (`200` dropped). Live Google Form delivery was intentionally **not** triggered locally to keep the production Google Sheet clean (`22-production-deployment-checklist.md` includes the 1-row post-deploy smoke test).
- **Noted Gap (`RISK-003`):** No per-IP rate limiting (serverless memory is ephemeral); acceptable at launch, add Upstash/WAF rate limiting if spam occurs.

---

## 6. SEO, Schema & Cannibalization

- **JSON-LD:** All 42 pages parsed cleanly (`invalidJsonLd: []`). Schemas (`Organization`, `WebSite`, `Service`, `BreadcrumbList`, `Article`, `FAQPage`, `SoftwareApplication`) match visible content; `WebSite.potentialAction` points to `/insights?q=...` which filters live articles cleanly.
- **Cannibalization & Orphans:** Each primary keyword maps 1:1 to a single canonical URL (`10-keyword-to-url-mapping.csv`); `0` orphan pages (`all 42 URLs` linked via nav, footer, hubs, or cross-links).

---

## 7. Performance & Accessibility (Equivalent Local Production Measurement)

Measured on local Windows `next start` with Lighthouse CLI (`lh-after-mobile.json` & `lh-after-desktop.json` — **note:** local `next start` lacks Vercel Edge CDN compression/caching, so mobile LCP should be re-measured directly against live Vercel post-deploy):
- **Accessibility:** **100 / 100** (Mobile & Desktop) — contrast (`sky-700`/`emerald-700`), heading order (`h1 -> h2 -> h3`), form `<label htmlFor>`, and footer touch targets all pass.
- **Best Practices & SEO:** **100 / 100** (Mobile & Desktop).
- **Desktop Performance:** **100 / 100** (FCP `0.3s`, LCP `0.7s`, TBT `0ms`, CLS `0`, Speed Index `0.3s`).
- **Mobile Performance (Local `next start`):** **94 / 100** (FCP `1.0s`, LCP `3.0s`, TBT `80ms`, CLS `0`, Speed Index `1.0s`, Total Bytes `328 KiB`).
