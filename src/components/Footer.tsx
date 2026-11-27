import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink, MapPin } from "lucide-react";
import { companyData } from "@/data/companyData";

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-300 text-xs sm:text-sm font-sans pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center space-x-3 group w-fit">
              <Image
                src="/brand-symbol-transparent.png"
                alt="Dhruvi Software Solutions"
                width={36}
                height={40}
                className="h-10 w-auto object-contain"
              />
              <div className="flex flex-col">
                <span className="font-extrabold text-lg tracking-tight text-white leading-none">
                  Dhruvi <span className="text-sky-400 font-black">Software</span>
                </span>
                <span className="text-[11px] text-slate-400 tracking-wide mt-1">
                  {companyData.tagline}
                </span>
              </div>
            </Link>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
              We engineer custom software, web applications, mobile apps, and SaaS platforms for businesses globally, and build our own platforms Neojan and Talentgate.
            </p>
            <div className="pt-1 space-y-2 text-xs text-slate-300">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-sky-400 shrink-0" />
                <span>{companyData.location} · Serving global clients remotely</span>
              </div>
              <div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sky-300 hover:text-sky-200 font-semibold transition-colors"
                >
                  <span>Discuss Your Software Requirements</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Core & Specialized Services */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-sky-300 uppercase tracking-wider">
              Services
            </p>
            <ul className="space-y-2.5 text-slate-300 text-xs">
              <li>
                <Link href="/services/custom-software-development" className="py-0.5 inline-block hover:text-white transition-colors">
                  Custom Software Development
                </Link>
              </li>
              <li>
                <Link href="/services/mobile-app-development" className="py-0.5 inline-block hover:text-white transition-colors">
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link href="/services/web-application-development" className="py-0.5 inline-block hover:text-white transition-colors">
                  Web Application Development
                </Link>
              </li>
              <li>
                <Link href="/services/saas-development" className="py-0.5 inline-block hover:text-white transition-colors">
                  SaaS Product Development
                </Link>
              </li>
              <li>
                <Link href="/services/software-modernization" className="py-0.5 inline-block hover:text-white transition-colors">
                  Software Modernization
                </Link>
              </li>
              <li>
                <Link href="/services" className="py-0.5 inline-block text-sky-300 hover:text-sky-200 font-semibold transition-colors">
                  All 12 Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Products & Technical Ecosystem */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-sky-300 uppercase tracking-wider">
              Products &amp; Stack
            </p>
            <ul className="space-y-2.5 text-slate-300 text-xs">
              <li>
                <Link href="/products/neojan" className="py-0.5 hover:text-white transition-colors inline-flex items-center gap-2">
                  <Image src="/neojan-icon.png" alt="Neojan" width={16} height={16} className="h-4 w-4 rounded object-contain shrink-0" />
                  <span>Neojan (HRMS &amp; Tasks)</span>
                </Link>
              </li>
              <li>
                <Link href="/products/talentgate" className="py-0.5 hover:text-white transition-colors inline-flex items-center gap-2">
                  <Image src="/talentgate-icon.png" alt="Talentgate" width={16} height={16} className="h-4 w-4 rounded object-contain shrink-0" />
                  <span>Talentgate (Launching Soon)</span>
                </Link>
              </li>
              <li>
                <a
                  href="https://www.neojan.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-0.5 hover:text-white transition-colors inline-flex items-center gap-1"
                >
                  <span>Visit neojan.com</span>
                  <ExternalLink className="h-3 w-3 text-sky-400" />
                </a>
              </li>
              <li>
                <Link href="/technologies" className="py-0.5 inline-block hover:text-white transition-colors">
                  Technologies Stack
                </Link>
              </li>
              <li>
                <Link href="/industries" className="py-0.5 inline-block hover:text-white transition-colors">
                  Industries Served
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Insights */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-sky-300 uppercase tracking-wider">
              Company
            </p>
            <ul className="space-y-2.5 text-slate-300 text-xs">
              <li>
                <Link href="/about" className="py-0.5 inline-block hover:text-white transition-colors">
                  About Dhruvi
                </Link>
              </li>
              <li>
                <Link href="/work" className="py-0.5 inline-block hover:text-white transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/insights" className="py-0.5 inline-block hover:text-white transition-colors">
                  Engineering Guides
                </Link>
              </li>
              <li>
                <Link href="/products" className="py-0.5 inline-block hover:text-white transition-colors">
                  Software Products
                </Link>
              </li>
              <li>
                <Link href="/contact" className="py-0.5 inline-block hover:text-white transition-colors">
                  Start Your Project
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} {companyData.name}. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span>Custom Software · Web & Mobile Apps · SaaS Platforms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
