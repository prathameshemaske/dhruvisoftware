import React from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { companyData } from "@/data/companyData";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for Dhruvi Software Solutions covering account, GST billing, Neojan workspace data, Razorpay payment processing, and grievance redressal.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Privacy Policy", href: "/privacy" },
          ]}
        />

        <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-8">
          <header className="space-y-3 border-b border-slate-200 pb-6">
            <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">LEGAL</p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Last Updated: December 13, 2026
            </p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed pt-1">
              This Privacy Policy explains how{" "}
              <strong className="text-slate-900">
                {companyData.tradeName} ({companyData.entityType})
              </strong>{" "}
              collects, uses, stores, and protects personal and business information when you visit{" "}
              <strong>www.dhruvisoftwaresolutions.com</strong>, submit an inquiry, use <strong>Neojan</strong>, or complete INR payments.
            </p>
          </header>

          <div className="space-y-8">
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">1. Information We Collect</h2>
              <ul className="space-y-2 pl-5 list-disc text-sm sm:text-base text-slate-700 leading-relaxed">
                <li>
                  <strong>Contact, Account &amp; GST Billing Details:</strong> Full name, company/trade name, work email address, phone/WhatsApp number, billing address, GSTIN (where provided), and project requirements submitted through our inquiry forms or onboarding.
                </li>
                <li>
                  <strong>Neojan Workspace Data:</strong> Tasks, QA tickets, team member directories, attendance/payroll records, and INR client invoices entered by authorized workspace administrators and users.
                </li>
                <li>
                  <strong>Technical &amp; Usage Logs:</strong> Standard HTTP request logs, browser/device metadata, and essential session security tokens needed to operate, secure, and troubleshoot our services.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">2. How We Use Information</h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                We use collected data strictly to respond to consultation enquiries, provision and maintain Neojan SaaS workspaces, issue GST-compliant INR invoices, process authorized payments, prevent fraud/abuse, and fulfill legal or accounting obligations. <strong>We do not sell, rent, or trade customer or end-user data to third parties.</strong>
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">3. Payment Processing (Razorpay)</h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                All online INR payments are processed through <strong>Razorpay</strong> (UPI, Cards, Net Banking, and Payment Links). <strong>{companyData.tradeName} does not collect, process, or store debit/credit card numbers, CVV codes, UPI PINs, or net banking passwords</strong> on its own servers. Payment instrument data is handled directly by Razorpay in compliance with <strong>PCI-DSS security standards</strong> and applicable <strong>Reserve Bank of India (RBI) tokenization and payment data-localization rules</strong>. We store only transaction reference IDs, payment status, amount, and invoice metadata needed for reconciliation.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">4. Data Retention &amp; Security</h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                We retain inquiry, workspace, and billing records only for as long as your account remains active or as required by Indian tax and commercial laws (including GST invoice archiving). Access is restricted via HTTPS encryption, parameterized queries, and role-based access controls.
              </p>
            </section>

            <section className="space-y-3 border-t border-slate-200 pt-6">
              <h2 className="text-xl font-bold text-slate-900">5. Grievance Officer &amp; Contact Details</h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                In accordance with applicable Indian information technology and data protection guidelines, questions, access/correction requests, or privacy grievances may be directed to our Grievance Officer:
              </p>
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-1.5">
                <p>
                  <strong className="text-slate-900">Grievance Officer:</strong> Grievance Officer — {companyData.tradeName}
                </p>
                <p>
                  <strong className="text-slate-900">Registered Address:</strong> {companyData.registeredAddress}
                </p>
                <p>
                  <strong className="text-slate-900">Email:</strong>{" "}
                  <a href={`mailto:${companyData.supportEmail}`} className="text-sky-700 font-semibold hover:underline">
                    {companyData.supportEmail}
                  </a>{" "}
                  ({companyData.businessHours})
                  {companyData.supportPhone && (
                    <>
                      {" "}
                      · <strong className="text-slate-900">Phone:</strong>{" "}
                      <a href={`tel:${companyData.supportPhone.replace(/\s+/g, "")}`} className="text-sky-700 font-semibold hover:underline">
                        {companyData.supportPhone}
                      </a>
                    </>
                  )}
                </p>
                <p>
                  <strong className="text-slate-900">Resolution Timeline:</strong> Grievances are acknowledged within <strong>24 business hours</strong> and resolved within <strong>15 working days</strong>. See also our{" "}
                  <Link href="/terms" className="text-sky-700 font-semibold hover:underline">
                    Terms &amp; Conditions
                  </Link>{" "}
                  and{" "}
                  <Link href="/refund-policy" className="text-sky-700 font-semibold hover:underline">
                    Refund &amp; Cancellation Policy
                  </Link>
                  .
                </p>
              </div>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
