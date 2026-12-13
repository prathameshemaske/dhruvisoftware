import React from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { companyData } from "@/data/companyData";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Refund & Cancellation Policy",
  description:
    "Refund, cancellation, and Razorpay invoice dispute policy for Neojan SaaS subscriptions and custom software services by Dhruvi Software Solutions.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Refund & Cancellation Policy", href: "/refund-policy" },
          ]}
        />

        <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-8">
          <header className="space-y-3 border-b border-slate-200 pb-6">
            <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">LEGAL</p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Refund &amp; Cancellation Policy
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Last Updated: December 13, 2026
            </p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed pt-1">
              This Refund &amp; Cancellation Policy applies to all subscriptions and milestone invoice payments made in INR to{" "}
              <strong className="text-slate-900">
                {companyData.tradeName} ({companyData.entityType})
              </strong>
              , including{" "}
              <strong>Neojan</strong> SaaS plans and custom software development services.
            </p>
          </header>

          <div className="space-y-8">
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">1. Neojan SaaS Subscriptions</h2>
              <ul className="space-y-2 pl-5 list-disc text-sm sm:text-base text-slate-700 leading-relaxed">
                <li>
                  <strong>Cancellation Anytime:</strong> You may cancel your Neojan subscription at any time prior to the next billing cycle renewal date by emailing{" "}
                  <a href={`mailto:${companyData.supportEmail}`} className="text-sky-700 font-semibold hover:underline">
                    {companyData.supportEmail}
                  </a>{" "}
                  or via workspace billing controls. Your workspace remains active until the end of the already-paid billing period, with no further renewal charges.
                </li>
                <li>
                  <strong>7-Day First-Time Refund Window:</strong> First-time Neojan subscribers are eligible for a full refund within <strong>7 calendar days</strong> of initial purchase if a documented, unresolved platform technical fault prevents core product usage, or in the event of a verified duplicate or erroneous charge.
                </li>
                <li>
                  Renewal periods already utilized or partial unused days after the initial 7-day window are not eligible for prorated refunds unless required by applicable law.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">2. Custom Software Development Milestones</h2>
              <ul className="space-y-2 pl-5 list-disc text-sm sm:text-base text-slate-700 leading-relaxed">
                <li>
                  Bespoke software engineering engagements follow a signed Statement of Work (SOW) broken into delivery milestones billed via INR invoices.
                </li>
                <li>
                  Fees paid for <strong>completed and client-approved milestones</strong> are non-refundable once staging builds, code repositories, or design deliverables for that milestone have been delivered and signed off.
                </li>
                <li>
                  If an engagement is terminated early in writing before completion of an upcoming milestone, any <strong>unearned advance balance</strong> beyond verified engineering work already completed will be reconciled and refunded in accordance with the SOW.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">3. Invoice Disputes &amp; Duplicate Charges</h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                If you notice an unrecognized charge, duplicate debit, or billing discrepancy, please report it within <strong>7 calendar days</strong> of the transaction date by emailing{" "}
                <a href={`mailto:${companyData.supportEmail}`} className="text-sky-700 font-semibold hover:underline">
                  {companyData.supportEmail}
                </a>{" "}
                with your workspace name, invoice number, and <strong>Razorpay Payment ID</strong> (`pay_...`). We investigate and respond within <strong>2–3 business days</strong>.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">4. Approved Refund Processing Timeline</h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Once a refund request is approved in writing, {companyData.tradeName} initiates the refund through Razorpay within <strong>2 business days</strong>. Depending on your issuing bank or payment network, the refunded amount is credited back to your original payment method (UPI, Debit/Credit Card, or Net Banking account) within <strong>5–7 business days</strong>.
              </p>
            </section>

            <section className="space-y-2 border-t border-slate-200 pt-6 text-sm text-slate-600">
              <h2 className="text-base font-bold text-slate-900">5. Support &amp; Cancellation Contact</h2>
              <p>
                <strong className="text-slate-900">
                  {companyData.tradeName} ({companyData.entityType})
                </strong>
                <br />
                Email:{" "}
                <a href={`mailto:${companyData.supportEmail}`} className="text-sky-700 font-semibold hover:underline">
                  {companyData.supportEmail}
                </a>{" "}
                ({companyData.businessHours} · {companyData.responseSla})
                {companyData.supportPhone && (
                  <>
                    {" "}
                    · Phone:{" "}
                    <a href={`tel:${companyData.supportPhone.replace(/\s+/g, "")}`} className="text-sky-700 font-semibold hover:underline">
                      {companyData.supportPhone}
                    </a>
                  </>
                )}
                <br />
                Registered Office: {companyData.registeredAddress}
                <br />
                See also:{" "}
                <Link href="/pricing" className="text-sky-700 font-semibold hover:underline">
                  Pricing (INR)
                </Link>{" "}
                ·{" "}
                <Link href="/terms" className="text-sky-700 font-semibold hover:underline">
                  Terms &amp; Conditions
                </Link>{" "}
                ·{" "}
                <Link href="/privacy" className="text-sky-700 font-semibold hover:underline">
                  Privacy Policy
                </Link>
              </p>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
