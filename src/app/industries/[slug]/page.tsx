import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { industriesData } from "@/data/industriesData";
import { servicesData } from "@/data/servicesData";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { buildMetadata } from "@/lib/seo";

interface IndustryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return industriesData.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({ params }: IndustryPageProps) {
  const { slug } = await params;
  const ind = industriesData.find((i) => i.slug === slug);
  if (!ind) return { title: "Industry Not Found" };

  return buildMetadata({
    title: ind.seoTitle,
    description: ind.seoDescription,
    path: `/industries/${ind.slug}`,
  });
}

export default async function IndustryDetailPage({ params }: IndustryPageProps) {
  const { slug } = await params;
  const ind = industriesData.find((i) => i.slug === slug);
  if (!ind) notFound();

  const relatedServices = servicesData.filter((s) =>
    ind.relatedServiceSlugs.includes(s.slug)
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="py-10 sm:py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Industries", href: "/industries" },
              { name: ind.name, href: `/industries/${ind.slug}` },
            ]}
          />
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight max-w-4xl leading-[1.14]">
            {ind.headline}
          </h1>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl">
            {ind.intro}
          </p>
          <div className="pt-1">
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3.5 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors"
            >
              <span>Start Your Project</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <h2 className="text-2xl font-extrabold text-slate-900">Industry Challenges We Solve</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ind.problems.map((p, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-white border border-slate-200 space-y-2">
                <h3 className="text-base font-bold text-slate-900">{p.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Software Solutions &amp; Workflows</h2>
            <ul className="space-y-2 text-sm text-slate-700">
              {ind.solutions.map((s, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0 mt-1" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-slate-200 space-y-2">
              <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Typical Operational Flows
              </p>
              {ind.workflows.map((w, idx) => (
                <p key={idx} className="text-xs font-mono text-slate-700 bg-white p-2.5 rounded border border-slate-200">
                  {w}
                </p>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 text-sky-700">
                <ShieldCheck className="h-5 w-5" />
                <h2 className="text-xl font-bold text-slate-900">Security &amp; Reliability Controls</h2>
              </div>
              <ul className="space-y-2 text-sm text-slate-700">
                {ind.securityAndReliability.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <h2 className="text-lg font-bold text-slate-900">Evidence &amp; Related Services</h2>
              <ul className="space-y-2 text-xs sm:text-sm">
                {ind.proofLinks.map((pl, idx) => (
                  <li key={idx}>
                    <Link href={pl.href} className="text-sky-700 font-semibold hover:underline">
                      {pl.label} →
                    </Link>
                    <p className="text-xs text-slate-600">{pl.note}</p>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 pt-2">
                {relatedServices.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800 hover:border-sky-700"
                  >
                    {srv.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection title={`${ind.name} Software FAQs`} faqs={ind.faqs} />
    </div>
  );
}
