import React from "react";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/seo";
import { companyData } from "@/data/companyData";

export type JsonLdData = Record<string, unknown> | Array<Record<string, unknown>>;

interface JsonLdProps {
  data: JsonLdData;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export const organizationJsonLd: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: companyData.tradeName,
  legalName: companyData.legalEntityName,
  url: SITE_URL,
  logo: `${SITE_URL}/brand-symbol.png`,
  description:
    "Dhruvi Software Solutions builds custom software, web applications, mobile apps, and SaaS platforms, and operates Neojan.",
  foundingDate: "2021",
  address: {
    "@type": "PostalAddress",
    streetAddress: "302, Sainath Nagar, Pocket No. 07, C Cross Road No. 21, MIDC",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400093",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: companyData.supportEmail,
    telephone: companyData.supportPhone,
    url: `${SITE_URL}/contact`,
    availableLanguage: ["English"],
  },
};

export const websiteJsonLd: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/insights?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export const neojanSoftwareJsonLd: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Neojan",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/products/neojan`,
  description:
    "B2B SaaS platform for project management, team/HR & payroll operations, QA issue tracking, and client invoicing in INR.",
  publisher: {
    "@type": "Organization",
    name: companyData.tradeName,
    url: SITE_URL,
  },
  offers: [
    {
      "@type": "Offer",
      name: "Neojan Starter",
      price: "1499",
      priceCurrency: "INR",
      url: `${SITE_URL}/pricing`,
    },
    {
      "@type": "Offer",
      name: "Neojan Growth",
      price: "3999",
      priceCurrency: "INR",
      url: `${SITE_URL}/pricing`,
    },
    {
      "@type": "Offer",
      name: "Neojan Business",
      price: "7999",
      priceCurrency: "INR",
      url: `${SITE_URL}/pricing`,
    },
  ],
};

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function buildServiceJsonLd(params: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    serviceType: params.serviceType,
    description: params.description,
    url: absoluteUrl(params.path),
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: "Worldwide",
  };
}

export function buildFaqJsonLd(
  faqs: Array<{ question: string; answer: string }>
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleJsonLd(params: {
  title: string;
  description: string;
  path: string;
  publishedDateIso: string;
  updatedDateIso: string;
  authorName: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.title,
    description: params.description,
    url: absoluteUrl(params.path),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(params.path),
    },
    datePublished: params.publishedDateIso,
    dateModified: params.updatedDateIso,
    author: {
      "@type": "Organization",
      name: params.authorName,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/brand-symbol.png`,
      },
    },
  };
}
