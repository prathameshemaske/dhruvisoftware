import React from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { companyData } from "@/data/companyData";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing Neojan SaaS subscriptions and custom software development services provided by Dhruvi Software Solutions.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Terms & Conditions", href: "/terms" },
          ]}
        />

        <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-8">
          <header className="space-y-3 border-b border-slate-200 pb-6">
            <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">LEGAL</p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Terms &amp; Conditions
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Last Updated: December 13, 2026
            </p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed pt-1">
              These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your access to and use of{" "}
              <strong className="text-slate-900">www.dhruvisoftwaresolutions.com</strong>, our{" "}
              <strong className="text-slate-900">Neojan</strong> SaaS platform, and custom software development services provided by{" "}
              <strong className="text-slate-900">
                {companyData.tradeName} ({companyData.entityType})
              </strong>
              , having its registered office at {companyData.registeredAddress}.
            </p>
          </header>

          <div className="space-y-8">
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">1. Scope of Services</h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {companyData.tradeName} provides (a) cloud-hosted B2B software subscriptions under{" "}
                <strong>Neojan</strong>—covering project management, team/HR &amp; payroll workflows, QA issue tracking, and client invoicing in INR—and (b) bespoke software engineering services including custom web applications, mobile apps, API integrations, and legacy software modernization delivered under mutually agreed Statements of Work (SOWs).
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">2. Account Eligibility &amp; Security</h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                By registering a workspace or engaging our services, you confirm that you have authority to bind your business entity and that billing/GST details provided are accurate. You are responsible for maintaining the confidentiality of workspace login credentials and restricting access to authorized personnel only.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">3. Pricing, INR Billing, GST &amp; Razorpay Payments</h2>
              <ul className="space-y-2 pl-5 list-disc text-sm sm:text-base text-slate-700 leading-relaxed">
                <li>
                  All listed product and service prices on our{" "}
                  <Link href="/pricing" className="text-sky-700 font-semibold hover:underline">
                    Pricing page
                  </Link>{" "}
                  and client invoices are denominated in <strong>Indian Rupees (INR / ₹)</strong> and are exclusive of applicable <strong>18% GST</strong> unless explicitly stated otherwise on an invoice.
                </li>
                <li>
                  Online payments—including SaaS subscriptions and milestone invoice links—are processed securely through <strong>Razorpay</strong> (UPI, Credit/Debit Cards, Net Banking, and official Razorpay Payment Links).
                </li>
                <li>
                  Subscriptions renew monthly or per the selected billing cycle unless cancelled prior to the renewal date. Cancellations and refunds are governed by our{" "}
                  <Link href="/refund-policy" className="text-sky-700 font-semibold hover:underline">
                    Refund &amp; Cancellation Policy
                  </Link>
                  .
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">4. Intellectual Property Rights</h2>
              <ul className="space-y-2 pl-5 list-disc text-sm sm:text-base text-slate-700 leading-relaxed">
                <li>
                  <strong>Custom Software Development:</strong> Upon full receipt of milestone payments defined in the applicable SOW, clients receive 100% ownership of all custom source code repositories, database schemas, and project deliverables created specifically for their engagement. Pre-existing open-source libraries remain governed by their respective licenses.
                </li>
                <li>
                  <strong>Neojan SaaS Platform:</strong> All platform software, UI architecture, trademarks, and underlying SaaS infrastructure remain the exclusive intellectual property of {companyData.tradeName}. Customers retain full ownership of all business, HR, QA, and invoice data uploaded into their workspace.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">5. Acceptable Use</h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                You agree not to misuse our platforms or APIs to transmit unlawful content, attempt unauthorized cross-tenant access, probe system vulnerabilities without written authorization, reverse-engineer proprietary SaaS modules, or distribute malware/spam.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">6. Limitation of Liability</h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                To the maximum extent permitted by applicable Indian law, {companyData.tradeName} shall not be liable for indirect, incidental, consequential, or lost-profit damages. Our aggregate cumulative liability arising out of or relating to any SaaS subscription or service claim shall be capped at the total fees actually paid by you to {companyData.tradeName} during the <strong>three (3) months</strong> immediately preceding the event giving rise to the claim.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">7. Governing Law &amp; Jurisdiction</h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                These Terms are governed by and construed in accordance with the laws of India. Any dispute arising out of or in connection with these Terms, invoices, or our services shall be subject to the exclusive jurisdiction of the competent courts in <strong>Mumbai, Maharashtra, India</strong>.
              </p>
            </section>

            <section className="space-y-2 border-t border-slate-200 pt-6 text-sm text-slate-600">
              <h2 className="text-base font-bold text-slate-900">8. Contact for Legal &amp; Billing Notices</h2>
              <p>
                {companyData.tradeName} ({companyData.entityType})
                <br />
                {companyData.registeredAddress}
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
              </p>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
