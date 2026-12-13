import React from "react";
import Link from "next/link";
import { productsData } from "@/data/productsData";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { NeojanDashboardMockup } from "@/components/UiMockups";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Software Products | Neojan B2B SaaS Platform",
  description:
    "Explore Neojan — Dhruvi Software Solutions' live B2B SaaS platform for project management, team/HR & payroll operations, QA tracking, and client invoicing in INR.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Products", href: "/products" }]} />

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
            Built &amp; Owned by Dhruvi Software Solutions
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our Software Products
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Alongside active custom software engineering, we operate our live B2B SaaS platform{" "}
            <strong className="text-slate-900">Neojan</strong> at{" "}
            <span className="text-slate-800 font-medium">neojan.com</span> with transparent INR pricing.
          </p>
        </div>

        <div className="space-y-12">
          {productsData.map((product) => (
            <div
              key={product.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                        product.id === "neojan"
                          ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                          : "bg-amber-50 text-amber-800 border-amber-200"
                      }`}
                    >
                      {product.badge}
                    </span>
                    <span className="text-xs font-medium text-slate-600">{product.category}</span>
                  </div>

                  <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
                    {product.name}
                  </h2>
                  <p className="text-sm sm:text-base font-semibold text-sky-700">
                    {product.tagline}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {product.fullDescription}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {product.keyCapabilities.map((cap, i) => (
                      <div key={i} className="flex items-start space-x-2 text-xs text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" />
                        <span>{cap.title}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center px-5 py-3 rounded-lg text-xs sm:text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors group"
                    >
                      <span>View {product.name} Architecture &amp; Specs</span>
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>

                    {product.pricingUrl && (
                      <Link
                        href={product.pricingUrl}
                        className="inline-flex items-center px-5 py-3 rounded-lg text-xs sm:text-sm font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-colors"
                      >
                        <span>View INR Pricing</span>
                        <ArrowRight className="ml-2 h-4 w-4 text-sky-700" />
                      </Link>
                    )}

                    {product.externalUrl && (
                      <a
                        href={product.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-5 py-3 rounded-lg text-xs sm:text-sm font-semibold text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-300 transition-colors"
                      >
                        <span>Visit neojan.com</span>
                        <ExternalLink className="ml-2 h-4 w-4 text-sky-700" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <NeojanDashboardMockup />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
