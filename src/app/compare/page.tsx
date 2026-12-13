import React from "react";
import Link from "next/link";
import { ArrowRight, Scale } from "lucide-react";
import { compareData } from "@/data/compareData";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Neojan Software Comparisons | Jira, Zoho Sprints & ClickUp Alternatives",
  description:
    "Compare Neojan with Jira, Zoho Sprints, and ClickUp on INR pricing, GST billing, QA bug tracking, HR/payroll operations, and agency workflows.",
  path: "/compare",
});

export default function CompareIndexPage() {
  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Compare", href: "/compare" },
          ]}
        />

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
            SOFTWARE COMPARISONS · INDIA &amp; GLOBAL B2B
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Neojan Comparisons
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Honest, side-by-side evaluations comparing our B2B SaaS platform—combining project management, QA tracking, HR/payroll, and INR client invoicing—with popular global tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {compareData.map((item) => (
            <article
              key={item.slug}
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 hover:border-sky-700 transition-colors flex flex-col justify-between space-y-6 shadow-xs"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-sky-700 uppercase tracking-wider">
                  <Scale className="h-4 w-4 shrink-0" />
                  <span>{item.competitorLabel}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                  <Link href={`/compare/${item.slug}`} className="hover:text-sky-700 transition-colors">
                    {item.h1}
                  </Link>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href={`/compare/${item.slug}`}
                  className="inline-flex items-center text-sm font-semibold text-sky-700 hover:text-sky-800 group"
                >
                  <span>Read Full Comparison</span>
                  <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link href="/pricing" className="text-xs font-semibold text-slate-600 hover:text-sky-700">
                  INR Pricing →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">
              Need Free QA Templates Before Switching?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Try our free client-side Bug Report Generator and Production QA Release Checklist.
            </p>
          </div>
          <Link
            href="/tools"
            className="inline-flex items-center px-5 py-3 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors shrink-0"
          >
            <span>Explore Free QA Tools</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
