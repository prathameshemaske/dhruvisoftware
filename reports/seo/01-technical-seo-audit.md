# 01 — Technical SEO Audit: Dhruvi Software Solutions

**Audit Date:** 2026-11-27  
**Target Website:** `https://www.dhruvisoftwaresolutions.com/`  
**Repository Audited:** `d:\Prathamesh\My Projects\Dhruvi Software Solutions`  
**Audited By:** Senior Technical SEO & Full-Stack Engineering Review

---

## 1. Executive Technical Summary

Dhruvi Software Solutions runs on **Next.js 16.3.4** (App Router with Turbopack), **React 19.2.8**, **TypeScript 5**, and **Tailwind CSS v4**, hosted on **Vercel** (`Server: Vercel`, `Strict-Transport-Security: max-age=63072000`). While the site has a fast baseline static build and clean URLs, the audit uncovered several critical technical SEO, content, accessibility, and conversion issues that limit global organic visibility and lead generation.

### Critical & High-Priority Findings

| Severity | Finding | Evidence | Impact |
| :--- | :--- | :--- | :--- |
| **Critical** | **Canonical & Sitemap Hostname Mismatch** | Live `https://dhruvisoftwaresolutions.com/` returns `HTTP 308` -> `https://www.dhruvisoftwaresolutions.com/`, yet `layout.tsx`, `robots.ts`, `sitemap.ts`, and `JsonLd.tsx` hardcode `https://dhruvisoftwaresolutions.com` (non-www). | Every canonical tag, `og:url`, and sitemap `<loc>` points to a redirecting non-canonical URL, sending conflicting indexation signals to Google and Bing. |
| **Critical** | **Contact Form False-Success Bug & Placeholder Copy** | `ProjectPlannerForm.tsx` sets `formSubmitted = true` inside `finally` even on failed requests, displays `"We Will Serve You ASAP — Currently in Development Phase"`, and Footer/Contact show `"Coming soon..!"` for email. `api/contact/route.ts` always returns `200 { success: true }` regardless of upstream delivery. | High bounce/trust loss for international B2B prospects; silent lead loss if upstream endpoints fail. |
| **High** | **Missing `<h1>` on `/contact`** | Live crawl of `/contact` shows `"h1": ""`; `ProjectPlannerForm.tsx` uses `<h2>` for the main page heading. | Weak primary topical signal and accessibility violation on the primary conversion page. |
| **High** | **Duplicate Brand Name in `<title>` Tags** | `layout.tsx` uses `template: "%s | Dhruvi Software Solutions"`, while `/about`, `/services`, `/work`, and `/insights` include `| Dhruvi Software Solutions` in their page `title`, producing `... | Dhruvi Software Solutions | Dhruvi Software Solutions` (64–92 chars). | Title truncation in SERPs and diluted keyword prominence. |
| **High** | **Missing Open Graph `og:image` & Page-Specific `og:url`** | All 21 crawled indexable URLs return `ogImage: false` and inherit root `og:url: "https://dhruvisoftwaresolutions.com"`. | Poor social/LinkedIn/Slack link previews and inaccurate canonical sharing URLs. |
| **High** | **Thin Service, Case Study & Unlinked Insights Architecture** | `/services/[slug]` pages average 143–172 words; `/insights` has 3 unclickable article cards (138 words total) with no `/insights/[slug]` URLs; `/work` has 370 words total with no `/work/[slug]` detail routes; zero `/industries` or `/technologies` pages. | Insufficient topical depth and semantic coverage to compete globally for high-intent commercial keywords. |
| **High** | **ESLint Build-Gate Failure (5 Errors, 18 Warnings)** | `npm run lint` exits `1` due to `react/no-unescaped-entities`, `@typescript-eslint/no-explicit-any` in `JsonLd.tsx`, and `react-hooks/set-state-in-effect` in `Navbar.tsx`, plus 18 warnings (`<img>` tags, unused imports). | Fails CI code quality checks and degrades image optimization. |
| **Medium** | **Lighthouse Accessibility Score 91 (Contrast, Heading Order, Form Labels)** | Lighthouse Mobile/Desktop flagged 28+ contrast failures (`sky-600` `#0084d1` = 4.02:1 vs 4.5:1 required; `emerald-600` = 3.49:1), skipped heading levels (`H1` -> `H4`), and `<select>` missing an associated `<label>`. | Reduces accessibility compliance and usability. |
| **Medium** | **Inaccurate Product Description for Neojan & Unverified Tech Claims** | Live `https://www.neojan.com` title/description states `"Modern HRMS & Task Management"` (tasks, bugs, HR, payroll, team collaboration), whereas `productsData.ts` & `UiMockups.tsx` describe inventory/warehouses with fabricated numbers (`48,290`, `+99.4%`, `12 Days (40% faster)`). `TechStack.tsx` lists Swift/Kotlin/Flutter/.NET/Kubernetes despite no supporting evidence in service pages. | Credibility and factual accuracy risk; violates strict anti-fabrication guidelines. |
| **Medium** | **Secondary Domain Redirect Status (`307` vs `301`/`308`)** | Live `https://dhruvisoftwaresolutions.in/` returned `HTTP 307` redirecting to `https://www.dhruvisoftwaresolutions.com/` (while `next.config.ts` configures `permanent: true` and `proxy.ts` sets `301`). | Depending on Vercel domain-level redirect order, `307` is temporary rather than permanent. |

