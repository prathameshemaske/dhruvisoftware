import React from "react";
import { ProjectPlannerForm } from "@/components/ProjectPlannerForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Start a Project | Contact Our Software Engineering Team",
  description:
    "Discuss your custom software, web application, mobile app, or SaaS platform requirements with Dhruvi Software Solutions.",
  path: "/contact",
});

interface ContactPageProps {
  searchParams: Promise<{ product?: string; service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const defaultProjectType =
    params.product === "talentgate"
      ? "Talentgate Early Access / Product Inquiry"
      : params.service || "Custom Software Development";

  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]} />

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
            Project Consultation
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Start Your Software Project
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Share what you want to build, integrate, or modernize. Our engineers review every inquiry directly and respond within 1–2 business days.
          </p>
        </div>
      </div>

      <ProjectPlannerForm showHeader={false} defaultProjectType={defaultProjectType} />
    </div>
  );
}
