# 12 — Proposed Website Information Architecture

**Date:** 2026-11-27  
**Canonical Host:** `https://www.dhruvisoftwaresolutions.com`

---

## 1. Architecture Decisions & Existing URL Preservation

1. **Preserve Existing `/services/[slug]` Canonical URLs (Zero Cannibalization):**
   - All 12 existing service pages already live at `/services/[slug]`, including the 3 flagship core pages:
     - `/services/custom-software-development` (P0)
     - `/services/mobile-app-development` (P0)
     - `/services/web-application-development` (P0)
   - Rather than creating competing root-level duplicates (e.g., `/custom-software-development` alongside `/services/custom-software-development`), we **preserve and enrich** the existing `/services/[slug]` URLs as the single canonical destinations. No redirects are needed because existing URLs remain intact and indexed.
2. **Expand Proof, Authority & Intent Coverage Without Thin Bloat:**
   - **Add `/work/[slug]` (3 dedicated case study pages)** from existing `caseStudiesData` so every homepage and `/work` card resolves to a deep technical case study.
   - **Add `/insights/[slug]` (6 engineering & buying guides)** starting with the 3 existing `insightsData` guides + 3 high-priority commercial-support guides.
   - **Add `/industries` + `/industries/[slug]` (4 grounded verticals)** backed directly by Dhruvi's case studies and products (`logistics`, `hr-and-recruitment`, `finance`, `saas-and-startups`).
   - **Add `/technologies` + `/technologies/[slug]` (6 verified stack pages)** backed by Dhruvi's active production stack (`react`, `nextjs`, `nodejs`, `typescript`, `react-native`, `postgresql`).

---

## 2. Complete Target URL Tree

```text
https://www.dhruvisoftwaresolutions.com/
├── /                                              (Homepage — Global Software, Web & Mobile App Development + Products)
├── /about                                         (Company Philosophy, Product-Led Engineering & Ownership)
├── /contact                                       (Project Inquiry Form with H1, Validation & Honest Error Handling)
├── /products                                      (In-House Software Products Overview)
│   ├── /products/neojan                           (Neojan — Live HRMS, Payroll & Task Management Platform)
│   └── /products/talentgate                       (Talentgate — Recruitment & ATS Suite, Launching Soon)
├── /services                                      (Services Directory — 3 Core Pillars + 9 Supporting Services)
│   ├── /services/custom-software-development      (P0 Core Service #1)
│   ├── /services/mobile-app-development           (P0 Core Service #2)
│   ├── /services/web-application-development      (P0 Core Service #3)
│   ├── /services/saas-development                 (P1 Supporting)
│   ├── /services/mvp-development                  (P1 Supporting)
│   ├── /services/product-engineering              (P1 Supporting)
│   ├── /services/enterprise-software-development  (P1 Supporting)
│   ├── /services/api-integration                  (P1 Supporting)
│   ├── /services/cloud-devops                     (P1 Supporting)
│   ├── /services/software-modernization           (P1 Supporting)
│   ├── /services/ui-ux-design                     (P1 Supporting)
│   └── /services/maintenance-support              (P1 Supporting)
├── /industries                                    (Industries Hub)
│   ├── /industries/logistics                      (Logistics & Warehouse Operations)
│   ├── /industries/hr-and-recruitment             (HR, Payroll & Recruitment Systems)
│   ├── /industries/finance                        (Financial Dashboards & Reporting Portals)
│   └── /industries/saas-and-startups              (SaaS Platforms & Startup MVPs)
├── /technologies                                  (Verified Core Engineering Stack Hub)
│   ├── /technologies/react
│   ├── /technologies/nextjs
│   ├── /technologies/nodejs
│   ├── /technologies/typescript
│   ├── /technologies/react-native
│   └── /technologies/postgresql
├── /work                                          (Case Studies & Engineering Proof Hub)
│   ├── /work/supply-chain-automation
│   ├── /work/recruitment-platform-scaling
│   └── /work/fintech-portal-modernization
└── /insights                                      (Engineering Guides & Technical Articles Hub)
    ├── /insights/custom-vs-off-the-shelf-software
    ├── /insights/saas-mvp-development-guide
    ├── /insights/legacy-software-modernization-guide
    ├── /insights/react-vs-nextjs-for-web-applications
    ├── /insights/cross-platform-mobile-app-development-guide
    └── /insights/api-integration-best-practices-for-business-systems
```

Total indexable canonical URLs: **39 URLs** (100% substantive, zero empty/doorway pages, zero duplicate intent).
