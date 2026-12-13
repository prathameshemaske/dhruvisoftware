"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { ProductItem } from "@/data/productsData";
import { NeojanDashboardMockup } from "@/components/UiMockups";

interface ProductSectionProps {
  products: ProductItem[];
}

export function OwnedProductsSection({ products }: ProductSectionProps) {
  const [selectedProduct, setSelectedProduct] = useState<string>(products[0]?.id || "neojan");

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
              In-House Software Platform
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              We Also Build &amp; Operate Our Own SaaS Platform
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Running our own live B2B SaaS platform—Neojan (projects, HRMS, payroll, QA tracking, and INR invoicing)—keeps our engineering rooted in real daily usability and reliability.
            </p>
          </div>

          {/* Product Switcher */}
          {products.length > 1 && (
            <div className="inline-flex p-1 rounded-xl bg-white border border-slate-200 shadow-xs w-fit">
              {products.map((prod) => (
                <button
                  key={prod.id}
                  type="button"
                  onClick={() => setSelectedProduct(prod.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                    selectedProduct === prod.id
                      ? "bg-sky-700 text-white"
                      : "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <span>{prod.name}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                      selectedProduct === prod.id
                        ? "bg-sky-800 text-sky-100"
                        : "bg-emerald-50 text-emerald-800 border border-emerald-200"
                    }`}
                  >
                    Live
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Active Product Detail */}
        {products.map((prod) => {
          if (prod.id !== selectedProduct) return null;

          return (
            <div
              key={prod.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm space-y-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold border bg-emerald-50 text-emerald-800 border-emerald-200">
                      {prod.badge}
                    </span>
                    <span className="text-xs text-slate-600 font-medium">{prod.category}</span>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <Image
                      src="/neojan-icon.png"
                      alt={`${prod.name} icon`}
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-xl object-contain border border-slate-200 shrink-0 mt-0.5"
                    />
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                        {prod.name}
                      </h3>
                      <p className="text-sm font-medium text-sky-700">{prod.tagline}</p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed">{prod.description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {prod.keyCapabilities.map((cap, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                        <div className="font-semibold text-xs text-slate-900 flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-sky-700 shrink-0" />
                          <span>{cap.title}</span>
                        </div>
                        <p className="text-[11px] text-slate-600 leading-normal">{cap.description}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {prod.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-md text-xs bg-slate-100 text-slate-700 border border-slate-200 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/products/${prod.slug}`}
                      className="inline-flex items-center px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors group"
                    >
                      <span>Explore {prod.name} Details</span>
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>

                    {prod.pricingUrl && (
                      <Link
                        href={prod.pricingUrl}
                        className="inline-flex items-center px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-colors"
                      >
                        <span>View INR Pricing</span>
                        <ArrowRight className="ml-2 h-4 w-4 text-sky-700" />
                      </Link>
                    )}

                    {prod.externalUrl && (
                      <a
                        href={prod.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-300 transition-colors"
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
          );
        })}
      </div>
    </section>
  );
}
