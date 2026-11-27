import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudiesData } from "@/data/caseStudiesData";

export function CaseStudiesSection() {
  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
              Case Studies &amp; Product Proof
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Featured Engineering Work
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Practical examples across client domain platforms and our own in-house software engineering.
            </p>
          </div>
          <Link
            href="/work"
            className="text-sm font-semibold text-sky-700 hover:text-sky-800 inline-flex items-center gap-1 shrink-0"
          >
            <span>All case studies</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {caseStudiesData.map((cs) => (
            <article
              key={cs.id}
              className="rounded-xl border border-slate-200 bg-slate-50 p-6 flex flex-col justify-between hover:border-sky-700 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded bg-white text-slate-800 border border-slate-200 font-semibold">
                    {cs.engagementType}
                  </span>
                  <span className="text-slate-600 font-medium">{cs.industry}</span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 leading-snug">
                  <Link href={`/work/${cs.slug}`} className="hover:text-sky-700 transition-colors">
                    {cs.title}
                  </Link>
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{cs.summary}</p>

                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-200">
                  {cs.results.map((res, i) => (
                    <div key={i} className="text-left">
                      <div className="font-bold text-xs sm:text-sm text-sky-700">{res.metric}</div>
                      <div className="text-[11px] text-slate-600 leading-tight mt-0.5">{res.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-slate-200">
                <Link
                  href={`/work/${cs.slug}`}
                  className="inline-flex items-center text-xs sm:text-sm font-semibold text-sky-700 hover:text-sky-800 group"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
