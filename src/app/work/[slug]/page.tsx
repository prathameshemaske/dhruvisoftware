import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { caseStudiesData } from "@/data/caseStudiesData";
import { servicesData } from "@/data/servicesData";
import { technologiesData } from "@/data/technologiesData";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VisualAssetSlot, type ArchitectureVariant } from "@/components/VisualAssetSlot";
import { buildMetadata } from "@/lib/seo";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return caseStudiesData.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const cs = caseStudiesData.find((c) => c.slug === slug);
  if (!cs) return { title: "Case Study Not Found" };

  return buildMetadata({
    title: `${cs.industry} Case Study`,
    description: cs.summary,
    path: `/work/${cs.slug}`,
  });
}

export default async function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const cs = caseStudiesData.find((c) => c.slug === slug);
  if (!cs) notFound();

  const relatedServices = servicesData.filter((s) =>
    cs.relatedServiceSlugs.includes(s.slug)
  );
  const relatedTechs = technologiesData.filter((t) =>
    cs.relatedTechnologySlugs.includes(t.slug)
  );
  const diagramVariant: ArchitectureVariant =
    cs.slug === "supply-chain-automation"
      ? "logistics-sync"
      : cs.slug === "recruitment-platform-scaling"
      ? "talentgate-ats"
      : "fintech-modernization";

  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Case Studies", href: "/work" },
            { name: cs.industry, href: `/work/${cs.slug}` },
          ]}
        />

        {/* Header */}
        <header className="p-6 sm:p-10 rounded-2xl bg-white border border-slate-200 space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-800 border border-sky-200 font-semibold">
              {cs.engagementType}
            </span>
            <Link
              href={`/industries/${cs.industrySlug}`}
              className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 font-medium hover:text-sky-700"
            >
              Industry: {cs.industry}
            </Link>
            <span className="text-slate-600">{cs.category}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.14]">
            {cs.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl">
            {cs.overview}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
            {cs.results.map((res, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-lg font-extrabold text-sky-700">{res.metric}</div>
                <div className="text-xs text-slate-600 mt-0.5">{res.label}</div>
              </div>
            ))}
          </div>
        </header>

        {/* Challenge & Objectives */}
        <VisualAssetSlot
          variant={diagramVariant}
          title={`${cs.industry} — System Flow Architecture`}
          caption={`Architectural overview illustrating how modules, permissions, and PostgreSQL data storage connect for ${cs.client}. Authentic interface screenshots can be attached here once available.`}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 space-y-3">
            <h2 className="text-xl font-bold text-slate-900">Business Challenge</h2>
            <p className="text-sm text-slate-700 leading-relaxed">{cs.challenge}</p>
          </section>

          <section className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 space-y-3">
            <h2 className="text-xl font-bold text-slate-900">Project Objectives</h2>
            <ul className="space-y-2 text-sm text-slate-700">
              {cs.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0 mt-1" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Solution, Architecture & Features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Solution &amp; Architecture</h2>
            <p className="text-sm text-slate-700 leading-relaxed">{cs.solution}</p>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700 pt-2">
              {cs.architectureDetails.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Key Features Implemented</h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {cs.featuresImplemented.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-1" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-slate-100">
              <p className="text-xs font-semibold text-slate-600 mb-2">Technology Stack</p>
              <div className="flex flex-wrap gap-2">
                {cs.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200 text-xs font-medium text-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* QA & Security */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 space-y-3">
            <h2 className="text-xl font-bold text-slate-900">Testing &amp; Quality Assurance</h2>
            <ul className="space-y-2 text-sm text-slate-700">
              {cs.qaAndTesting.map((qa, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0 mt-1" />
                  <span>{qa}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-sky-700">
              <ShieldCheck className="h-5 w-5" />
              <h2 className="text-xl font-bold text-slate-900">Security Considerations</h2>
            </div>
            <ul className="space-y-2 text-sm text-slate-700">
              {cs.securityConsiderations.map((sec, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-1" />
                  <span>{sec}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Related Links + CTA */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">Related Services &amp; Technologies</h2>
            <div className="flex flex-wrap gap-2">
              {relatedServices.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="px-3 py-1.5 rounded-lg bg-sky-50 text-sky-800 border border-sky-200 text-xs font-semibold hover:bg-sky-100"
                >
                  {srv.title}
                </Link>
              ))}
              {relatedTechs.map((tech) => (
                <Link
                  key={tech.slug}
                  href={`/technologies/${tech.slug}`}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 text-xs font-medium hover:border-sky-700"
                >
                  {tech.name}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3.5 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors shrink-0"
          >
            <span>Start Your Project</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