---

## 2. Repository & Stack Inspection (Section 4.1)

| Component | Implementation Details |
| :--- | :--- |
| **Framework** | Next.js `16.3.4` (App Router, Turbopack), React `19.2.8`, TypeScript `5.x` |
| **Styling** | Tailwind CSS `^4` via `@tailwindcss/postcss`, `globals.css` (`#f8fafc` background, `#0f172a` text) |
| **Animations & Icons** | `framer-motion ^13.2.0` (listed in `package.json` but unused in components), `lucide-react ^1.44.0` |
| **Rendering Strategy** | Static/SSG (`○` Static for `/`, `/about`, `/products`, `/products/neojan`, `/products/talentgate`, `/services`, `/work`, `/insights`, `/contact`; `●` SSG via `generateStaticParams` for 12 `/services/[slug]` routes; `ƒ` Dynamic for `/api/contact` and `src/proxy.ts`) |
| **Fonts** | `next/font/google` (`Inter` -> `--font-sans`, `Plus_Jakarta_Sans` -> `--font-heading`) in `src/app/layout.tsx` (note: offline builds fail unless Google Fonts is reachable; online production build succeeds) |
| **Images** | Raw `<img>` tags in `Navbar.tsx`, `Footer.tsx`, `ProductCard.tsx` without `width`/`height` or Next.js Image optimization; unused `Image` import in `about/page.tsx` |
| **Metadata** | Root `metadata` in `src/app/layout.tsx`; per-page `metadata` or `generateMetadata` in `page.tsx` files; `alternates.canonical: "./"` inherited from root (resolving against wrong `metadataBase`) |
| **Sitemap & Robots** | `src/app/sitemap.ts` (21 URLs, uses `new Date()` for `lastModified` on every build, non-www base URL); `src/app/robots.ts` (allows `/`, disallows `/api/` and `/_next/`, non-www sitemap URL) |
| **Structured Data** | `src/components/JsonLd.tsx`: `Organization` + `WebSite` (with `SearchAction` pointing to `/insights?q=...` which is NOT implemented!) in `layout.tsx`; `SoftwareApplication` on `/products/neojan` and `/products/talentgate`. Missing `Service`, `BreadcrumbList`, `Article`, and `CollectionPage` schemas. |
| **Redirects & Proxy** | `next.config.ts` redirects `dhruvisoftwaresolutions.in` -> `www.dhruvisoftwaresolutions.com` (`permanent: true`); `src/proxy.ts` also redirects `dhruvisoftwaresolutions.in` with `301`. Vercel platform redirects apex `dhruvisoftwaresolutions.com` -> `www.dhruvisoftwaresolutions.com` (`308`) and `http://` -> `https://` (`308`). |
| **Contact Form & API** | Client component `ProjectPlannerForm.tsx` posts JSON to `POST /api/contact` (`src/app/api/contact/route.ts`), which forwards formatted text to a Google Form (`entry.1500870667`) and attempts background dispatch to `formsubmit.co`. |
| **Analytics & Search Console** | **None configured** in codebase (no GA4, GTM, Vercel Analytics, or Search Console verification tag found). Requires external owner access. |
| **Hosting & Deployment** | Hosted on **Vercel** (confirmed by `Server: Vercel`, `X-Vercel-Cache: HIT`, `X-Vercel-Id: bom1::...` response headers). |
| **Automated Tests** | No unit/integration test suite configured in `package.json`; only `lint` (`eslint`) and `build` (`next build`). |

