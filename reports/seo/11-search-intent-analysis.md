# 11 — Global Search Intent & International Market Analysis

**Date:** 2026-11-27  
**Target Markets Evaluated:** USA, UK, Canada, Australia, India, UAE, Germany (English-language B2B queries)

---

## 1. Search Intent Breakdown

1. **Transactional / High-Intent Commercial (`P0` & `P1`):**
   - Queries such as *"custom software development company"*, *"mobile app development company"*, *"web application development company"*, *"SaaS development company"*, and *"MVP development company"*.
   - **Buyer Mindset:** Founders, CTOs, COOs, and product leads actively shortlisting engineering partners. They evaluate technical clarity, real product/case study proof, ownership terms (100% source code/IP), and friction-free project scoping.
   - **SERP Requirement:** Dedicated service landing pages with concrete scope, architecture, QA/security practices, verified proof, FAQs, and immediate consultation CTAs.

2. **Technical Investigation (`P2` — Technologies & Industries):**
   - Queries such as *"Next.js development company"*, *"React Native app development company"*, *"PostgreSQL database architecture"*, or *"logistics inventory software development"*.
   - **Buyer Mindset:** Technical leads validating whether a vendor genuinely knows their target stack or business domain—and looking for honest architectural tradeoffs rather than hype.

3. **Problem-Aware Informational (`P3` — Insights):**
   - Queries such as *"custom software vs off-the-shelf"*, *"React vs Next.js for web apps"*, *"how to modernize legacy software without downtime"*.
   - **Buyer Mindset:** Early-to-mid-funnel buyers framing build-vs-buy or architecture decisions before requesting quotes. Articles must answer the question rigorously and route readers naturally to the matching service page.

---

## 2. International Country-Specific Page Assessment (Phase 3 / Phase 14 Gate)

**Decision: Do NOT create separate country-specific landing pages (`/us/`, `/uk/`, `/uae/`, `/au/`, `/ca/`) at this stage.**

**Rationale:**
1. **No Verified Local Offices Outside India:** Dhruvi Software Solutions operates from Maharashtra, India (`companyData.ts`). Creating local pages claiming presence in New York, London, Dubai, or Sydney without local offices, addresses, or local phone numbers violates Google's doorway-page policies and Master Prompt Rule 11 & Phase 14 ("Do not create fake international offices or claim local presence where none exists").
2. **Global English Positioning Wins Without Fragmentation:** Global buyers in the US, UK, Canada, Australia, UAE, and Europe routinely search in English and hire international product engineering partners when the website clearly communicates remote collaboration, overlapping communication hours, transparent milestone delivery, and 100% IP ownership.
3. **Domain Authority Focus:** Consolidating authority onto a single canonical English architecture (`https://www.dhruvisoftwaresolutions.com/`) avoids diluting crawl budget and link equity across near-duplicate regional pages.
4. **Re-evaluation Trigger:** Revisit `en-us`, `en-gb`, or `en-ae` localized pages with `hreflang` only if Dhruvi establishes physical regional entities/offices or Search Console data demonstrates high-impression regional demand requiring distinct currency/compliance/local offerings.
