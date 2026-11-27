# 04 — Performance Baseline Report

**Measurement Date:** 2026-11-27  
**Measured URL:** `https://www.dhruvisoftwaresolutions.com/` (Live Production on Vercel)  
**Tools Used:** Lighthouse CLI (Headless Chromium) — Mobile & Desktop presets  
*(Note: Google PageSpeed Insights API returned `Quota exceeded` for anonymous project quota on 2026-11-27; local Lighthouse CLI against the live URL was executed directly to obtain verified metrics.)*

---

## 1. Core Web Vitals & Lighthouse Scores (Before Implementation)

| Metric / Category | Mobile (Baseline) | Desktop (Baseline) | Target | Status |
| :--- | :---: | :---: | :---: | :--- |
| **Performance Score** | **97 / 100** | **100 / 100** | >= 90 | Pass (LCP borderline) |
| **Accessibility Score** | **91 / 100** | **91 / 100** | 100 | **Needs Fix** |
| **Best Practices Score** | **100 / 100** | **100 / 100** | 100 | Pass |
| **SEO Score (Technical)** | **100 / 100** | **100 / 100** | 100 | Pass (basic checks only) |
| **Largest Contentful Paint (LCP)** | **2.6 s** | **0.6 s** | <= 2.5 s | **Borderline / Fail Mobile** |
| **First Contentful Paint (FCP)** | 1.3 s | 0.3 s | <= 1.8 s | Pass |
| **Total Blocking Time (TBT)** | 40 ms | 0 ms | <= 200 ms | Pass |
| **Interaction to Next Paint (INP)** | Not measured (lab; TBT=40ms proxy) | Not measured (lab; TBT=0ms proxy) | <= 200 ms | Requires CrUX / GSC field data |
| **Cumulative Layout Shift (CLS)** | **0** | **0** | <= 0.1 | Pass |
| **Speed Index** | 1.6 s | 0.5 s | <= 3.4 s | Pass |
| **Time to Interactive** | 2.6 s | 0.6 s | - | - |
| **Server Response Time (TTFB)** | 70 ms (LCP breakdown: 644ms incl. TLS) | 10 ms | <= 800 ms | Pass |
| **Total Byte Weight** | 400 KiB | 414 KiB | Low | Pass |
| **DOM Size** | **1,110 elements** | **1,110 elements** | < 800–1,400 | **Warning (score 0.5)** |

---

## 2. Specific Performance & Accessibility Bottlenecks Identified

### A. Performance Opportunities (Lighthouse Lab)
1. **Mobile LCP Element (`2.6 s`, target `<= 2.5 s`):**
   - LCP element: `<p class="text-base sm:text-lg text-slate-600 ...">` in `HeroSection.tsx` (1,950 ms render delay = 75% of LCP, 644 ms connection/TTFB = 25%).
   - Cause: Render-blocking CSS + client component hydration (`"use client"` on `HeroSection.tsx`, `OwnedProductsSection.tsx`, `ServicesGrid.tsx`, `ProcessSection.tsx`, `TechStack.tsx`, `Navbar.tsx`) and font loading. Notice `HeroSection.tsx` and `ServicesGrid.tsx` have **zero client state** yet are marked `"use client"`, forcing extra client JS hydration!
2. **Unoptimized `<img>` Delivery (`uses-responsive-images`: 87–98 KiB savings, `modern-image-formats`: 93 KiB savings, `offscreen-images`: 51 KiB savings):**
   - `Navbar.tsx` (`/brand-symbol.png` 24 KB served at 29×32px), `Footer.tsx` (`/brand-symbol-transparent.png`, `/neojan-icon.png` 29 KB served at 16×16px, `/talentgate-icon.png` 28 KB served at 16×16px), and `ProductCard.tsx` (`/neojan-icon.png` served at 48×48px) all use raw `<img>` tags without `next/image`.
3. **Unused & Legacy JavaScript (`unused-javascript`: 29 KiB, `legacy-javascript`: 14 KiB):**
   - Unnecessary `"use client"` directives on static presentational sections (`HeroSection`, `ServicesGrid`).
   - `framer-motion` is installed in `package.json` (`^13.2.0`), though not imported (safe to leave or avoid importing to keep bundle lean).
4. **Unsized Images (`unsized-images`, score 0.5):**
   - Raw `<img>` tags in `Navbar.tsx` and `Footer.tsx` lack `width` and `height` HTML attributes.

### B. Accessibility Failures (Score 91 -> Target 100)
1. **Color Contrast (`color-contrast`, 28+ failing nodes):**
   - `text-sky-600` (`#0084d1`) on `#ffffff` / `#f8fafc` achieves only `4.02:1` / `3.84:1` (requires `4.5:1` for normal text).
   - White text (`#ffffff`) on `bg-sky-600` (`#0084d1`) buttons achieves only `4.02:1`.
   - `text-emerald-600` (`#009966`) on `#f8fafc` achieves only `3.49:1`.
   - **Fix:** Upgrade small/button foreground & background accents to `sky-700` (`#0369a1`, ~5.9:1 on white) and `emerald-700` (`#047857`, ~5.4:1 on white).
2. **Heading Order (`heading-order`):**
   - `<h4>` (`Active Operational Data Pipelines`) inside `NeojanDashboardMockup` immediately follows `<h1>` in `HeroSection` without an intermediate `<h2>`/`<h3>`.
3. **Form Select Accessibility (`select-name`):**
   - `<select>` in `ProjectPlannerForm.tsx` lacks `id`/`htmlFor` label binding (all inputs should have explicit `id`/`htmlFor`).

---

## 3. Baseline Build & Lint Verification

| Check | Result | Details |
| :--- | :--- | :--- |
| `npm run lint` | **FAIL (Exit 1)** | 5 errors (`react/no-unescaped-entities` in `about/page.tsx` & `ProjectPlannerForm.tsx`, `@typescript-eslint/no-explicit-any` in `JsonLd.tsx`, `react-hooks/set-state-in-effect` in `Navbar.tsx`) + 18 warnings. |
| `npx tsc --noEmit` | **PASS (Exit 0)** | Zero TypeScript type errors. |
| `npm run build` (online) | **PASS (Exit 0)** | Compiled 29 static/dynamic routes with Turbopack. (Offline sandbox fails due to `next/font/google` network fetch). |
