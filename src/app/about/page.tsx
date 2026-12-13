import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Code2, Cpu, Rocket, ShieldCheck, Target } from "lucide-react";
import { companyData } from "@/data/companyData";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: "About Us & Product-Led Engineering Philosophy",
  description:
    "Founded in 2021 in Mumbai, Maharashtra, Dhruvi Software Solutions builds custom software, web apps, and mobile apps alongside our live SaaS platform Neojan.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About", href: "/about" }]} />

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-xs">
          <div className="lg:col-span-7 space-y-5 flex flex-col justify-center">
            <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
              About Dhruvi Software Solutions
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.14]">
              Software Built by Engineers Who Run Real Products
            </h1>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              <strong className="text-slate-900">
                {companyData.tradeName} ({companyData.entityType})
              </strong>{" "}
              is headquartered at {companyData.registeredAddress}. Founded in{" "}
              {companyData.foundingYear}, we operate{" "}
              <Link href="/products/neojan" className="text-sky-700 font-semibold hover:underline">
                Neojan
              </Link>{" "}
              — our live B2B SaaS platform for project management, HR/payroll, QA tracking, and client invoicing — alongside bespoke{" "}
              <Link href="/services/custom-software-development" className="text-sky-700 font-semibold hover:underline">
                custom software development
              </Link>
              .
            </p>
            <div className="pt-1 flex flex-wrap gap-3 text-xs text-slate-700 font-medium">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200">
                <Code2 className="h-3.5 w-3.5 text-sky-700" /> Custom Software, Web &amp; Mobile
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200">
                <Rocket className="h-3.5 w-3.5 text-sky-700" /> Creators of Neojan SaaS
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" /> 100% Client IP Ownership
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-900 rounded-xl p-6 sm:p-8 text-white space-y-6 flex flex-col justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-sky-300 uppercase tracking-wider">
                Registered Entity &amp; Snapshot
              </p>
              <h2 className="text-xl font-bold text-white">
                {companyData.tradeName} · Since {companyData.foundingYear}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {companyData.entityType} · Operating from MIDC, Andheri East, Mumbai, Maharashtra ({companyData.registeredAddress}). Support: {companyData.supportEmail} ({companyData.businessHours} · {companyData.responseSla}).
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-5">
              {companyData.metrics.map((metric, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="text-2xl font-extrabold text-sky-300">{metric.value}</div>
                  <div className="text-xs font-semibold text-white">{metric.label}</div>
                  <div className="text-[11px] text-slate-400">{metric.subtext}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dual Focus: Products + Client Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 rounded-xl bg-white border border-slate-200 space-y-3">
            <div className="p-2.5 rounded-lg bg-sky-50 text-sky-700 border border-sky-200 w-fit">
              <Cpu className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Why We Build In-House Products</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Operating{" "}
              <Link href="/products/neojan" className="text-sky-700 font-semibold hover:underline">
                Neojan
              </Link>{" "}
              (live B2B SaaS for project management, HR/payroll, QA tracking, and client invoicing) keeps us grounded in real billing, uptime, and daily user reliability.{" "}
              <Link href="/pricing" className="text-sky-700 font-semibold hover:underline">
                View INR pricing plans →
              </Link>
            </p>
          </div>

          <div className="p-8 rounded-xl bg-white border border-slate-200 space-y-3">
            <div className="p-2.5 rounded-lg bg-sky-50 text-sky-700 border border-sky-200 w-fit">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">How We Serve Client Projects</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We bring that same product discipline to{" "}
              <Link href="/services/custom-software-development" className="text-sky-700 font-semibold hover:underline">
                custom software
              </Link>
              ,{" "}
              <Link href="/services/web-application-development" className="text-sky-700 font-semibold hover:underline">
                web applications
              </Link>
              , and{" "}
              <Link href="/services/mobile-app-development" className="text-sky-700 font-semibold hover:underline">
                mobile app development
              </Link>
              —delivering clean TypeScript codebases you own completely.
            </p>
          </div>
        </div>

        {/* Existing Brand Identity Assets Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-xl bg-white border border-slate-200 flex items-center justify-center">
            <Image
              src="/brand-logo-full.png"
              alt="Dhruvi Software Solutions — Building a Brighter Digital Tomorrow"
              width={435}
              height={185}
              className="h-auto max-w-full object-contain"
            />
          </div>
          <div className="p-6 rounded-xl bg-white border border-slate-200 flex items-center justify-center">
            <Image
              src="/brand-banner.png"
              alt="Ideas into Impact — Innovate, Collaborate, Grow, Make an Impact"
              width={500}
              height={220}
              className="h-auto max-w-full rounded-lg object-contain"
            />
          </div>
        </div>

        {/* Core Principles */}
        <div className="space-y-6">
          <h2 className="text-2xl font-extrabold text-slate-900">Our Engineering Principles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {companyData.philosophy.map((item, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-white border border-slate-200 space-y-2.5">
                <div className="text-xs font-mono text-sky-700 font-bold">0{idx + 1}</div>
                <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="p-8 sm:p-10 rounded-2xl bg-white border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Planning a Custom Software, Web, or Mobile Build?
            </h2>
            <p className="text-sm text-slate-600">
              Share your requirements and our engineering team will follow up with practical scope and architecture recommendations.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3.5 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors shrink-0 group"
          >
            <span>Start Your Project</span>
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
