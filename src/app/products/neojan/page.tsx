import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink, Workflow } from "lucide-react";
import { NeojanDashboardMockup } from "@/components/UiMockups";
import { JsonLd, neojanSoftwareJsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { productsData } from "@/data/productsData";
import { buildMetadata } from "@/lib/seo";

const neojanData = productsData.find((p) => p.id === "neojan")!;

export const metadata = buildMetadata({
  title: "Neojan | B2B SaaS for Projects, HRMS, QA Tracking & INR Invoicing",
  description:
    "Neojan is Dhruvi Software Solutions' live B2B SaaS platform for project management, team/HR & payroll operations, QA tracking, and client invoicing in INR.",
  path: "/products/neojan",
});

export default function NeojanPage() {
  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <JsonLd data={neojanSoftwareJsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Products", href: "/products" },
            { name: "Neojan", href: "/products/neojan" },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="p-3 rounded-xl bg-white border border-slate-200 w-fit">
              <Image
                src="/neojan-card-header.png"
                alt="Neojan official product brand lockup"
                width={430}
                height={175}
                className="h-auto w-72 sm:w-80 object-contain"
              />
            </div>
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
              Live B2B SaaS · www.neojan.com
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Neojan — Projects, HRMS, QA &amp; Client Invoicing
            </h1>
            <p className="text-base text-slate-700 leading-relaxed">
              {neojanData.fullDescription}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/pricing"
                className="inline-flex items-center px-6 py-3.5 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors"
              >
                <span>View INR Pricing &amp; Plans</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <a
                href="https://www.neojan.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-3.5 rounded-lg text-sm font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 transition-colors"
              >
                <span>Visit Neojan (www.neojan.com)</span>
                <ExternalLink className="ml-2 h-4 w-4 text-sky-700" />
              </a>
              <Link
                href="/services/saas-development"
                className="inline-flex items-center px-5 py-3.5 rounded-lg text-sm font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 transition-colors"
              >
                <span>See Our SaaS Engineering</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <NeojanDashboardMockup />
          </div>
        </div>

        <div className="space-y-6 pt-8 border-t border-slate-200">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Core Neojan Platform Capabilities
            </h2>
            <p className="text-sm text-slate-600">
              Live and active B2B SaaS operated by Dhruvi Software Solutions — plans billed transparently in INR.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {neojanData.keyCapabilities.map((cap, i) => (
              <div key={i} className="p-6 rounded-xl bg-white border border-slate-200 space-y-3">
                <div className="p-2 rounded-lg bg-sky-50 text-sky-700 border border-sky-200 w-fit">
                  <Workflow className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{cap.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-white border border-slate-200 space-y-5">
          <h2 className="text-xl font-bold text-slate-900">Included Neojan Modules</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {neojanData.modules.map((mod, i) => (
              <div key={i} className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div className="font-semibold text-sm text-sky-700">{mod.name}</div>
                <div className="text-xs text-slate-600">{mod.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
