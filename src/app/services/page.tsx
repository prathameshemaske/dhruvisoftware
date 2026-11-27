import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServicesGrid } from "@/components/ServicesGrid";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Software Development Services | Custom, Web, Mobile & SaaS",
  description:
    "Explore Dhruvi Software Solutions' services: custom software development, mobile app development, web applications, SaaS engineering, legacy modernization, and API integration.",
  path: "/services",
  keywords: [
    "software development services",
    "custom software development services",
    "mobile application development services",
    "web application development services",
  ],
});

export default function ServicesPage() {
  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen space-y-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }]} />

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
            Engineering Capabilities
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Software Development Services
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            We partner with growing businesses and startups worldwide across custom business software, cross-platform mobile apps, Next.js web applications, SaaS platforms, and legacy system modernization—with 100% source code ownership.
          </p>
        </div>
      </div>

      <ServicesGrid showHeading={false} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="p-8 rounded-2xl bg-white border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Not sure which architecture or engagement fits best?
            </h2>
            <p className="text-sm text-slate-600">
              Describe your operational problem or product goals and we will recommend a practical roadmap.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors shrink-0"
          >
            <span>Discuss Your Software Requirements</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
