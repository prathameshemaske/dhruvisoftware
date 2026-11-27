import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { insightsData } from "@/data/insightsData";
import { servicesData } from "@/data/servicesData";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, buildArticleJsonLd } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";

interface InsightArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return insightsData.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: InsightArticlePageProps) {
  const { slug } = await params;
  const article = insightsData.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };

  return buildMetadata({
    title: article.seoTitle,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    keywords: article.seoKeywords,
    type: "article",
    publishedTime: article.publishedDateIso,
    modifiedTime: article.updatedDateIso,
  });
}

export default async function InsightArticlePage({ params }: InsightArticlePageProps) {
  const { slug } = await params;
  const article = insightsData.find((a) => a.slug === slug);
  if (!article) notFound();

  const relatedServices = servicesData.filter((s) =>
    article.relatedServiceSlugs.includes(s.slug)
  );
  const relatedArticles = insightsData.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <JsonLd
        data={buildArticleJsonLd({
          title: article.title,
          description: article.excerpt,
          path: `/insights/${article.slug}`,
          publishedDateIso: article.publishedDateIso,
          updatedDateIso: article.updatedDateIso,
          authorName: article.author,
        })}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Insights", href: "/insights" },
            { name: article.category, href: `/insights/${article.slug}` },
          ]}
        />

        <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-8">
          <header className="space-y-4 border-b border-slate-200 pb-6">
            <span className="inline-block text-xs font-semibold text-sky-700 uppercase tracking-wider">
              {article.category}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.18]">
              {article.title}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">{article.excerpt}</p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-sky-700" />
                <strong className="text-slate-800">{article.author}</strong> ({article.authorRole})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-sky-700" />
                Published {article.publishedDate} · Updated {article.updatedDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-sky-700" />
                {article.readTime}
              </span>
            </div>
          </header>

          <div className="space-y-8">
            {article.sections.map((section, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 pl-5 list-disc text-sm sm:text-base text-slate-700">
                    {section.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="leading-relaxed">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <footer className="pt-6 border-t border-slate-200 space-y-4">
            <h2 className="text-base font-bold text-slate-900">Next Steps &amp; Related Services</h2>
            <div className="flex flex-wrap gap-3">
              {article.relatedLinks.map((lnk, idx) => (
                <Link
                  key={idx}
                  href={lnk.href}
                  className="inline-flex items-center px-4 py-2 rounded-lg bg-sky-50 text-sky-800 border border-sky-200 text-xs font-semibold hover:bg-sky-100"
                >
                  <span>{lnk.label}</span>
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </footer>
        </article>

        {/* Commercial Service Callout + Related Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-3">
            <h2 className="text-lg font-bold text-slate-900">Related Engineering Services</h2>
            <ul className="space-y-2 text-sm">
              {relatedServices.map((srv) => (
                <li key={srv.slug}>
                  <Link href={`/services/${srv.slug}`} className="text-sky-700 font-semibold hover:underline">
                    {srv.title} →
                  </Link>
                  <p className="text-xs text-slate-600">{srv.shortDesc}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-3">
            <h2 className="text-lg font-bold text-slate-900">More Engineering Guides</h2>
            <ul className="space-y-2.5 text-sm">
              {relatedArticles.map((rel) => (
                <li key={rel.slug}>
                  <Link href={`/insights/${rel.slug}`} className="text-sky-700 font-semibold hover:underline">
                    {rel.title} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
