import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { productsData } from "@/data/productsData";
import { servicesData } from "@/data/servicesData";
import { caseStudiesData } from "@/data/caseStudiesData";
import { industriesData } from "@/data/industriesData";
import { technologiesData } from "@/data/technologiesData";
import { insightsData } from "@/data/insightsData";
import { compareData } from "@/data/compareData";

const LAST_SITE_UPDATE = "2026-12-13";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: LAST_SITE_UPDATE, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/services`, lastModified: LAST_SITE_UPDATE, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/products`, lastModified: LAST_SITE_UPDATE, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/pricing`, lastModified: LAST_SITE_UPDATE, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/compare`, lastModified: LAST_SITE_UPDATE, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/tools`, lastModified: LAST_SITE_UPDATE, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/tools/bug-report-generator`, lastModified: LAST_SITE_UPDATE, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/tools/qa-release-checklist`, lastModified: LAST_SITE_UPDATE, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/industries`, lastModified: LAST_SITE_UPDATE, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/technologies`, lastModified: LAST_SITE_UPDATE, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/work`, lastModified: LAST_SITE_UPDATE, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/insights`, lastModified: LAST_SITE_UPDATE, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified: LAST_SITE_UPDATE, changeFrequency: "monthly", priority: 0.75 },
    { url: `${SITE_URL}/contact`, lastModified: LAST_SITE_UPDATE, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/terms`, lastModified: LAST_SITE_UPDATE, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/privacy`, lastModified: LAST_SITE_UPDATE, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/refund-policy`, lastModified: LAST_SITE_UPDATE, changeFrequency: "yearly", priority: 0.4 },
  ];

  const productPages: MetadataRoute.Sitemap = productsData.map((prod) => ({
    url: `${SITE_URL}/products/${prod.slug}`,
    lastModified: LAST_SITE_UPDATE,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const servicePages: MetadataRoute.Sitemap = servicesData.map((srv) => ({
    url: `${SITE_URL}/services/${srv.slug}`,
    lastModified: LAST_SITE_UPDATE,
    changeFrequency: "monthly",
    priority: srv.isCore ? 0.95 : 0.85,
  }));

  const industryPages: MetadataRoute.Sitemap = industriesData.map((ind) => ({
    url: `${SITE_URL}/industries/${ind.slug}`,
    lastModified: LAST_SITE_UPDATE,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const technologyPages: MetadataRoute.Sitemap = technologiesData.map((tech) => ({
    url: `${SITE_URL}/technologies/${tech.slug}`,
    lastModified: LAST_SITE_UPDATE,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const workPages: MetadataRoute.Sitemap = caseStudiesData.map((cs) => ({
    url: `${SITE_URL}/work/${cs.slug}`,
    lastModified: LAST_SITE_UPDATE,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const insightPages: MetadataRoute.Sitemap = insightsData.map((article) => ({
    url: `${SITE_URL}/insights/${article.slug}`,
    lastModified: article.updatedDateIso,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const comparePages: MetadataRoute.Sitemap = compareData.map((cmp) => ({
    url: `${SITE_URL}/compare/${cmp.slug}`,
    lastModified: LAST_SITE_UPDATE,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticPages,
    ...servicePages,
    ...productPages,
    ...comparePages,
    ...industryPages,
    ...technologyPages,
    ...workPages,
    ...insightPages,
  ];
}
