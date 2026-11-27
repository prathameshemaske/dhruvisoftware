import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Kanban } from "lucide-react";
import { TalentgateDashboardMockup } from "@/components/UiMockups";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { productsData } from "@/data/productsData";
import { buildMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";

const talentgateData = productsData.find((p) => p.id === "talentgate")!;

export const metadata = buildMetadata({
  title: "Talentgate | Recruitment & Applicant Tracking Suite (Launching Soon)",
  description:
    "Talentgate is Dhruvi Software Solutions' upcoming recruitment platform for visual candidate pipelines, structured resume indexing, and collaborative hiring scorecards.",
  path: "/products/talentgate",
});

const talentgateSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Talentgate",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web-based",
  url: `${SITE_URL}/products/talentgate`,
  description: talentgateData.fullDescription,
  author: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
};

export default function TalentgatePage() {
  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <JsonLd data={talentgateSchema} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Products", href: "/products" },
            { name: "Talentgate", href: "/products/talentgate" },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="p-3 rounded-xl bg-white border border-slate-200 w-fit">
              <Image
                src="/talentgate-card-header.png"
                alt="Talentgate official product brand lockup"
                width={430}
                height={175}
                className="h-auto w-72 sm:w-80 object-contain"
              />
            </div>
            <span className="inline-block px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
              In Development · Launching Soon
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Talentgate — Recruitment &amp; Applicant Tracking Suite
            </h1>
            <p className="text-base text-slate-700 leading-relaxed">
              {talentgateData.fullDescription}
            </p>
            <div className="p-4 rounded-xl bg-white border border-amber-200 space-y-1.5">
              <div className="text-xs font-bold text-amber-800 uppercase tracking-wider">
                Product Status: Launching Soon
              </div>
              <p className="text-xs text-slate-600">
                Talentgate is undergoing pre-launch QA and security verification. Request early notification when public onboarding opens.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/contact?product=talentgate"
                className="inline-flex items-center px-6 py-3.5 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors"
              >
                <span>Notify Me When Talentgate Launches</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/work/recruitment-platform-scaling"
                className="inline-flex items-center px-5 py-3.5 rounded-lg text-sm font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 transition-colors"
              >
                <span>Read Architecture Case Study</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <TalentgateDashboardMockup />
          </div>
        </div>

        <div className="space-y-6 pt-8 border-t border-slate-200">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Planned Platform Capabilities
            </h2>
            <p className="text-sm text-slate-600">
              Built to simplify candidate screening, structured interview evaluation, and pipeline visibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {talentgateData.keyCapabilities.map((cap, i) => (
              <div key={i} className="p-6 rounded-xl bg-white border border-slate-200 space-y-3">
                <div className="p-2 rounded-lg bg-sky-50 text-sky-700 border border-sky-200 w-fit">
                  <Kanban className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{cap.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
