# 14 — Structured Data (JSON-LD) Validation Report

**Validation Date:** 2026-11-27  
**Validated Across:** All 42 canonical URLs served by `next start` production build

---

## 1. JSON-LD Schemas Implemented

| Schema Type | Scope / Route(s) | Key Properties | Validation Status |
| :--- | :--- | :--- | :--- |
| **`Organization`** | Global (`src/app/layout.tsx`) | `name`, `url` (`https://www.dhruvisoftwaresolutions.com`), `logo`, `foundingDate` (`2021`), `address` (`Maharashtra, IN`), `contactPoint` (`url: .../contact`, `contactType: sales`) | **Valid JSON-LD** across 42/42 URLs |
| **`WebSite`** | Global (`src/app/layout.tsx`) | `name`, `url`, `potentialAction` (`SearchAction` targeting `/insights?q={search_term_string}`—now backed by live `?q=` filtering on `/insights`) | **Valid JSON-LD** across 42/42 URLs |
| **`Service`** | `/services/[slug]` (12 routes) | `name`, `serviceType`, `description`, `url`, `provider` (`Organization`), `areaServed` (`Worldwide`) | **Valid JSON-LD** across 12/12 service URLs |
| **`FAQPage`** | `/`, `/services/[slug]`, `/industries/[slug]`, `/technologies/[slug]` | `mainEntity` questions & answers matching 100% of visible on-page FAQs | **Valid JSON-LD** (note: Google restricts FAQ rich snippets primarily to authoritative government/health sites; implemented cleanly for structured understanding without assuming rich snippet guarantees) |
| **`BreadcrumbList`** | All non-home pages (`Breadcrumbs.tsx`) | `itemListElement` with sequential `position`, `name`, and canonical `https://www.dhruvisoftwaresolutions.com/...` URLs | **Valid JSON-LD** across all subpages |
| **`SoftwareApplication`** | `/products/neojan`, `/products/talentgate` | `name`, `applicationCategory`, `operatingSystem`, `url`, `description`, `author` (`Organization`) | **Valid JSON-LD** across 2/2 product pages |
| **`Article`** | `/insights/[slug]` (6 routes) | `headline`, `description`, `url`, `mainEntityOfPage`, `datePublished`, `dateModified`, `author`, `publisher` | **Valid JSON-LD** across 6/6 article URLs |

---

## 2. Anti-Spam & Accuracy Compliance Check

- Zero fake `AggregateRating` or `Review` schemas.
- Zero fake office addresses, unverified phone numbers, or fabricated pricing offers.
- Removed unverified `contact@dhruvisoftwaresolutions.com` from `Organization.contactPoint` (replaced with canonical `/contact` URL until a live corporate inbox is provisioned).
- Every `FAQPage` item mirrors visible text on the exact same page.
- Automated `JSON.parse` validation confirmed `0` parse errors across all 42 pages (`invalidJsonLd: []`).
