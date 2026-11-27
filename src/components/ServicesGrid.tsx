import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Cloud,
  Code2,
  Cpu,
  Globe,
  Layout,
  Network,
  RefreshCw,
  Rocket,
  Server,
  ShieldAlert,
  Smartphone,
} from "lucide-react";
import { servicesData } from "@/data/servicesData";

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="h-5 w-5" />,
  Cloud: <Cloud className="h-5 w-5" />,
  Globe: <Globe className="h-5 w-5" />,
  Smartphone: <Smartphone className="h-5 w-5" />,
  Rocket: <Rocket className="h-5 w-5" />,
  Cpu: <Cpu className="h-5 w-5" />,
  Building2: <Building2 className="h-5 w-5" />,
  Network: <Network className="h-5 w-5" />,
  Server: <Server className="h-5 w-5" />,
  RefreshCw: <RefreshCw className="h-5 w-5" />,
  Layout: <Layout className="h-5 w-5" />,
  ShieldAlert: <ShieldAlert className="h-5 w-5" />,
};

export function ServicesGrid({ showHeading = true }: { showHeading?: boolean }) {
  const coreServices = servicesData.filter((s) => s.isCore);
  const supportingServices = servicesData.filter((s) => !s.isCore);

  return (
    <section className="py-16 sm:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        {showHeading && (
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
              Core Engineering Services
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Custom Software, Web &amp; Mobile Development Services
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We focus on three core engineering practices—supported by specialized SaaS, MVP, modernization, API integration, and maintenance services.
            </p>
          </div>
        )}

        {/* 3 Primary Core Services */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {coreServices.map((service) => (
            <div
              key={service.id}
              className="rounded-xl border-2 border-slate-200 bg-white p-6 sm:p-7 hover:border-sky-700 transition-colors flex flex-col justify-between shadow-xs"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-lg bg-sky-50 text-sky-700 border border-sky-200">
                    {iconMap[service.icon] || <Code2 className="h-5 w-5" />}
                  </div>
                  <span className="text-[11px] font-semibold text-sky-800 bg-sky-50 px-2.5 py-1 rounded border border-sky-200">
                    Core Practice
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{service.shortDesc}</p>
                <ul className="space-y-1.5 text-xs text-slate-700 pt-1">
                  {service.deliverables.slice(0, 3).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-sky-700 font-bold">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-slate-100 mt-6">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center text-sm font-semibold text-sky-700 hover:text-sky-800 group"
                >
                  <span>Explore {service.title}</span>
                  <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* 9 Supporting & Specialized Services */}
        <div className="space-y-5">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-lg font-bold text-slate-900">
              Supporting Product, Modernization &amp; Lifecycle Services
            </h3>
            <Link
              href="/services"
              className="text-xs sm:text-sm font-semibold text-sky-700 hover:text-sky-800 hidden sm:inline-flex items-center gap-1"
            >
              <span>All 12 services</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {supportingServices.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="rounded-xl border border-slate-200 bg-white p-5 hover:border-sky-700 transition-colors flex flex-col justify-between group"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-100 text-sky-700 border border-slate-200 group-hover:bg-sky-700 group-hover:text-white transition-colors">
                      {iconMap[service.icon] || <Code2 className="h-5 w-5" />}
                    </div>
                    <h4 className="text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                      {service.title}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-sky-700">
                  <span>View scope &amp; deliverables</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
