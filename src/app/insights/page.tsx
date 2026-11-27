import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, Search } from "lucide-react";
import { insightsData } from "@/data/insightsData";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Engineering Guides & Software Strategy Insights",
  description:
    "Practical technical guides on custom software vs. off-the-shelf tools, React vs. Next.js, React Native mobile apps, SaaS MVPs, API integration, and legacy modernization.",
  path: "/insights",
});

interface InsightsPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function InsightsPage({ searchParams }: InsightsPageProps) {
  const { q } = await searchParams;
  const query = (q || "").trim().toLowerCase();

  const filteredArticles = query
    ? insightsData.filter(
        (article) =>
          article.title.toLowerCase().includes(query) ||
          article.excerpt.toLowerCase().includes(query) ||
          article.category.toLowerCase().includes(query) ||
          article.seoKeywords.some((k) => k.toLowerCase().includes(query))
      )
    : insightsData;

  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Insights", href: "/insights" }]} />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
              Engineering &amp; Architecture Guides
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Software Insights &amp; Technical Guides
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Practical engineering trade-offs, build-vs-buy frameworks, and system modernization guides written by our product and engineering team.
            </p>
          </div>

          {/* Search Form matching WebSite SearchAction */}
          <form action="/insights" method="get" className="w-full lg:w-80">
            <label htmlFor="insights-search" className="sr-only">
              Search guides and articles
            </label>
            <div className="relative">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="insights-search"
                name="q"
                type="search"
                defaultValue={q || ""}
                placeholder="Search guides (e.g. Next.js, MVP, API)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-sky-700"
              />
            </div>
          </form>
        </div>

        {query && (
          <div className="flex items-center justify-between text-xs text-slate-600 bg-white border border-slate-200 rounded-lg px-4 py-2.5">
            <span>
              Showing {filteredArticles.length} result{filteredArticles.length === 1 ? "" : "s"} for{" "}
              <strong className="text-slate-900">&ldquo;{q}&rdquo;</strong>
            </span>
            <Link href="/insights" className="text-sky-700 font-semibold hover:underline">
              Clear filter
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="p-6 rounded-xl bg-white border border-slate-200 hover:border-sky-700 transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span className="text-sky-700 font-semibold">{article.category}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readTime}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 leading-snug">
                  <Link href={`/insights/${article.slug}`} className="hover:text-sky-700 transition-colors">
                    {article.title}
                  </Link>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500">
                  {article.author} · {article.publishedDate}
                </span>
                <Link
                  href={`/insights/${article.slug}`}
                  className="text-sky-700 font-semibold inline-flex items-center gap-1 hover:underline"
                >
                  <span>Read</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
