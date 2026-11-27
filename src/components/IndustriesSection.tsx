import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industriesData } from "@/data/industriesData";

export function IndustriesSection() {
  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
              Domain Experience
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Industries We Build Software For
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We focus on business domains backed directly by our in-house products and engineering case studies.
            </p>
          </div>
          <Link
            href="/industries"
            className="text-sm font-semibold text-sky-700 hover:text-sky-800 inline-flex items-center gap-1 shrink-0"
          >
            <span>Explore industry solutions</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {industriesData.map((industry) => (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              className="p-6 rounded-xl bg-white border border-slate-200 hover:border-sky-700 transition-colors flex flex-col justify-between group"
            >
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                  {industry.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {industry.intro}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-sky-700">
                <span>View solutions</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
