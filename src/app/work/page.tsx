import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { caseStudiesData } from "@/data/caseStudiesData";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Case Studies & Featured Engineering Work",
  description:
    "Explore Dhruvi Software Solutions' case studies across multi-location logistics software, Talentgate SaaS engineering, and zero-downtime financial portal modernization.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Case Studies", href: "/work" }]} />

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
            Case Studies &amp; Product Engineering
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Featured Case Studies &amp; Projects
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Detailed breakdowns of client domain systems and in-house products—covering business constraints, architecture choices, QA validation, and outcomes.
          </p>
        </div>

        <div className="space-y-8">
          {caseStudiesData.map((cs) => (
            <article
              key={cs.id}
              className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2.5 py-1 rounded bg-sky-50 text-sky-800 border border-sky-200 font-semibold">
                      {cs.engagementType}
                    </span>
                    <span className="text-slate-600 font-medium">{cs.industry}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    <Link href={`/work/${cs.slug}`} className="hover:text-sky-700 transition-colors">
                      {cs.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{cs.summary}</p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {cs.results.map((res, i) => (
                    <div
                      key={i}
                      className="px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200"
                    >
                      <div className="font-bold text-sm text-sky-700">{res.metric}</div>
                      <div className="text-[11px] text-slate-600">{res.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                <div className="space-y-1.5">
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Operational Challenge
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{cs.challenge}</p>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Engineering Solution
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{cs.solution}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-100">
                <div className="flex flex-wrap gap-2">
                  {cs.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/work/${cs.slug}`}
                  className="inline-flex items-center text-sm font-semibold text-sky-700 hover:text-sky-800 shrink-0 group"
                >
                  <span>View Architecture, QA &amp; Security Details</span>
                  <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="p-8 rounded-2xl bg-white border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Facing a Similar Engineering Challenge?
            </h2>
            <p className="text-sm text-slate-600">
              Let us review your current workflow or legacy portal and map out a clear solution.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors shrink-0"
          >
            <CheckCircle2 className="mr-2 h-4 w-4" />
            <span>Start Your Project</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
