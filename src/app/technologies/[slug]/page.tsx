import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { technologiesData } from "@/data/technologiesData";
import { servicesData } from "@/data/servicesData";
import { caseStudiesData } from "@/data/caseStudiesData";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { buildMetadata } from "@/lib/seo";

interface TechnologyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return technologiesData.map((tech) => ({ slug: tech.slug }));
}

export async function generateMetadata({ params }: TechnologyPageProps) {
  const { slug } = await params;
  const tech = technologiesData.find((t) => t.slug === slug);
  if (!tech) return { title: "Technology Not Found" };

  return buildMetadata({
    title: tech.seoTitle,
    description: tech.seoDescription,
    path: `/technologies/${tech.slug}`,
  });
}

export default async function TechnologyDetailPage({ params }: TechnologyPageProps) {
  const { slug } = await params;
  const tech = technologiesData.find((t) => t.slug === slug);
  if (!tech) notFound();

  const relatedServices = servicesData.filter((s) =>
    tech.relatedServiceSlugs.includes(s.slug)
  );
  const relatedWork = caseStudiesData.filter((cs) =>
    tech.relatedCaseStudySlugs.includes(cs.slug)
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="py-10 sm:py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Technologies", href: "/technologies" },
              { name: tech.name, href: `/technologies/${tech.slug}` },
            ]}
          />
          <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
            {tech.category}
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight max-w-4xl leading-[1.14]">
            {tech.headline}
          </h1>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl">
            {tech.overview}
          </p>
          <div>
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3.5 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors"
            >
              <span>Start a {tech.name} Project</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 space-y-3">
            <h2 className="text-xl font-bold text-slate-900">Where {tech.name} Fits Best</h2>
            <ul className="space-y-2 text-sm text-slate-700">
              {tech.whenToUse.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 space-y-3">
            <h2 className="text-xl font-bold text-slate-900">Solutions We Build With {tech.name}</h2>
            <ul className="space-y-2 text-sm text-slate-700">
              {tech.solutionsBuilt.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 space-y-3">
            <h2 className="text-xl font-bold text-slate-900">Architecture &amp; Engineering Standards</h2>
            <ul className="space-y-2 text-sm text-slate-700">
              {tech.architecturePatterns.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-slate-900">
              <Info className="h-5 w-5 text-sky-700" />
              <h2 className="text-xl font-bold">Benefits &amp; Honest Tradeoffs</h2>
            </div>
            <ul className="space-y-2 text-sm text-slate-700">
              {tech.benefits.map((b, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-1" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                When to Consider Alternatives
              </p>
              {tech.tradeoffs.map((t, idx) => (
                <p key={idx} className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {t}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <h2 className="text-lg font-bold text-slate-900">Related Services</h2>
            <div className="flex flex-wrap gap-2">
              {relatedServices.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-sky-700 hover:border-sky-700"
                >
                  {srv.title}
                </Link>
              ))}
            </div>
          </div>
          <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <h2 className="text-lg font-bold text-slate-900">Project Evidence</h2>
            <ul className="space-y-2 text-sm">
              {relatedWork.map((cs) => (
                <li key={cs.slug}>
                  <Link href={`/work/${cs.slug}`} className="text-sky-700 font-semibold hover:underline">
                    {cs.title} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FaqSection title={`${tech.name} Development FAQs`} faqs={tech.faqs} />
    </div>
  );
}
