# 21 — Existing Asset Inventory & Future Asset Requirements

**Date:** 2026-11-27  
**Company:** Dhruvi Software Solutions (`https://www.dhruvisoftwaresolutions.com/`)

---

## 1. Existing Repository Asset Inventory & Usage Decisions

Every image and icon asset in `public/` and `src/app/` was inspected by file dimensions, byte size, and visual quality before deciding whether to reuse or replace it.

| File Path | Dimensions / Size | Visual Assessment | Current Status & Rationale |
| :--- | :--- | :--- | :--- |
| `public/brand-symbol.png` | `150x168` (24 KB) | Clean Dhruvi ribbon symbol on light background | **Reused** in `Navbar.tsx` (`next/image`) and `src/app/opengraph-image.tsx`. |
| `public/brand-symbol-transparent.png` | `150x168` (24 KB) | Transparent Dhruvi ribbon symbol | **Reused** in `Footer.tsx` (`next/image`) on dark slate footer. |
| `public/brand-logo-full.png` | `435x185` (101 KB) | Clean horizontal wordmark + tagline lockup | **Reused** on `/about` (`next/image`) in Brand Identity Showcase. |
| `public/brand-banner.png` | `500x220` (156 KB) | Clean "Ideas into Impact" brand graphic | **Reused** on `/about` (`next/image`). *(Skipped as social OG image because 500x220 is below 1200x630; replaced for OG by dynamic `src/app/opengraph-image.tsx`.)* |
| `public/neojan-icon.png` | `150x150` (28 KB) | Crisp Neojan purple "N" icon | **Reused** in `Navbar.tsx`, `Footer.tsx`, and `ProductCard.tsx` (`next/image`). |
| `public/neojan-card-header.png` | `430x175` (88 KB) | Crisp Neojan horizontal lockup + tagline | **Reused** on `/products/neojan` (`next/image`). |
| `public/talentgate-icon.png` | `150x150` (27 KB) | Crisp Talentgate green "T" icon | **Reused** in `Navbar.tsx`, `Footer.tsx`, and `ProductCard.tsx` (`next/image`). |
| `public/talentgate-card-header.png` | `430x175` (91 KB) | Crisp Talentgate horizontal lockup + tagline | **Reused** on `/products/talentgate` (`next/image`). |
| `public/icon-192x192.png`, `icon-96x96.png`, `favicon-48x48.png`, `apple-icon.png`, `favicon.ico`, `src/app/icon.png`, `src/app/apple-icon.png`, `src/app/favicon.ico` | Multi-res (2–24 KB) | Clean icon & favicon set | **Reused** across App Router metadata & head icons. |
| `public/products-suite-row.png`, `public/app-suite-grid.png` | `450x130`, `460x140` | Text on right edge is clipped (`FOR PEOP... / BY SOFTW...`) | **Not Used** — clipped copy degrades visual trust. |
| `public/dhruvi-impact-logo.png` | `500x160` (141 KB) | Tight crop clipping right edge of wordmark | **Not Used** — replaced by clean `brand-logo-full.png`. |
| `public/essence-innovate.png`, `essence-collaborate.png`, `essence-grow.png`, `essence-impact.png` | `34x34` (2 KB) | Low-resolution blurry raster icons | **Not Used** — replaced by crisp vector `lucide-react` icons & SVG diagrams. |
| `public/logo-dark*.png`, `logo-primary*.png`, `logo-icon.png`, `logo-symbol.png`, `app-icon.png`, `neojan-symbol.png`, `talentgate-symbol.png`, `favicon-cropped.png`, `favicon.png` | Older/duplicate variants | Superseded by `brand-symbol*.png` and `neojan-icon.png` / `talentgate-icon.png` | **Retained in repo** (not deleted) to avoid breaking external references; standardized active components on the crispest variants. |
| `public/next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg` | Starter SVGs | Default `create-next-app` template assets | **Not Used** on public pages. |

---

## 2. How Missing Photography & Screenshots Were Handled Safely

- All UI previews (`NeojanDashboardMockup`, `TalentgateDashboardMockup`) are explicitly labeled **"Design Illustration"** with a bottom caption clarifying they are conceptual diagrams—never passed off as live customer screenshots.
- Case study detail pages (`/work/[slug]`) and the homepage blueprint use **original inline SVG system architecture diagrams** (`src/components/VisualAssetSlot.tsx` and `src/components/UiMockups.tsx`) paired with structured typography and clean whitespace.
- `<VisualAssetSlot />` accepts `imageSrc`, `imageAlt`, `imageWidth`, and `imageHeight` props so authentic screenshots can be dropped in later with zero layout rework.

---

## 3. Future Asset Requirements (Recommended Collection Roadmap)

| Priority | Asset Needed | Why It Is Needed | Target Component / Slot | Recommended Specs |
| :---: | :--- | :--- | :--- | :--- |
| **P0** | **Authentic Neojan Screenshots (3–4 views)** | Live product proof dramatically improves buyer trust and conversion vs. conceptual mockups. Capture sanitized demo workspace views for Task/Bug Board, HRMS Directory, and Payroll Summary. | `ProductCard.tsx`, `/products/neojan` (`VisualAssetSlot` or tab showcase) | `1440x900` or `1200x750` PNG/WebP, light mode, anonymized demo data |
| **P0** | **Authentic Talentgate Screenshots (2–3 views)** | Shows real progress toward launch and validates UI craftsmanship on `/products/talentgate` and `/work/recruitment-platform-scaling`. | `/products/talentgate`, `/work/recruitment-platform-scaling` (`VisualAssetSlot`) | `1440x900` PNG/WebP, anonymized candidate names |
| **P1** | **Sanitized Case Study Visuals / Anonymized Portal Captures** | Replaces abstract SVG diagrams on `/work/supply-chain-automation` and `/work/fintech-portal-modernization` once client approval or demo equivalents exist. | `/work/[slug]/page.tsx` (`VisualAssetSlot imageSrc=...`) | `1200x675` (16:9) PNG/WebP, no real client PII |
| **P1** | **Vector Master Logos (`.svg`)** | Current brand logos are small rasters (`150x168`, `435x185`). Vector SVGs render razor-sharp on retina displays, PDFs, and print. | `Navbar.tsx`, `Footer.tsx`, `/about` | Clean SVG with outlined text & transparent background |
| **P2** | **Leadership & Engineering Team Photography** | Real team photos on `/about` and `/contact` strengthen B2B E-E-A-T and buyer confidence for international clients hiring remotely. | `/about/page.tsx`, `/contact/page.tsx` | Natural-light editorial portraits (`1200x800` WebP/JPG), zero stock-photo clichés |
| **P2** | **High-Resolution 1200×630 Brand OG Banner** | Allows bespoke static social share cards per service pillar alongside dynamic `opengraph-image.tsx`. | `src/app/opengraph-image.tsx` / route-level `opengraph-image.png` | `1200x630` PNG |
| **P3** | **Mobile App Demo Screens (React Native)** | Concrete mobile UI examples for `/services/mobile-app-development` and `/technologies/react-native`. | `/services/mobile-app-development` (`VisualAssetSlot`) | `1080x1920` framed device mockups (2–3 screens side by side) |
