# 16 — Implementation Changelog

**Date:** 2026-11-27  
**Canonical Host:** `https://www.dhruvisoftwaresolutions.com`

---

## 1. New Files Created

### Shared Libraries & Components
- `src/lib/seo.ts` — Centralized `SITE_URL`, `SITE_NAME`, `absoluteUrl()`, and `buildMetadata()` utility enforcing canonical `www` URLs, Open Graph, Twitter Cards, and non-duplicated titles.
- `src/lib/analytics.ts` — Safe GA4/GTM event dispatcher (`cta_click`, `project_inquiry_start`, `project_inquiry_submit`, `project_inquiry_error`).
- `src/components/Breadcrumbs.tsx` — Accessible `<nav aria-label="Breadcrumb">` component paired with `BreadcrumbList` JSON-LD.
- `src/components/FaqSection.tsx` — Reusable accessible FAQ grid with matching `FAQPage` JSON-LD.
- `src/components/IndustriesSection.tsx` — Homepage domain showcase linking to `/industries/[slug]`.
- `src/app/opengraph-image.tsx` — Dynamic 1200×630 Open Graph / Twitter PNG image generator using Next.js `ImageResponse`.

### Grounded Content Data & Dynamic Routes
- `src/data/industriesData.ts` — 4 verified domain verticals (`logistics`, `hr-and-recruitment`, `finance`, `saas-and-startups`).
- `src/data/technologiesData.ts` — 6 verified core technologies (`react`, `nextjs`, `nodejs`, `typescript`, `react-native`, `postgresql`) with honest tradeoffs.
- `src/app/industries/page.tsx` & `src/app/industries/[slug]/page.tsx` — Industry hub and 4 vertical landing pages.
- `src/app/technologies/page.tsx` & `src/app/technologies/[slug]/page.tsx` — Technology hub and 6 stack landing pages.
- `src/app/work/[slug]/page.tsx` — 3 dedicated technical case study detail pages.
- `src/app/insights/[slug]/page.tsx` — 6 full engineering & software strategy article pages with `Article` JSON-LD.

### SEO Audit & Strategy Documentation
- `reports/seo/01` through `reports/seo/20` (20 audit, competitor, keyword, architecture, validation, and monitoring files).

---

## 2. Modified Files

- `src/app/layout.tsx` — Updated `metadataBase`, default title/description, canonical `SITE_URL`, font `display: "swap"`, and added accessible skip-to-content link.
- `src/proxy.ts` — Redirects both `dhruvisoftwaresolutions.in` and apex `dhruvisoftwaresolutions.com` to `https://www.dhruvisoftwaresolutions.com` (`308`).
- `src/app/robots.ts` — Points to `https://www.dhruvisoftwaresolutions.com/sitemap.xml` and removes `/_next/` disallow so CSS/JS assets remain crawlable.
- `src/app/sitemap.ts` — Outputs all 42 canonical `https://www.dhruvisoftwaresolutions.com/...` URLs with stable `lastModified` dates.
- `src/components/JsonLd.tsx` — Fixed TypeScript types (removed `any`), aligned `Organization`/`WebSite` to `www`, aligned `contactPoint` to `/contact`, and added `BreadcrumbList`, `Service`, `FAQPage`, and `Article` builders.
- `src/data/companyData.ts` — Removed `"Coming soon..!"` placeholder, updated verified metrics & FAQs.
- `src/data/productsData.ts` — Aligned **Neojan** accurately with `https://www.neojan.com` (*Modern HRMS & Task Management — tasks, bugs, HR, payroll, team collaboration*) and refined **Talentgate** copy.
- `src/data/caseStudiesData.ts` — Added overview, objectives, implemented features, QA/security notes, and internal service/tech links without fabricated metrics.
- `src/data/insightsData.ts` — Expanded 3 existing guides and added 3 commercial-support guides with structured sections, dates, and contextual service links.
- `src/data/servicesData.ts` — Deeply enriched all 12 services (especially Custom Software, Mobile App, and Web Application Development) with problems solved, solution types, security/QA practices, related links, and FAQs.
- `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/components/HeroSection.tsx`, `src/components/ProductCard.tsx`, `src/components/ServicesGrid.tsx`, `src/components/WhyChooseUs.tsx`, `src/components/ProcessSection.tsx`, `src/components/TechStack.tsx`, `src/components/CaseStudiesSection.tsx`, `src/components/UiMockups.tsx` — Redesigned for non-AI editorial clarity, removed placeholder text, removed fabricated mockup stats, migrated `<img>` to `next/image`, fixed WCAG AA contrast (`sky-700`/`emerald-700`), fixed heading order, fixed mobile process tabs, and fixed ESLint errors/warnings.
- `src/components/ProjectPlannerForm.tsx` & `src/app/api/contact/route.ts` — Added `htmlFor`/`id` labels, client + server input validation/sanitization, honeypot anti-spam check, honest error reporting on upstream failure, conversion event tracking, and removed `"Currently in Development Phase"` text.
- `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/contact/page.tsx`, `src/app/services/page.tsx`, `src/app/services/[slug]/page.tsx`, `src/app/products/page.tsx`, `src/app/products/neojan/page.tsx`, `src/app/products/talentgate/page.tsx`, `src/app/work/page.tsx`, `src/app/insights/page.tsx`, `src/app/not-found.tsx` — Added canonical metadata, breadcrumbs, proper `<h1>` on `/contact`, search support on `/insights`, and internal cross-linking.
