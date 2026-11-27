import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Home, Layers, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found on Dhruvi Software Solutions.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center bg-slate-50 px-4 py-16">
      <div className="max-w-xl mx-auto text-center space-y-6">
        <div className="inline-flex p-4 rounded-2xl bg-sky-50 text-sky-700 border border-sky-200">
          <Compass className="h-9 w-9" />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-mono text-sky-700 font-bold uppercase tracking-wider">
            404 · Page Not Found
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            This Page Could Not Be Found
          </h1>
          <p className="text-sm text-slate-600">
            The URL you requested does not exist or has moved. Continue to one of our main sections below:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-left">
          <Link
            href="/"
            className="p-3.5 rounded-lg bg-white border border-slate-200 hover:border-sky-700 shadow-xs text-xs font-semibold text-slate-900 flex items-center gap-2"
          >
            <Home className="h-4 w-4 text-sky-700" />
            <span>Return to Homepage</span>
          </Link>
          <Link
            href="/services"
            className="p-3.5 rounded-lg bg-white border border-slate-200 hover:border-sky-700 shadow-xs text-xs font-semibold text-slate-900 flex items-center gap-2"
          >
            <Layers className="h-4 w-4 text-sky-700" />
            <span>Software Services</span>
          </Link>
          <Link
            href="/products"
            className="p-3.5 rounded-lg bg-white border border-slate-200 hover:border-sky-700 shadow-xs text-xs font-semibold text-slate-900 flex items-center gap-2"
          >
            <Sparkles className="h-4 w-4 text-sky-700" />
            <span>Neojan &amp; Talentgate</span>
          </Link>
          <Link
            href="/contact"
            className="p-3.5 rounded-lg bg-white border border-slate-200 hover:border-sky-700 shadow-xs text-xs font-semibold text-sky-700 flex items-center justify-between"
          >
            <span>Start Your Project</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
