# 22 — Production Deployment Checklist

**Target Repository:** `https://github.com/prathameshemaske/dhruvisoftware.git` (branch `main`)  
**Target Host:** Vercel (`https://www.dhruvisoftwaresolutions.com`)

---

## Pre-Push (Completed Locally)
- [x] `npm run lint` passes with 0 errors and 0 warnings
- [x] `npx tsc --noEmit` passes with 0 errors
- [x] `npm run build` compiles all 51 routes cleanly
- [x] All 42 sitemap URLs return `200 OK` with canonical `https://www.dhruvisoftwaresolutions.com`
- [x] All 42 URLs have unique titles, unique descriptions, single `<h1>`, `og:image`, `twitter:image`, valid JSON-LD, and 0 broken internal links
- [x] Unknown URLs return `404` with `noindex`
- [x] No `.env` or secret credentials committed (`.gitignore` excludes `.env*`)

## Post-Deploy Verification (Status on Live `https://www.dhruvisoftwaresolutions.com`)
- [ ] **1. Canonical & Redirect Check:**
  - [x] `https://www.dhruvisoftwaresolutions.com/` returns `200 OK`
  - [x] `https://dhruvisoftwaresolutions.com/` returns `308` -> `https://www.dhruvisoftwaresolutions.com/`
  - [ ] **ACTION NEEDED:** `https://dhruvisoftwaresolutions.in/` & `https://www.dhruvisoftwaresolutions.in/` still return `HTTP 307` -> `https://www.dhruvisoftwaresolutions.com/`. Update `.in` Domain Redirect settings in Vercel Project -> Settings -> Domains to `308 Permanent` (or `301`).
- [x] **2. Crawl & Endpoint Sanity Check:**
  - [x] `https://www.dhruvisoftwaresolutions.com/sitemap.xml` lists all 42 `www` URLs (`200 OK`, 0 broken links, 0 orphans)
  - [x] `https://www.dhruvisoftwaresolutions.com/robots.txt` references `https://www.dhruvisoftwaresolutions.com/sitemap.xml`
  - [x] `https://www.dhruvisoftwaresolutions.com/opengraph-image` loads as `image/png` (`200 OK`)
- [ ] **3. Safe Production Contact Form Smoke Test:**
  - Open `https://www.dhruvisoftwaresolutions.com/contact`
  - Submit **one** clearly labeled real verification entry (e.g., Name: `Prathamesh (Deploy Smoke Test)`, Email: owner inbox, Description: `Post-deployment contact form verification test.`)
  - Confirm UI shows success state and the entry appears in the Google Sheet connected to Google Form `entry.1500870667`
  - Delete the smoke-test row from the Google Sheet afterward if desired
- [ ] **4. Live Performance & Rich Results Validation:**
  - [x] Live Lighthouse CLI against `https://www.dhruvisoftwaresolutions.com/`: Mobile Performance `98`, Accessibility `100`, Best Practices `100`, SEO `100`, LCP `2.3s`; Desktop `100 / 100 / 100 / 100`, LCP `0.5s`
  - [ ] Optional: Validate `/` and `/services/custom-software-development` in Google Rich Results Test (`https://search.google.com/test/rich-results`)
- [ ] **5. Search Console & Analytics:**
  - Submit `https://www.dhruvisoftwaresolutions.com/sitemap.xml` in Google Search Console & Bing Webmaster Tools
  - Configure GA4 (`gtag`) / GTM ID once available so `cta_click`, `project_inquiry_start`, `project_inquiry_submit`, and `project_inquiry_error` events record conversions
