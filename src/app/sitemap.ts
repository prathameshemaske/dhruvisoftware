import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { productsData } from "@/data/productsData";
import { servicesData } from "@/data/servicesData";
import { caseStudiesData } from "@/data/caseStudiesData";
import { industriesData } from "@/data/industriesData";
import { technologiesData } from "@/data/technologiesData";
import { insightsData } from "@/data/insightsData";

const LAST_SITE_UPDATE = "2026-11-27";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: LAST_SITE_UPDATE, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/services`, lastModified: LAST_SITE_UPDATE, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/products`, lastModified: LAST_SITE_UPDATE, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/industries`, lastModified: LAST_SITE_UPDATE, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/technologies`, lastModified: LAST_SITE_UPDATE, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/work`, lastModified: LAST_SITE_UPDATE, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/insights`, lastModified: LAST_SITE_UPDATE, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified: LAST_SITE_UPDATE, changeFrequency: "monthly", priority: 0.75 },
    { url: `${SITE_URL}/contact`, lastModified: LAST_SITE_UPDATE, changeFrequency: "monthly", priority: 0.85 },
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

  return [
    ...staticPages,
    ...servicePages,
    ...productPages,
    ...industryPages,
    ...technologyPages,
    ...workPages,
    ...insightPages,
  ];
}
