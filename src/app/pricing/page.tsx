import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Code2, CreditCard, ShieldCheck, Wrench } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd, buildFaqJsonLd, neojanSoftwareJsonLd } from "@/components/JsonLd";
import { companyData } from "@/data/companyData";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Pricing in INR | Neojan SaaS, QA Retainers & Custom Software",
  description:
    "Live INR pricing for Neojan SaaS (Starter ₹0/month up to 5 users, Growth ₹2,499/month up to 15 users) and QA Automation & Managed Support Retainers by Dhruvi Software Solutions.",
  path: "/pricing",
});

const neojanPlans = [
  {
    name: "Neojan Starter Plan",
    tierBadge: "Free Tier · Up to 5 Users",
    price: "₹0",
    cadence: "/ month",
    subnote: "Up to 5 users · Free Tier",
    description:
      "Get small product and operations teams running cleanly on projects, basic attendance logs, chat, and bug tracking.",
    featured: false,
    ctaLabel: "Start with Neojan Starter",
    href: "/contact?service=Neojan%20Starter%20Plan%20(%E2%82%B90%2Fmonth)",
    features: [
      "Projects & Kanban / List Task Management (up to 2 active projects)",
      "Time Tracking & Basic Attendance Logs",
      "Team Chat & Internal Announcements",
      "Basic Bug Tracking",
    ],
  },
  {
    name: "Neojan Growth Plan",
    tierBadge: "Up to 15 Users · ₹199 / extra user",
    price: "₹2,499",
    cadence: "/ month",
    subnote: "Up to 15 users; ₹199 / additional user (+ 18% GST)",
    description:
      "Built for growing agencies and software companies combining sprints, HR workflows, CRM proposals, and GST client invoicing.",
    featured: true,
    ctaLabel: "Subscribe to Neojan Growth",
    href: "/contact?service=Neojan%20Growth%20Plan%20(%E2%82%B92%2C499%2Fmonth)",
    features: [
      "Unlimited Projects, Sprints & Backlog Management",
      "Employee Directory, Leave Management & Multi-Level Approvals",
      "CRM (Clients & Proposals) & GST-Compliant Client Invoicing with Online Payment Links",
    ],
  },
];

const pricingFaqs = [
  {
    question: "How are Neojan paid plans billed in INR and taxed under GST?",
    answer:
      "All paid plans are billed in Indian Rupees (INR / ₹), monthly or annually, with 18% GST applicable as per Indian tax rules, payable online via Razorpay (UPI, Cards, Net Banking, and Payment Links).",
  },
  {
    question: "What happens if our team exceeds 15 users on the Neojan Growth Plan?",
    answer:
      "The Neojan Growth Plan includes up to 15 users at ₹2,499/month (+ 18% GST), and additional team members are billed at ₹199/additional user per month.",
  },
  {
    question: "Can we cancel a paid Neojan plan or retainer before the next renewal?",
    answer:
      "Yes. You can cancel anytime prior to your next billing renewal date; your workspace remains active through the end of the current paid period.",
  },
  {
    question: "How is Custom Software Development scoped and billed?",
    answer:
      "Custom software engagements are quoted individually per signed Statement of Work (Custom Quote per SOW), while ongoing QA Automation & Managed Support Retainers start at ₹30,000/month (+ 18% GST).",
  },
];

