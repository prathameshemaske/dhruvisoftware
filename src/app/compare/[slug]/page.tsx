import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { compareData } from "@/data/compareData";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd, buildFaqJsonLd } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";

interface CompareDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return compareData.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: CompareDetailPageProps) {
  const { slug } = await params;
  const entry = compareData.find((c) => c.slug === slug);
  if (!entry) return { title: "Comparison Not Found" };

  return buildMetadata({
    title: entry.title,
    description: entry.metaDescription,
    path: `/compare/${entry.slug}`,
  });
}

export default async function CompareDetailPage({ params }: CompareDetailPageProps) {
  const { slug } = await params;
  const entry = compareData.find((c) => c.slug === slug);
  if (!entry) notFound();

  const otherComparisons = compareData.filter((c) => c.slug !== entry.slug);

  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <JsonLd data={buildFaqJsonLd(entry.faqs)} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Compare", href: "/compare" },
            { name: entry.competitorLabel, href: `/compare/${entry.slug}` },
          ]}
        />

        {/* Header */}
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
            {entry.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            {entry.h1}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{entry.summary}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/pricing"
              className="inline-flex items-center px-5 py-3 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors"
            >
              <span>View Neojan INR Pricing</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center px-5 py-3 rounded-lg text-sm font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 transition-colors"
            >
              <span>Book a Product Walkthrough</span>
            </Link>
          </div>
        </header>

        {/* Side-by-Side Table */}
        <section
          aria-labelledby="comparison-table-heading"
          className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs"
        >
          <div className="px-6 py-5 border-b border-slate-200">
            <h2 id="comparison-table-heading" className="text-xl font-bold text-slate-900">
              Side-by-Side Feature &amp; Billing Comparison
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-900">
                  <th className="py-3.5 px-5 font-bold w-1/4">Capability / Criterion</th>
                  <th className="py-3.5 px-5 font-bold text-sky-800 w-3/8">Neojan</th>
                  <th className="py-3.5 px-5 font-bold w-3/8">{entry.competitorLabel}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                {entry.comparisonRows.map((row) => (
                  <tr key={row.feature} className="align-top">
                    <td className="py-4 px-5 font-semibold text-slate-900">{row.feature}</td>
                    <td className="py-4 px-5 bg-sky-50/40">{row.neojan}</td>
                    <td className="py-4 px-5">{row.competitor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Detailed Alternatives Breakdown if present */}
        {entry.alternativesOverview && (
          <section aria-labelledby="alternatives-list-heading" className="space-y-5">
            <h2 id="alternatives-list-heading" className="text-2xl font-extrabold text-slate-900">
              Platform-by-Platform Breakdown (2026)
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {entry.alternativesOverview.map((alt, idx) => (
                <div
                  key={alt.name}
                  className={`rounded-2xl bg-white p-6 border ${
                    idx === 0 ? "border-2 border-sky-700" : "border-slate-200"
                  } space-y-2`}
                >
                  <h3 className="text-lg font-bold text-slate-900">{alt.name}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{alt.positioning}</p>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 pt-1 text-xs text-slate-600">
                    <span>
                      <strong className="text-slate-900">Best for:</strong> {alt.bestFor}
                    </span>
                    <span>
                      <strong className="text-slate-900">Billing:</strong> {alt.billingNote}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Fair Fit Guidance */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">When Neojan Fits Better</h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
              {entry.whenToChooseNeojan.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">
              When {entry.competitorLabel} May Fit Better
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
              {entry.whenToChooseCompetitor.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Info className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQs */}
        <div className="rounded-2xl overflow-hidden border border-slate-200">
          <FaqSection
            title="Comparison Questions"
            faqs={entry.faqs}
            includeSchema={false}
          />
        </div>

        {/* Cross Links & Conversion CTA */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Ready to Try Neojan in INR?</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Start free on Starter (₹0/month up to 5 users) or upgrade to Growth at ₹2,499/month (+ 18% GST, up to 15 users) for unlimited sprints, HR approvals, CRM, and GST INR invoicing.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/pricing"
                className="inline-flex items-center px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors"
              >
                <span>See INR Pricing</span>
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-300 transition-colors"
              >
                <span>Contact Our Team</span>
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-3">
            <h2 className="text-lg font-bold text-slate-900">More Comparisons</h2>
            <ul className="space-y-2 text-xs sm:text-sm">
              {otherComparisons.map((rel) => (
                <li key={rel.slug}>
                  <Link href={`/compare/${rel.slug}`} className="text-sky-700 font-semibold hover:underline">
                    {rel.h1} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
