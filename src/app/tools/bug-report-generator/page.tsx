import React from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BugReportGeneratorTool } from "@/components/BugReportGeneratorTool";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd, buildFaqJsonLd } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Free Bug Report Template Generator (Markdown & Plain Text)",
  description:
    "Generate clean, reproducible Markdown and plain-text QA bug reports with environment, severity, reproduction steps, and expected vs. actual outcomes.",
  path: "/tools/bug-report-generator",
});

const bugToolFaqs = [
  {
    question: "What makes a developer-ready bug report?",
    answer:
      "Every actionable bug report includes environment details, severity, exact reproduction steps, expected behavior, and observed actual behavior.",
  },
  {
    question: "Can I copy the output into GitHub Issues, Jira, or Neojan?",
    answer:
      "Yes. Switch between Markdown and Plain Text modes and click Copy to Clipboard to paste directly into any issue tracker.",
  },
];

export default function BugReportGeneratorPage() {
  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <JsonLd data={buildFaqJsonLd(bugToolFaqs)} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Free QA Tools", href: "/tools" },
            { name: "Bug Report Generator", href: "/tools/bug-report-generator" },
          ]}
        />

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
            FREE QA UTILITY
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Free Bug Report Template Generator
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Standardize issue reports in seconds. Fill out the fields below to produce clean Markdown or plain-text bug reports directly in your browser.
          </p>
        </div>

        <BugReportGeneratorTool />

        <div className="rounded-2xl overflow-hidden border border-slate-200">
          <FaqSection title="Bug Report Generator FAQs" faqs={bugToolFaqs} includeSchema={false} />
        </div>
      </div>
    </div>
  );
}