export default function PricingPage() {
  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <JsonLd data={[neojanSoftwareJsonLd, buildFaqJsonLd(pricingFaqs)]} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Pricing", href: "/pricing" }]} />

        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
            INR PRICING &amp; PLANS
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Transparent Pricing in INR
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Clear Indian Rupee (INR) plans for{" "}
            <Link href="/products/neojan" className="font-semibold text-sky-700 hover:underline">
              Neojan
            </Link>{" "}
            alongside QA automation retainers and bespoke software engineering from {companyData.tradeName}.
          </p>
        </div>

        {/* Billing & Razorpay Notice */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-sky-50 text-sky-700 border border-sky-200 shrink-0">
              <CreditCard className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-bold text-slate-900">
                INR Billing, 18% GST &amp; Online Payments via Razorpay
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                All paid plans are billed in <strong>Indian Rupees (INR / ₹)</strong>, monthly or annually, with{" "}
                <strong>18% GST</strong> applicable as per Indian tax rules, payable online via{" "}
                <strong>Razorpay</strong> (UPI, Cards, Net Banking, and Payment Links).
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-semibold shrink-0">
            <Link href="/terms" className="text-sky-700 hover:underline">
              Terms &amp; Conditions
            </Link>
            <span className="text-slate-300">·</span>
            <Link href="/refund-policy" className="text-sky-700 hover:underline">
              Refund &amp; Cancellation Policy
            </Link>
          </div>
        </div>

        {/* Neojan 2-Tier Live SaaS Plans */}
        <section aria-labelledby="neojan-pricing-heading" className="space-y-6">
          <div className="space-y-1.5">
            <h2 id="neojan-pricing-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Neojan — Live B2B SaaS Plans
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Start free with up to 5 users or scale sprints, HR leave approvals, CRM, and GST-compliant INR client invoicing on Growth.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {neojanPlans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl bg-white p-6 sm:p-8 flex flex-col justify-between space-y-6 ${
                  plan.featured
                    ? "border-2 border-sky-700 shadow-sm"
                    : "border border-slate-200 shadow-xs"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${
                        plan.featured
                          ? "bg-sky-50 text-sky-700 border-sky-200"
                          : "bg-emerald-50 text-emerald-800 border-emerald-200"
                      }`}
                    >
                      {plan.tierBadge}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl sm:text-4xl font-extrabold text-slate-900">{plan.price}</span>
                    <span className="text-xs sm:text-sm font-medium text-slate-600">{plan.cadence}</span>
                  </div>
                  <p className="text-xs font-medium text-slate-600">{plan.subnote}</p>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {plan.description}
                  </p>

                  <ul className="space-y-2.5 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={plan.href}
                  className={`inline-flex items-center justify-center px-5 py-3 rounded-lg text-sm font-semibold transition-colors group ${
                    plan.featured
                      ? "bg-sky-700 hover:bg-sky-800 text-white"
                      : "bg-slate-50 hover:bg-slate-100 text-slate-900 border border-slate-300"
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* QA Automation Retainer + Custom Software Development */}
        <section aria-labelledby="engineering-pricing-heading" className="space-y-6">
          <div className="space-y-1.5">
            <h2 id="engineering-pricing-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Engineering Retainers &amp; Custom Software Development
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Managed QA automation retainers and bespoke engineering engagements billed in INR via official milestone invoices.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* QA Automation & Managed Support Retainer */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-xs">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-700 uppercase tracking-wider">
                  <Wrench className="h-4 w-4" />
                  <span>Managed Engineering Retainer</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  QA Automation &amp; Managed Support Retainer
                </h3>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    Starting at ₹30,000
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-slate-600">/ month</span>
                </div>
                <p className="text-xs font-medium text-slate-500">
                  + 18% GST as applicable · Monthly or annual billing via Razorpay
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Dedicated QA automation, regression coverage, and ongoing engineering support for growing teams.
                </p>
                <ul className="space-y-2.5 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" />
                    <span>Automated end-to-end &amp; regression test suite maintenance</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" />
                    <span>Security patching, dependency updates &amp; bug triage</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" />
                    <span>Scheduled release QA verification &amp; SLA response</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/contact?service=QA%20Automation%20%26%20Managed%20Support%20Retainer"
                className="inline-flex items-center justify-center px-5 py-3 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors group"
              >
                <span>Inquire About Retainer</span>
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {/* Custom Software Development */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-xs">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-700 uppercase tracking-wider">
                  <Code2 className="h-4 w-4" />
                  <span>Bespoke Client Engineering</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Custom Software, Web &amp; Mobile Development
                </h3>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Custom Quote per SOW
                </div>
                <p className="text-xs font-medium text-slate-500">
                  Scoped upfront in writing · Milestone billing in INR (+ 18% GST)
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Every custom web portal, React Native mobile app, API integration, or legacy modernization is scoped in a written Statement of Work (SOW) with milestone schedules and 100% source code ownership upon payment.
                </p>
                <ul className="space-y-2.5 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" />
                    <span>Architecture discovery &amp; itemized SOW milestone plan</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" />
                    <span>Milestone invoices payable via Razorpay payment links</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" />
                    <span>100% Client IP &amp; repository ownership</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/contact?service=Custom%20Software%20Development"
                className="inline-flex items-center justify-center px-5 py-3 rounded-lg text-sm font-semibold text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-300 transition-colors group"
              >
                <span>Request Custom Quote</span>
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </section>

        {/* Pricing FAQs */}
        <div className="rounded-2xl overflow-hidden border border-slate-200">
          <FaqSection
            title="Pricing & Billing FAQs"
            faqs={pricingFaqs}
            includeSchema={false}
          />
        </div>

        {/* Policy Footer Callout */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-600">
          <p>
            Need a custom user quota, GST invoice clarification, or billing assistance?{" "}
            <Link href="/contact" className="font-semibold text-sky-700 hover:underline">
              Contact {companyData.tradeName}
            </Link>{" "}
            ({companyData.supportEmail}).
          </p>
          <div className="flex flex-wrap items-center gap-4 font-semibold text-sky-700 shrink-0">
            <Link href="/terms" className="hover:underline">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy" className="hover:underline">
              Privacy Policy
            </Link>
            <Link href="/refund-policy" className="hover:underline">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
