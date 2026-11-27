import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Cloud,
  Globe,
  Smartphone,
  Rocket,
  Cpu,
  Building2,
  Network,
  Server,
  RefreshCw,
  Layout,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { servicesData } from "@/data/servicesData";
import { caseStudiesData } from "@/data/caseStudiesData";
import { industriesData } from "@/data/industriesData";
import { technologiesData } from "@/data/technologiesData";
import { insightsData } from "@/data/insightsData";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd, buildServiceJsonLd } from "@/components/JsonLd";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  return buildMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    keywords: service.seoKeywords,
  });
}

function ServiceIcon({ iconName }: { iconName: string }) {
  const cls = "h-7 w-7 text-sky-700";
  switch (iconName) {
    case "Cloud":
      return <Cloud className={cls} />;
    case "Globe":
      return <Globe className={cls} />;
    case "Smartphone":
      return <Smartphone className={cls} />;
    case "Rocket":
      return <Rocket className={cls} />;
    case "Cpu":
      return <Cpu className={cls} />;
    case "Building2":
      return <Building2 className={cls} />;
    case "Network":
      return <Network className={cls} />;
    case "Server":
      return <Server className={cls} />;
    case "RefreshCw":
      return <RefreshCw className={cls} />;
    case "Layout":
      return <Layout className={cls} />;
    case "ShieldAlert":
      return <ShieldAlert className={cls} />;
    default:
      return <Code2 className={cls} />;
  }
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const relatedServices = servicesData.filter((s) =>
    service.relatedServiceSlugs.includes(s.slug)
  );
  const relatedCaseStudies = caseStudiesData.filter((cs) =>
    service.relatedCaseStudySlugs.includes(cs.slug)
  );
  const relatedIndustries = industriesData.filter((ind) =>
    service.relatedIndustrySlugs.includes(ind.slug)
  );
  const relatedTechs = technologiesData.filter((t) =>
    service.relatedTechnologySlugs.includes(t.slug)
  );
  const relatedInsights = insightsData.filter((art) =>
    service.relatedInsightSlugs.includes(art.slug)
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      <JsonLd
        data={buildServiceJsonLd({
          name: service.title,
          description: service.seoDescription,
          path: `/services/${service.slug}`,
          serviceType: service.primaryKeyword,
        })}
      />

      {/* Hero Banner */}
      <section className="py-10 sm:py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/services" },
              { name: service.title, href: `/services/${service.slug}` },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-200 w-fit">
                <ServiceIcon iconName={service.icon} />
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                {service.fullDesc}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center px-6 py-3.5 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex items-center px-6 py-3.5 rounded-lg text-sm font-semibold text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-300 transition-colors"
                >
                  <span>View Related Work</span>
                </Link>
              </div>
            </div>

            <aside className="lg:col-span-4 rounded-xl bg-slate-50 border border-slate-200 p-6 space-y-4">
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                Key Engagement Assurances
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                {service.benefits.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* Business Problems Solved */}
      <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
              Business Challenges
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Problems This Service Solves
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.problemsSolved.map((problem, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-white border border-slate-200 space-y-2">
                <h3 className="text-base font-bold text-slate-900">{problem.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {problem.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Types */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
              What We Build
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Solutions &amp; Deliverables
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.solutionTypes.map((sol, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <h3 className="text-lg font-bold text-slate-900">{sol.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {sol.description}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-3">
              <h3 className="text-base font-bold text-slate-900">Concrete Deliverables</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                {service.deliverables.map((d, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-3">
              <h3 className="text-base font-bold text-slate-900">Execution Process</h3>
              <ol className="space-y-2 text-xs sm:text-sm text-slate-700">
                {service.process.map((step, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <span className="h-6 w-6 rounded-full bg-sky-50 text-sky-800 border border-sky-200 flex items-center justify-center text-xs font-bold shrink-0">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture, Security & QA */}
      <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 space-y-4">
            <div className="flex items-center gap-2 text-sky-700">
              <ShieldCheck className="h-5 w-5" />
              <h2 className="text-xl font-bold text-slate-900">Architecture &amp; Security Practices</h2>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
              {service.architectureAndSecurity.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Quality Assurance &amp; Stack</h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
              {service.qaAndDelivery.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-slate-100">
              <p className="text-xs font-semibold text-slate-600 mb-2">Core Technologies Used:</p>
              <div className="flex flex-wrap gap-2">
                {service.technologies.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200 text-slate-800 text-xs font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Case Studies, Technologies, Industries & Insights */}
      {(relatedCaseStudies.length > 0 || relatedTechs.length > 0 || relatedIndustries.length > 0 || relatedInsights.length > 0) && (
        <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
            {relatedCaseStudies.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Relevant Case Studies
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {relatedCaseStudies.map((cs) => (
                    <Link
                      key={cs.slug}
                      href={`/work/${cs.slug}`}
                      className="p-5 rounded-xl bg-slate-50 border border-slate-200 hover:border-sky-700 transition-colors space-y-2"
                    >
                      <span className="text-xs font-semibold text-sky-700">{cs.industry}</span>
                      <h3 className="text-base font-bold text-slate-900">{cs.title}</h3>
                      <p className="text-xs text-slate-600">{cs.summary}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.length > 0 && (
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <h3 className="text-sm font-bold text-slate-900">Related Services</h3>
                  <ul className="space-y-2 text-xs">
                    {relatedServices.map((rs) => (
                      <li key={rs.slug}>
                        <Link href={`/services/${rs.slug}`} className="text-sky-700 font-medium hover:underline">
                          {rs.title} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {relatedTechs.length > 0 && (
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <h3 className="text-sm font-bold text-slate-900">Technologies &amp; Industries</h3>
                  <ul className="space-y-2 text-xs">
                    {relatedTechs.map((tech) => (
                      <li key={tech.slug}>
                        <Link href={`/technologies/${tech.slug}`} className="text-sky-700 font-medium hover:underline">
                          {tech.name} Development →
                        </Link>
                      </li>
                    ))}
                    {relatedIndustries.map((ind) => (
                      <li key={ind.slug}>
                        <Link href={`/industries/${ind.slug}`} className="text-slate-700 font-medium hover:text-sky-700">
                          {ind.name} Solutions →
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {relatedInsights.length > 0 && (
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <h3 className="text-sm font-bold text-slate-900">Engineering Guides</h3>
                  <ul className="space-y-2 text-xs">
                    {relatedInsights.map((art) => (
                      <li key={art.slug}>
                        <Link href={`/insights/${art.slug}`} className="text-sky-700 font-medium hover:underline">
                          {art.title} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <FaqSection
        title={`${service.title} FAQs`}
        faqs={service.faqs}
      />

      {/* Bottom CTA */}
      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="p-8 sm:p-10 rounded-2xl bg-white border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-2xl font-extrabold text-slate-900">
                Ready to Discuss {service.title}?
              </h2>
              <p className="text-sm text-slate-600">
                Share your goals, timeline, and existing workflows to get a clear technical plan from our team.
              </p>
            </div>
            <Link
              href={`/contact?service=${encodeURIComponent(service.title)}`}
              className="inline-flex items-center px-6 py-3.5 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors shrink-0"
            >
              <span>Start Your Project</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
