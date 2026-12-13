import React from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd, buildFaqJsonLd } from "@/components/JsonLd";
import { QaReleaseChecklistTool } from "@/components/QaReleaseChecklistTool";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Interactive QA & Production Release Checklist",
  description:
    "Verify Functional/Auth, API & Webhooks, Security Headers, Performance/SEO, and Billing/GST readiness before deploying web apps, and export a Markdown summary.",
  path: "/tools/qa-release-checklist",
});

const checklistFaqs = [
  {
    question: "What categories should be verified before a production software release?",
    answer:
      "At minimum, verify functional/auth flows, API/webhook validation, HTTP security headers, mobile/SEO readiness, and billing/GST accuracy.",
  },
  {
    question: "Can I add custom sprint checks and export the summary?",
    answer:
      "Yes. Add custom checks under any category and click Export Markdown Summary to copy the formatted checklist for pull requests or release sign-offs.",
  },
];

export default function QaReleaseChecklistPage() {
  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <JsonLd data={buildFaqJsonLd(checklistFaqs)} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Free QA Tools", href: "/tools" },
            { name: "QA Release Checklist", href: "/tools/qa-release-checklist" },
          ]}
        />

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
            FREE RELEASE QA UTILITY
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Interactive QA &amp; Production Release Checklist
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Audit production deployments systematically across auth, APIs, security headers, SEO performance, and INR billing—and export a clean Markdown sign-off summary.
          </p>
        </div>

        <QaReleaseChecklistTool />

        <div className="rounded-2xl overflow-hidden border border-slate-200">
          <FaqSection title="QA Checklist FAQs" faqs={checklistFaqs} includeSchema={false} />
        </div>
      </div>
    </div>
  );
}
