import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { companyData } from "@/data/companyData";

const extraPillars = [
  {
    title: "Transparent Staging Previews",
    description:
      "You review working features in live staging environments throughout every sprint rather than waiting months for a final reveal.",
  },
  {
    title: "Post-Launch Continuity",
    description:
      "We stay available after launch for dependency patching, database tuning, and new roadmap features as adoption grows.",
  },
];

export function WhyChooseUs() {
  const pillars = [
    ...companyData.philosophy.map((p) => ({
      title: p.title,
      description: p.description,
    })),
    ...extraPillars,
  ];

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8 space-y-2.5">
            <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
              How We Work With Clients
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Why Growing Businesses Choose Dhruvi Software Solutions
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Because we build and maintain our own SaaS products alongside client software, we care about clean database models, low maintenance overhead, and interfaces teams actually adopt.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              href="/about"
              className="inline-flex items-center text-sm font-semibold text-sky-700 hover:text-sky-800"
            >
              <span>Read about our engineering principles</span>
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5"
            >
              <div className="text-xs font-mono font-semibold text-sky-700">
                0{idx + 1}
              </div>
              <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
