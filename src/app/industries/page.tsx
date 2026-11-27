import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industriesData } from "@/data/industriesData";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Industries Served | Logistics, HR, Finance & SaaS Software",
  description:
    "Explore custom software, web portal, and SaaS solutions tailored for logistics, HR and recruitment, financial reporting portals, and startups.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Industries", href: "/industries" }]} />

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
            Domain Focus
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Industries We Serve
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            We focus on domains backed directly by our case studies and in-house software products—bringing practical workflow knowledge rather than generic industry claims.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {industriesData.map((ind) => (
            <div
              key={ind.slug}
              className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-slate-900">{ind.name}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{ind.intro}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {ind.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                href={`/industries/${ind.slug}`}
                className="inline-flex items-center text-sm font-semibold text-sky-700 hover:text-sky-800 group"
              >
                <span>Explore {ind.name} Solutions</span>
                <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
