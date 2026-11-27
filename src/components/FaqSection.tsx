import React from "react";
import { JsonLd, buildFaqJsonLd } from "@/components/JsonLd";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  title?: string;
  subtitle?: string;
  faqs: FaqItem[];
  includeSchema?: boolean;
}

export function FaqSection({
  title = "Frequently Asked Questions",
  subtitle,
  faqs,
  includeSchema = true,
}: FaqSectionProps) {
  if (!faqs.length) return null;

  return (
    <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
      {includeSchema && <JsonLd data={buildFaqJsonLd(faqs)} />}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
            Common Questions
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{subtitle}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
            >
              <h3 className="text-base font-bold text-slate-900">{faq.question}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
