import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Code2, CreditCard, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd, buildFaqJsonLd, neojanSoftwareJsonLd } from "@/components/JsonLd";
import { companyData } from "@/data/companyData";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Pricing in INR | Neojan SaaS & Custom Software Development",
  description:
    "Transparent INR pricing for Neojan B2B SaaS plans and custom software development by Dhruvi Software Solutions. Pay online via Razorpay (UPI, Cards, Net Banking).",
  path: "/pricing",
});

// TODO: Confirm final INR tier figures, GSTIN status, and wire live Razorpay Checkout / Payment Link URLs once merchant onboarding completes.
const neojanPlans = [
  {
    name: "Neojan Starter",
    price: "₹1,499",
    cadence: "/ month",
    description:
      "For small teams centralizing project delivery, QA bug tracking, and client invoicing in INR.",
    featured: false,
    ctaLabel: "Subscribe to Neojan Starter",
    href: "/contact?service=Neojan%20Starter%20(%E2%82%B91%2C499%2Fmonth)",
    features: [
      "Up to 10 workspace users",
      "Project & milestone management",
      "QA issue & bug severity tracking",
      "GST-ready client invoicing in INR",
      "Email & standard ticket support",
    ],
  },
  {
    name: "Neojan Growth",
    price: "₹3,999",
    cadence: "/ month",
    description:
      "For scaling agencies and software teams uniting projects, QA, HR records, and monthly payroll.",
    featured: true,
    ctaLabel: "Subscribe to Neojan Growth",
    href: "/contact?service=Neojan%20Growth%20(%E2%82%B93%2C999%2Fmonth)",
    features: [
      "Up to 35 workspace users",
      "Everything in Neojan Starter",
      "Team HR directory, leave & attendance",
      "Monthly payroll operations & exports",
      "Priority business-hour support",
    ],
  },
  {
    name: "Neojan Business",
    price: "Starting at ₹7,999",
    cadence: "/ month",
    description:
      "For larger organizations requiring unlimited project spaces, custom user tiers, and onboarding SLA.",
    featured: false,
    ctaLabel: "Request Neojan Business",
    href: "/contact?service=Neojan%20Business%20(Custom%20INR%20Tier)",
    features: [
      "Unlimited projects & client portals",
      "Custom user seat & role permissions",
      "Complete HR, payroll, QA & INR invoicing",
      "Dedicated onboarding & workflow setup",
      "Defined SLA & priority engineering help",
    ],
  },
];

const pricingFaqs = [
  {
    question: "Are Neojan prices billed in INR and inclusive of GST?",
    answer:
      "All Neojan subscription plans are billed in Indian Rupees (INR / ₹) and are exclusive of 18% GST as applicable.",
  },
  {
    question: "Which payment methods are accepted on Razorpay?",
    answer:
      "Payments are processed online through Razorpay via UPI, Debit and Credit Cards, Net Banking, and official invoice Payment Links.",
  },
  {
    question: "Can we cancel a Neojan SaaS subscription before the next renewal?",
    answer:
      "Yes. You can cancel anytime before your next renewal date; your workspace remains active through the end of the current paid billing cycle.",
  },
  {
    question: "How is custom software development billed?",
    answer:
      "Custom software engagements start at ₹25,000 per engagement and are scoped in a written Statement of Work (SOW) with milestone payments via INR invoice links.",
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
            Straightforward Indian Rupee (INR) plans for{" "}
            <Link href="/products/neojan" className="font-semibold text-sky-700 hover:underline">
              Neojan
            </Link>{" "}
            and bespoke software engineering engagements from {companyData.tradeName}.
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
                INR Billing, GST &amp; Online Payments via Razorpay
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                All listed prices are in <strong>Indian Rupees (INR / ₹)</strong>, exclusive of applicable{" "}
                <strong>18% GST</strong>, and payable online via <strong>Razorpay</strong> using UPI, Debit/Credit Cards, Net Banking, and official Payment Links.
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

        {/* Neojan 3-Tier SaaS Cards */}
        <section aria-labelledby="neojan-pricing-heading" className="space-y-6">
          <div className="space-y-1.5">
            <h2 id="neojan-pricing-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Neojan — B2B SaaS Subscriptions
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Live cloud software for project management, HR &amp; payroll operations, QA tracking, and client invoicing in INR.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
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
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                    {plan.featured && (
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-extrabold text-slate-900">{plan.price}</span>
                    <span className="text-xs sm:text-sm font-medium text-slate-600">{plan.cadence}</span>
                  </div>
                  <p className="text-[11px] font-medium text-slate-500">
                    + 18% GST as applicable · Cancel anytime before next billing cycle
                  </p>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {plan.description}
                  </p>

                  <ul className="space-y-2.5 pt-2 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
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

        {/* Custom Software Development Card */}
        <section
          aria-labelledby="custom-dev-pricing-heading"
          className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-700 uppercase tracking-wider">
                <Code2 className="h-4 w-4" />
                <span>Bespoke Client Engineering</span>
              </div>
              <h2 id="custom-dev-pricing-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Custom Software, Web &amp; Mobile Development
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every custom web portal, React Native mobile app, legacy modernization, or SaaS build is scoped upfront in a written Statement of Work (SOW) with milestone schedules billed via official INR invoice payment links—and 100% source code ownership upon payment.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-700 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-sky-700" /> Scoped per signed SOW
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-sky-700" /> Milestone billing via client invoice links
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-sky-700" /> 100% Client IP ownership
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-xl bg-slate-50 border border-slate-200 p-6 space-y-4">
              <div>
                <div className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Project Engagements
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Starting at ₹25,000
                </div>
                <div className="text-xs text-slate-600 mt-0.5">/ engagement (+ 18% GST)</div>
              </div>
              <Link
                href="/contact?service=Custom%20Software%20Development"
                className="w-full inline-flex items-center justify-center px-5 py-3 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors group"
              >
                <span>Request an SOW &amp; Quote</span>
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
