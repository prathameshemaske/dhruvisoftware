# 18 — Global & International SEO Strategy

**Date:** 2026-11-27  
**Canonical Site:** `https://www.dhruvisoftwaresolutions.com/`  
**Primary Language:** English (`en`)  
**Priority Target Markets:** United States, United Kingdom, Canada, Australia, India, United Arab Emirates, and English-language B2B markets across Europe

---

## 1. Strategic Positioning for International Markets

1. **Single Canonical Global Architecture (No Doorway Country Pages):**
   - Dhruvi Software Solutions operates from Maharashtra, India and serves international clients remotely.
   - Because there are no verified physical offices outside India, publishing cloned `/us/`, `/uk/`, `/uae/`, or `/au/` landing pages would risk Google doorway-page penalties and violate brand authenticity.
   - Instead, all authority consolidates onto one fast, canonical English domain (`https://www.dhruvisoftwaresolutions.com/`).

2. **Trust Signals That Convert International B2B Buyers:**
   - **100% Source Code & IP Ownership:** Highlighted clearly in the Hero, About, Services, and Consultation sections.
   - **Real Product-Operating Proof:** Live **Neojan** (`www.neojan.com`) and upcoming **Talentgate** prove engineering discipline beyond one-off agency work.
   - **Overlapping Remote Collaboration:** Explicit communication of remote collaboration across US, UK, EU, UAE, and APAC time zones, plus mutual NDA availability prior to technical discovery.
   - **Honest Capability Framing:** Cross-platform iOS/Android mobile delivery is honestly scoped to React Native & TypeScript rather than overclaiming native Swift/Kotlin teams.

3. **When to Revisit Country-Specific URLs (`hreflang`):**
   - Only introduce regional landing pages (`en-us`, `en-gb`, `en-ae`) with reciprocal `hreflang` and `x-default` if Dhruvi establishes physical regional entities/offices or Google Search Console demonstrates sustained country-specific query divergence requiring localized compliance/pricing pages.

---

## 2. 90-Day Post-Launch Monitoring & Growth Plan

### Days 1–30: Indexation, Canonical Consolidation & Telemetry Setup
- Deploy updated Next.js build to Vercel and verify `https://www.dhruvisoftwaresolutions.com/sitemap.xml` (39 URLs) and `robots.txt`.
- Verify `www.dhruvisoftwaresolutions.com` domain property in **Google Search Console (GSC)** and **Bing Webmaster Tools**; submit `sitemap.xml`.
- Request indexing for `/` and the 3 core service pages (`/services/custom-software-development`, `/services/mobile-app-development`, `/services/web-application-development`).
- Connect **Google Analytics 4 (GA4)** / **Google Tag Manager (GTM)** to capture the already-instrumented `project_inquiry_start`, `project_inquiry_submit`, `project_inquiry_error`, and `cta_click` events.
- Confirm in Vercel Domain Settings that `dhruvisoftwaresolutions.in` redirects permanently (`308`/`301`, not `307`) to `https://www.dhruvisoftwaresolutions.com/`.

### Days 31–60: Query Diagnostics, CTR & Content Expansion
- Audit GSC Performance report by **Page**, **Query**, and **Country** (US, UK, CA, AU, IN, UAE).
- Identify high-impression, low-CTR titles/meta descriptions and refine copy where SERP intent differs.
- Publish 2 additional practical technical guides under `/insights/` based on real query impressions (e.g., *How Much Does Custom Business Software Cost?* and *Multi-Tenant SaaS Database Isolation Patterns*).
- Add verified client testimonials or named case study metrics **only** as clients explicitly approve publication.

### Days 61–90: Authority Building & Conversion Optimization
- Review GA4 conversion funnel (`project_inquiry_start` -> `project_inquiry_submit`) by landing page and country.
- Expand `/work/[slug]` case studies with real, approved architectural diagrams or product screenshots as client permissions allow.
- Build credible off-site profiles (Clutch, GitHub, LinkedIn Company Page, and Neojan cross-linking) to strengthen entity authority for `Dhruvi Software Solutions`.

### Core KPIs to Track Ongoing
- Organic impressions & clicks (overall and non-branded)
- Average position for P0/P1 service URLs
- Country-level visibility (US, UK, CA, AU, UAE, IN)
- Service-page organic sessions
- Qualified project inquiries (`project_inquiry_submit`) & organic inquiry conversion rate
