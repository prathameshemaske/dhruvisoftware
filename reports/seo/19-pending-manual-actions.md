# 19 — Pending Manual Actions & External Account Requirements

**Date:** 2026-11-27

These items cannot be completed from the local codebase alone and require owner credentials or dashboard access:

1. **Deploy Updated Codebase to Vercel Production:**
   - Push/deploy the updated `main` branch to Vercel so canonical tags, new routes (`/work/[slug]`, `/insights/[slug]`, `/industries/*`, `/technologies/*`), `sitemap.xml`, `robots.txt`, and accessibility fixes go live on `https://www.dhruvisoftwaresolutions.com/`.
2. **Fix `dhruvisoftwaresolutions.in` Redirect Status in Vercel Dashboard:**
   - Live curl showed `https://dhruvisoftwaresolutions.in/` returning `HTTP 307` -> `https://www.dhruvisoftwaresolutions.com/`.
   - In **Vercel Project -> Settings -> Domains**, verify `www.dhruvisoftwaresolutions.com` is the Primary Domain and set `dhruvisoftwaresolutions.in` (and `www.dhruvisoftwaresolutions.in`) to **308 Permanent Redirect** (or route it through Next.js app rather than Vercel's temporary 307).
3. **Google Search Console (GSC) Verification & Sitemap Submission:**
   - Sign in to `https://search.google.com/search-console` using the domain owner account.
   - Add Domain property `dhruvisoftwaresolutions.com` (via DNS TXT record) or URL-prefix `https://www.dhruvisoftwaresolutions.com/`.
   - Submit `https://www.dhruvisoftwaresolutions.com/sitemap.xml`.
   - Use **URL Inspection** on `/`, `/services/custom-software-development`, `/services/mobile-app-development`, and `/services/web-application-development`.
   - Note: Because canonical tags previously pointed to non-www (`https://dhruvisoftwaresolutions.com`), monitor GSC **Pages -> Indexing** over the first 2–4 weeks post-deploy to confirm Google updates canonicals to `www.dhruvisoftwaresolutions.com`.
4. **Google Analytics 4 (GA4) / Google Tag Manager (GTM) Setup:**
   - Create/connect a GA4 property and load `gtag.js` or GTM container in `src/app/layout.tsx` (or via `@next/third-parties/google`) once the Measurement ID (`G-...`) or GTM ID (`GTM-...`) is provided.
   - Custom events (`cta_click`, `project_inquiry_start`, `project_inquiry_submit`, `project_inquiry_error`) are already wired in `src/lib/analytics.ts` and `ProjectPlannerForm.tsx`.
5. **Bing Webmaster Tools:**
   - Import verified GSC property into `https://www.bing.com/webmasters` and submit `https://www.dhruvisoftwaresolutions.com/sitemap.xml`.
6. **Live Domain Email & Social Profiles (Optional Business Ops):**
   - Create a dedicated public business inbox (e.g., `contact@dhruvisoftwaresolutions.com`) and configure `CONTACT_RECIPIENT_EMAIL` in Vercel Environment Variables if moving away from `prathameshmaske007@gmail.com`.
   - Activate official LinkedIn / X profiles and add their URLs to `src/data/companyData.ts` (`socialLinks`) and `src/components/JsonLd.tsx` (`sameAs`) once live.
7. **Live PageSpeed Insights Re-Check Post-Deploy:**
   - Run `https://pagespeed.web.dev/` on `https://www.dhruvisoftwaresolutions.com/` after Vercel deployment to capture field CrUX data once traffic builds.
8. **End-to-End Live Form Submission Smoke Test:**
   - After deploying to Vercel, submit one real inquiry on `https://www.dhruvisoftwaresolutions.com/contact` and confirm the formatted entry arrives in the connected Google Sheet (`entry.1500870667`).