---

## 3. Technical SEO Validation Checklist (Section 4.3)

| Check | Status | Notes |
| :--- | :--- | :--- |
| **HTTP -> HTTPS** | Pass (`308`) | `http://www.dhruvisoftwaresolutions.com/` redirects `308` to `https://www.dhruvisoftwaresolutions.com/`. |
| **WWW vs Non-WWW** | **Fail (Canonical Mismatch)** | Apex `https://dhruvisoftwaresolutions.com/` `308`-redirects to `www`, but all canonicals/sitemaps emit non-www. |
| **Secondary Domain (`.in`)** | Partial (`307`) | `https://dhruvisoftwaresolutions.in/` returned `307` -> `https://www.dhruvisoftwaresolutions.com/` (likely Vercel domain redirect); should be `301`/`308` permanent at Vercel Domain Settings. |
| **Robots.txt** | **Needs Fix** | Accessible `200 OK`; allows `/`, disallows `/api/` and `/_next/` (blocking `/_next/` is fine for app routes, though `/_next/static/` assets should never be blocked—note Lighthouse/Googlebot needs JS/CSS; best to disallow only `/api/` and remove `/_next/` disallow to avoid blocking CSS/JS chunks!). Sitemap URL uses non-www. |
| **XML Sitemap** | **Needs Fix** | Accessible `200 OK`; 21 URLs, all non-www (`https://dhruvisoftwaresolutions.com/...`), dynamic `new Date()` `lastmod` on every build, missing `/work/[slug]`, `/insights/[slug]`, `/industries/*`, `/technologies/*`. |
| **404 Handling** | Pass (Status) / **Needs Fix (Meta)** | Unknown route returns `404` and `<meta name="robots" content="noindex">`, though `not-found.tsx` inherits homepage title/meta and emits canonical `/_not-found`. |
| **Meta Robots** | Pass | All 21 public URLs output `index, follow`. |
| **Open Graph & Twitter** | **Fail** | Missing `og:image`, `twitter:image`, and route-specific `og:url` on all pages. |
| **Structured Data** | **Partial / Errors** | `WebSite.potentialAction` points to unimplemented `/insights?q={search_term_string}`; `Organization` uses `contact@dhruvisoftwaresolutions.com` while UI says `"Coming soon..!"`; no `Service`, `BreadcrumbList`, or `Article` schema. |
| **Breadcrumbs** | **Partial** | Present only on `/products/neojan`, `/products/talentgate`, and `/services/[slug]` without `BreadcrumbList` schema or `aria-label="Breadcrumb"`. |
| **Image Alt & Sizing** | **Needs Fix** | `alt` attributes exist, but `<img>` lacks explicit `width`/`height` and Next.js WebP/AVIF optimization. |
| **GSC & GA4** | **Unverified / Missing** | No tracking scripts or verification tokens in codebase; requires owner credentials. |

---

## 4. Checks Requiring External Account Access

1. **Google Search Console (GSC):** Index coverage, crawl stats, manual actions, Core Web Vitals field data, and international query performance cannot be checked without owner GSC access.
2. **Google Analytics 4 (GA4) / GTM:** No property ID or access available; baseline traffic and conversion rate are unverified.
3. **Vercel Domain Settings:** Confirm `dhruvisoftwaresolutions.in` domain redirect in Vercel dashboard is set to permanent (`308`/`301`) rather than `307`, and `www.dhruvisoftwaresolutions.com` is the Primary Domain.
4. **Google PageSpeed Insights API:** Anonymous public quota was exceeded at audit time (`Quota exceeded for quota metric 'Queries'`), so real-browser **Lighthouse CLI** (Mobile & Desktop) was executed directly against the live production URL instead.
