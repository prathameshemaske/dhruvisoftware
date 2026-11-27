import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { technologiesData } from "@/data/technologiesData";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Technologies | React, Next.js, Node.js, React Native & PostgreSQL",
  description:
    "Explore Dhruvi Software Solutions' verified core engineering stack: React, Next.js, Node.js, TypeScript, React Native, and PostgreSQL.",
  path: "/technologies",
});

export default function TechnologiesPage() {
  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Technologies", href: "/technologies" }]} />

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
            Verified Core Stack
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Core Engineering Technologies
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            We specialize in a focused, production-tested JavaScript/TypeScript and PostgreSQL stack—used every day across Neojan, Talentgate, and client platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologiesData.map((tech) => (
            <div
              key={tech.slug}
              className="p-6 rounded-xl bg-white border border-slate-200 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <span className="text-xs font-semibold text-sky-700">{tech.category}</span>
                <h2 className="text-xl font-bold text-slate-900">{tech.name}</h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{tech.overview}</p>
              </div>
              <Link
                href={`/technologies/${tech.slug}`}
                className="inline-flex items-center text-sm font-semibold text-sky-700 hover:text-sky-800 group"
              >
                <span>Explore {tech.name} Engineering</span>
                <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
