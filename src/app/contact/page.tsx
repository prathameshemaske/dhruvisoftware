import React from "react";
import { Building2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ProjectPlannerForm } from "@/components/ProjectPlannerForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { companyData } from "@/data/companyData";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Start a Project | Contact Our Software Engineering Team",
  description:
    "Contact Dhruvi Software Solutions in Mumbai, India for Neojan SaaS subscriptions, custom software development, billing support, and project consultations.",
  path: "/contact",
});

interface ContactPageProps {
  searchParams: Promise<{ product?: string; service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const defaultProjectType = params.service || "Custom Software Development";

  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]} />

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
            Project Consultation &amp; Direct Support
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Start Your Software Project
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Share what you want to build, integrate, or subscribe to under Neojan. Reach our Mumbai engineering and billing desk directly or submit your project brief below.
          </p>
        </div>

        {/* Registered Office & Direct Support */}
        <section
          aria-labelledby="registered-office-heading"
          className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
            <h2 id="registered-office-heading" className="text-xl font-bold text-slate-900">
              Registered Office &amp; Direct Support
            </h2>
            <span className="text-xs font-semibold text-sky-700 bg-sky-50 border border-sky-200 px-3 py-1 rounded-full w-fit">
              {companyData.entityType}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-semibold text-slate-900">
                <Building2 className="h-4 w-4 text-sky-700 shrink-0" />
                <span>Legal Business Details</span>
              </div>
              <p className="font-semibold text-slate-900">
                {companyData.tradeName} ({companyData.entityType})
              </p>
              <div className="flex items-start gap-2 text-slate-600 pt-1">
                <MapPin className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-800 block text-xs font-medium">
                    MIDC, Andheri East, Mumbai, Maharashtra
                  </strong>
                  {companyData.registeredAddress}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2 font-semibold text-slate-900">
                <Mail className="h-4 w-4 text-sky-700 shrink-0" />
                <span>Direct Contact Channels</span>
              </div>
              <div>
                <span className="text-slate-500 block text-xs">Support &amp; Billing Email</span>
                <a
                  href={`mailto:${companyData.supportEmail}`}
                  className="font-semibold text-sky-700 hover:underline break-all"
                >
                  {companyData.supportEmail}
                </a>
              </div>
              {companyData.supportPhone && (
                <div>
                  <span className="text-slate-500 block text-xs">Business Phone</span>
                  <a
                    href={`tel:${companyData.supportPhone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-slate-900 hover:text-sky-700"
                  >
                    <Phone className="h-3.5 w-3.5 text-sky-700 shrink-0" />
                    <span>{companyData.supportPhone}</span>
                  </a>
                </div>
              )}
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2 font-semibold text-slate-900">
                <Clock className="h-4 w-4 text-sky-700 shrink-0" />
                <span>Operating Hours &amp; Response SLA</span>
              </div>
              <div>
                <span className="text-slate-500 block text-xs">Business Hours</span>
                <p className="text-slate-800 font-medium">{companyData.businessHours}</p>
              </div>
              <div>
                <span className="text-slate-500 block text-xs">Response &amp; Dispute SLA</span>
                <p className="text-slate-700">{companyData.responseSla}</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <ProjectPlannerForm showHeader={false} defaultProjectType={defaultProjectType} />
    </div>
  );
}
