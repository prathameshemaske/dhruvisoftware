"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight, ExternalLink } from "lucide-react";
import { servicesData } from "@/data/servicesData";
import { trackConversionEvent } from "@/lib/analytics";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setProductsOpen(false);
    setServicesOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setProductsOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const coreServices = servicesData.filter((s) => s.isCore);
  const supportingServices = servicesData.filter((s) => !s.isCore).slice(0, 5);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 bg-white/95 backdrop-blur-sm border-b border-slate-200 ${
        scrolled ? "py-2 shadow-sm" : "py-2.5 sm:py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={closeMenus}
            className="flex items-center space-x-2.5 sm:space-x-3 group shrink-0"
          >
            <Image
              src="/brand-symbol.png"
              alt="Dhruvi Software Solutions"
              width={32}
              height={36}
              priority
              className="h-8 sm:h-9 w-auto object-contain"
            />
            <div className="flex flex-col">
              <span className="font-extrabold text-sm sm:text-base tracking-tight text-slate-900 leading-none">
                Dhruvi <span className="text-sky-700 font-black">Software</span>
              </span>
              <span className="text-[10px] text-slate-500 tracking-wide mt-0.5 hidden sm:block">
                Software Products & Custom Engineering
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center space-x-1">
            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname.startsWith("/services")
                    ? "text-sky-800 bg-sky-50"
                    : "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    servicesOpen ? "rotate-180 text-sky-700" : ""
                  }`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute top-full -left-16 w-[560px] pt-2 z-50">
                  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xl space-y-4">
                    <div>
                      <div className="px-2 pb-2 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-100 mb-2">
                        Core Development Capabilities
                      </div>
                      <div className="grid grid-cols-1 gap-1.5">
                        {coreServices.map((srv) => (
                          <Link
                            key={srv.id}
                            href={`/services/${srv.slug}`}
                            onClick={closeMenus}
                            className="flex items-start justify-between p-2.5 rounded-lg hover:bg-slate-50 transition-colors group"
                          >
                            <div>
                              <div className="text-xs font-bold text-slate-900 group-hover:text-sky-700">
                                {srv.title}
                              </div>
                              <div className="text-[11px] text-slate-600 line-clamp-1">
                                {srv.shortDesc}
                              </div>
                            </div>
                            <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-sky-700 shrink-0 mt-1" />
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="px-2 pb-2 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-100 mb-2">
                        Specialized Engineering
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {supportingServices.map((srv) => (
                          <Link
                            key={srv.id}
                            href={`/services/${srv.slug}`}
                            onClick={closeMenus}
                            className="px-2.5 py-2 rounded-lg text-xs font-medium text-slate-700 hover:text-sky-700 hover:bg-slate-50 transition-colors"
                          >
                            {srv.title}
                          </Link>
                        ))}
                        <Link
                          href="/technologies"
                          onClick={closeMenus}
                          className="px-2.5 py-2 rounded-lg text-xs font-medium text-slate-700 hover:text-sky-700 hover:bg-slate-50 transition-colors"
                        >
                          Technologies Stack
                        </Link>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-2.5 flex items-center justify-between px-2">
                      <Link
                        href="/industries"
                        onClick={closeMenus}
                        className="text-xs font-medium text-slate-600 hover:text-sky-700"
                      >
                        Industries Served
                      </Link>
                      <Link
                        href="/services"
                        onClick={closeMenus}
                        className="text-xs font-semibold text-sky-700 hover:text-sky-800 flex items-center gap-1"
                      >
                        All 12 Services <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={productsOpen}
                aria-haspopup="true"
                onClick={() => setProductsOpen((prev) => !prev)}
                className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname.startsWith("/products")
                    ? "text-sky-800 bg-sky-50"
                    : "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <span>Products</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    productsOpen ? "rotate-180 text-sky-700" : ""
                  }`}
                />
              </button>

              {productsOpen && (
                <div className="absolute top-full left-0 w-80 pt-2 z-50">
                  <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xl space-y-2">
                    <div className="px-3 py-1 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      Built & Owned by Dhruvi
                    </div>

                    <Link
                      href="/products/neojan"
                      onClick={closeMenus}
                      className="flex items-start space-x-3 p-2.5 rounded-lg hover:bg-slate-50 transition-colors group"
                    >
                      <Image
                        src="/neojan-icon.png"
                        alt="Neojan"
                        width={32}
                        height={32}
                        className="h-8 w-8 rounded-lg object-contain border border-slate-200 shrink-0"
                      />
                      <div>
                        <div className="font-semibold text-sm text-slate-900 group-hover:text-sky-700 flex items-center gap-1.5">
                          <span>Neojan</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                            Live
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 line-clamp-1">
                          Modern HRMS & Task Management
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/products/talentgate"
                      onClick={closeMenus}
                      className="flex items-start space-x-3 p-2.5 rounded-lg hover:bg-slate-50 transition-colors group"
                    >
                      <Image
                        src="/talentgate-icon.png"
                        alt="Talentgate"
                        width={32}
                        height={32}
                        className="h-8 w-8 rounded-lg object-contain border border-slate-200 shrink-0"
                      />
                      <div>
                        <div className="font-semibold text-sm text-slate-900 group-hover:text-sky-700 flex items-center gap-1.5">
                          <span>Talentgate</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                            Launching Soon
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 line-clamp-1">
                          Recruitment & Applicant Tracking
                        </p>
                      </div>
                    </Link>

                    <div className="border-t border-slate-100 pt-2 px-3 flex items-center justify-between">
                      <Link
                        href="/products"
                        onClick={closeMenus}
                        className="text-xs font-semibold text-sky-700 hover:text-sky-800"
                      >
                        Products Overview
                      </Link>
                      <a
                        href="https://www.neojan.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-slate-600 hover:text-sky-700 inline-flex items-center gap-1"
                      >
                        neojan.com <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/work"
              onClick={closeMenus}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname.startsWith("/work")
                  ? "text-sky-800 bg-sky-50"
                  : "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              Work
            </Link>

            <Link
              href="/insights"
              onClick={closeMenus}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname.startsWith("/insights")
                  ? "text-sky-800 bg-sky-50"
                  : "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              Insights
            </Link>

            <Link
              href="/about"
              onClick={closeMenus}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname === "/about"
                  ? "text-sky-800 bg-sky-50"
                  : "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              About
            </Link>
          </nav>

          {/* Primary CTA & Mobile Toggle */}
          <div className="flex items-center space-x-3">
            <Link
              href="/contact"
              onClick={() => {
                closeMenus();
                trackConversionEvent({
                  event: "cta_click",
                  label: "Start Your Project",
                  location: "navbar",
                });
              }}
              className="inline-flex items-center justify-center px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors shadow-sm"
            >
              <span className="flex items-center gap-1.5">
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
              aria-label={mobileMenuOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[55px] sm:top-[61px] bottom-0 bg-white z-50 p-5 shadow-2xl space-y-4 overflow-y-auto border-t border-slate-200">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 py-1">
              Core Services
            </div>
            {coreServices.map((srv) => (
              <Link
                key={srv.id}
                href={`/services/${srv.slug}`}
                onClick={closeMenus}
                className="block px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-md"
              >
                {srv.title}
              </Link>
            ))}
            <Link
              href="/services"
              onClick={closeMenus}
              className="block px-3 py-2 text-xs font-semibold text-sky-700 hover:underline"
            >
              View All 12 Services →
            </Link>
          </div>

          <div className="border-t border-slate-100 pt-3 space-y-1">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 py-1">
              In-House Products
            </div>
            <Link
              href="/products/neojan"
              onClick={closeMenus}
              className="block px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-md"
            >
              Neojan — HRMS & Task Management
            </Link>
            <Link
              href="/products/talentgate"
              onClick={closeMenus}
              className="block px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-md"
            >
              Talentgate — Recruitment Suite (Launching Soon)
            </Link>
          </div>

          <div className="border-t border-slate-100 pt-3 space-y-1.5">
            <Link
              href="/industries"
              onClick={closeMenus}
              className="block px-3 py-2 text-sm text-slate-800 hover:bg-slate-50 rounded-md font-medium"
            >
              Industries
            </Link>
            <Link
              href="/technologies"
              onClick={closeMenus}
              className="block px-3 py-2 text-sm text-slate-800 hover:bg-slate-50 rounded-md font-medium"
            >
              Technologies
            </Link>
            <Link
              href="/work"
              onClick={closeMenus}
              className="block px-3 py-2 text-sm text-slate-800 hover:bg-slate-50 rounded-md font-medium"
            >
              Case Studies
            </Link>
            <Link
              href="/insights"
              onClick={closeMenus}
              className="block px-3 py-2 text-sm text-slate-800 hover:bg-slate-50 rounded-md font-medium"
            >
              Insights & Guides
            </Link>
            <Link
              href="/about"
              onClick={closeMenus}
              className="block px-3 py-2 text-sm text-slate-800 hover:bg-slate-50 rounded-md font-medium"
            >
              About Us
            </Link>
            <Link
              href="/contact"
              onClick={closeMenus}
              className="block px-3 py-3 text-sm font-bold text-center text-white bg-sky-700 hover:bg-sky-800 rounded-lg shadow-sm mt-2"
            >
              Start Your Project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
