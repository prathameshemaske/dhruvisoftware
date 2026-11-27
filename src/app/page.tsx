import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { OwnedProductsSection } from "@/components/ProductCard";
import { ServicesGrid } from "@/components/ServicesGrid";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { IndustriesSection } from "@/components/IndustriesSection";
import { ProcessSection } from "@/components/ProcessSection";
import { TechStack } from "@/components/TechStack";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { FaqSection } from "@/components/FaqSection";
import { ProjectPlannerForm } from "@/components/ProjectPlannerForm";
import { CustomSoftwareArchitectureDiagram } from "@/components/UiMockups";
import { productsData } from "@/data/productsData";
import { companyData } from "@/data/companyData";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Software Development Company | Web & Mobile App Development | Dhruvi",
  description:
    "Dhruvi Software Solutions builds custom software, web applications, mobile apps, and SaaS platforms for growing businesses worldwide, alongside Neojan and Talentgate.",
  path: "/",
  keywords: [
    "software development company",
    "custom software development company",
    "web application development company",
    "mobile app development company",
    "SaaS development company",
    "Neojan",
    "Talentgate",
  ],
});

export default function HomePage() {
  return (
    <div className="bg-slate-50 text-slate-900">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Concise Capability Navigation Strip */}
      <div className="border-b border-slate-200 bg-slate-50 py-3.5 text-xs text-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-wrap items-center justify-between gap-3">
          <span className="font-semibold text-slate-900">Core Focus:</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <Link href="/services/custom-software-development" className="hover:text-sky-700 font-medium">
              Custom Software
            </Link>
            <Link href="/services/web-application-development" className="hover:text-sky-700 font-medium">
              Web Applications
            </Link>
            <Link href="/services/mobile-app-development" className="hover:text-sky-700 font-medium">
              Mobile Apps (React Native)
            </Link>
            <Link href="/services/saas-development" className="hover:text-sky-700 font-medium">
              SaaS Platforms
            </Link>
            <Link href="/services/software-modernization" className="hover:text-sky-700 font-medium">
              Modernization
            </Link>
          </div>
          <Link
            href="/contact"
            className="text-sky-700 font-semibold hover:text-sky-800 inline-flex items-center gap-1"
          >
            <span>Start a project</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* 3. Custom Software, Web & Mobile Services */}
      <ServicesGrid />

      {/* 4. In-House Products (Neojan & Talentgate) */}
      <OwnedProductsSection products={productsData} />

      {/* 5. Why Choose Dhruvi Software Solutions */}
      <WhyChooseUs />

      {/* 6. Industries Served */}
      <IndustriesSection />

      {/* 7. System Architecture Blueprint */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <CustomSoftwareArchitectureDiagram />
        </div>
      </section>

      {/* 8. 7-Step Development Process */}
      <ProcessSection />

      {/* 9. Verified Technology Stack */}
      <TechStack />

      {/* 10. Case Studies & Proof */}
      <CaseStudiesSection />

      {/* 11. FAQs */}
      <FaqSection
        title="Questions From Founders & Engineering Leads"
        subtitle="Clear answers on ownership, remote international collaboration, and how we modernize or build new software."
        faqs={companyData.faqs}
      />

      {/* 12. Project Inquiry CTA & Form */}
      <ProjectPlannerForm />
    </div>
  );
}
