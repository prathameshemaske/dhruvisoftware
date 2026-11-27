import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { NeojanDashboardMockup } from "@/components/UiMockups";

export function HeroSection() {
  return (
    <section className="pt-10 sm:pt-16 pb-16 sm:pb-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Clear Commercial Value Proposition */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <p className="text-xs sm:text-sm font-semibold text-sky-700 tracking-wide uppercase">
              Custom Software · Web & Mobile Apps · In-House Products
            </p>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              Custom Software, Web &amp; Mobile App Development for Growing Businesses
            </h1>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Dhruvi Software Solutions partners with startups and established companies globally to build custom business software, Next.js web applications, React Native mobile apps, and multi-tenant SaaS platforms—informed by running our own products,{" "}
              <Link href="/products/neojan" className="font-semibold text-sky-700 underline underline-offset-4 hover:text-sky-800">
                Neojan
              </Link>{" "}
              and{" "}
              <Link href="/products/talentgate" className="font-semibold text-sky-700 underline underline-offset-4 hover:text-sky-800">
                Talentgate
              </Link>
              .
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors shadow-sm group"
              >
                <span>Start Your Project</span>
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-sm font-semibold text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-300 transition-colors"
              >
                <span>Discuss Your Software Requirements</span>
              </Link>
            </div>

            {/* Grounded Engineering Assurances */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-slate-200 text-xs text-slate-700 font-medium">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0" />
                <span>100% Source Code &amp; IP Ownership</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0" />
                <span>Builders of Neojan &amp; Talentgate</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0" />
                <span>Remote Global Collaboration</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Product Craftsmanship Preview */}
          <div className="lg:col-span-6">
            <NeojanDashboardMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
