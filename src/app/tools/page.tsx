import React from "react";
import Link from "next/link";
import { ArrowRight, Bug, ClipboardCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd, buildFaqJsonLd } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Free QA & Engineering Tools | Bug Report & Release Checklist",
  description:
    "Free client-side QA engineering utilities from Dhruvi Software Solutions: generate structured Markdown bug reports and track production release readiness.",
  path: "/tools",
});

const toolsFaqs = [
  {
    question: "Do these QA tools upload or store any of our project data?",
    answer:
      "No. Both the Bug Report Template Generator and QA Release Checklist run entirely inside your browser without sending form inputs to any backend.",
  },
  {
    question: "Can we manage full sprint QA queues and client invoicing in one tool?",
    answer:
      "Yes. Neojan includes a free Starter plan (₹0/month up to 5 users) and a Growth plan (₹2,499/month + 18% GST up to 15 users) uniting sprints, QA bugs, HR approvals, CRM, and GST INR invoicing.",
  },
];

const tools = [
  {
    slug: "bug-report-generator",
    title: "Free Bug Report Template Generator",
    badge: "Client-Side Utility",
    description:
      "Fill in environment, severity, browser/device, reproduction steps, and expected vs. actual results to generate instant Markdown or plain-text bug reports.",
    href: "/tools/bug-report-generator",
    cta: "Open Bug Report Generator",
    icon: Bug,
  },
  {
    slug: "qa-release-checklist",
    title: "Interactive QA & Production Release Checklist",
    badge: "5 Release Categories",
    description:
      "Track readiness across Functional/Auth, API & Webhooks, Security Headers, Performance/SEO, and INR Billing & GST—and export a Markdown release summary.",
    href: "/tools/qa-release-checklist",
    cta: "Open QA Release Checklist",
    icon: ClipboardCheck,
  },
];

export default function ToolsIndexPage() {
  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <JsonLd data={buildFaqJsonLd(toolsFaqs)} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Free QA Tools", href: "/tools" },
          ]}
        />

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
            FREE ENGINEERING UTILITIES
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Free QA &amp; Software Release Tools
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Zero-signup browser utilities built by the engineers behind Dhruvi Software Solutions and Neojan to help software teams ship cleaner releases.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.slug}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-xs hover:border-sky-700 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="p-2.5 rounded-lg bg-sky-50 text-sky-700 border border-sky-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[11px] font-semibold text-sky-800 bg-sky-50 px-2.5 py-1 rounded-full border border-sky-200">
                      {tool.badge}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{tool.title}</h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {tool.description}
                  </p>
                </div>

                <Link
                  href={tool.href}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors w-fit group"
                >
                  <span>{tool.cta}</span>
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-200">
          <FaqSection title="Tool FAQs" faqs={toolsFaqs} includeSchema={false} />
        </div>
      </div>
    </div>
  );
}
