"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Plus, RotateCcw } from "lucide-react";

type ChecklistCategory =
  | "Functional & Auth"
  | "API & Webhooks"
  | "Security Headers"
  | "Performance & SEO"
  | "Billing & GST";

interface ChecklistItem {
  id: string;
  category: ChecklistCategory;
  label: string;
  checked: boolean;
}

const CATEGORIES: ChecklistCategory[] = [
  "Functional & Auth",
  "API & Webhooks",
  "Security Headers",
  "Performance & SEO",
  "Billing & GST",
];

const DEFAULT_ITEMS: ChecklistItem[] = [
  { id: "f1", category: "Functional & Auth", label: "Verify login, session expiry, and role-based route protection", checked: false },
  { id: "f2", category: "Functional & Auth", label: "Test empty, boundary, and error states on all critical forms", checked: false },
  { id: "f3", category: "Functional & Auth", label: "Confirm responsive layout at 360px mobile and desktop viewports", checked: false },
  { id: "a1", category: "API & Webhooks", label: "Validate Content-Type, max payload size, and unexpected field rejection", checked: false },
  { id: "a2", category: "API & Webhooks", label: "Verify webhook signature check and idempotency key deduplication", checked: false },
  { id: "a3", category: "API & Webhooks", label: "Confirm zero stack traces or secret env values leak in 4xx/5xx responses", checked: false },
  { id: "s1", category: "Security Headers", label: "Confirm HSTS, X-Frame-Options, nosniff, and Content-Security-Policy headers", checked: false },
  { id: "s2", category: "Security Headers", label: "Confirm X-Powered-By header is disabled and HTML/JSON-LD outputs escape scripts", checked: false },
  { id: "p1", category: "Performance & SEO", label: "Validate canonical URLs, unique titles/descriptions, sitemap.xml, and robots.txt", checked: false },
  { id: "p2", category: "Performance & SEO", label: "Verify Lighthouse mobile LCP <= 2.5s and CLS <= 0.1 on production build", checked: false },
  { id: "b1", category: "Billing & GST", label: "Confirm INR currency formatting, 18% GST calculation, and invoice sequence", checked: false },
  { id: "b2", category: "Billing & GST", label: "Test Razorpay checkout/payment link confirmation and refund policy links", checked: false },
];

export function QaReleaseChecklistTool() {
  const [items, setItems] = useState<ChecklistItem[]>(DEFAULT_ITEMS);
  const [newLabel, setNewLabel] = useState("");
  const [newCategory, setNewCategory] = useState<ChecklistCategory>("Functional & Auth");
  const [copied, setCopied] = useState(false);

  const completedCount = items.filter((i) => i.checked).length;
  const progressPct = items.length ? Math.round((completedCount / items.length) * 100) : 0;

  const toggleItem = (id: string) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, checked: !it.checked } : it)));
  };

  const addCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newLabel.trim();
    if (!trimmed) return;
    setItems((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        category: newCategory,
        label: trimmed,
        checked: false,
      },
    ]);
    setNewLabel("");
  };

  const resetChecklist = () => {
    setItems(DEFAULT_ITEMS);
    setCopied(false);
  };

  const markdownSummary = useMemo(() => {
    const lines = [
      `# QA & Production Release Checklist (${completedCount}/${items.length} — ${progressPct}%)`,
      "",
    ];
    for (const cat of CATEGORIES) {
      const catItems = items.filter((i) => i.category === cat);
      if (!catItems.length) continue;
      lines.push(`## ${cat}`);
      for (const item of catItems) {
        lines.push(`- [${item.checked ? "x" : " "}] ${item.label}`);
      }
      lines.push("");
    }
    return lines.join("\n").trim();
  }, [items, completedCount, progressPct]);

  const handleExportCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdownSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Progress & Action Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">
              Release Readiness Progress: {completedCount} / {items.length} ({progressPct}%)
            </h2>
            <p className="text-xs text-slate-600">
              Check off verified items across all 5 release categories or add custom checks for your sprint.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={resetChecklist}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={handleExportCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? "Copied Markdown!" : "Export Markdown Summary"}</span>
            </button>
          </div>
        </div>

        <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
          <div
            className="h-full bg-sky-700 transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Add Custom Item */}
        <form onSubmit={addCustomItem} className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t border-slate-100">
          <div className="sm:col-span-4">
            <label htmlFor="custom-category" className="sr-only">
              Category
            </label>
            <select
              id="custom-category"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as ChecklistCategory)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-sky-700"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-6">
            <label htmlFor="custom-check-label" className="sr-only">
              Custom Checklist Item
            </label>
            <input
              id="custom-check-label"
              type="text"
              placeholder="Add custom verification step (e.g., Verify staging DB backup)..."
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-sky-700 focus:bg-white"
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Add</span>
            </button>
          </div>
        </form>
      </div>

      {/* Categorized Checklist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CATEGORIES.map((cat) => {
          const catItems = items.filter((i) => i.category === cat);
          const doneInCat = catItems.filter((i) => i.checked).length;

          return (
            <section key={cat} className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-base font-bold text-slate-900">{cat}</h3>
                <span className="text-xs font-semibold text-sky-700">
                  {doneInCat}/{catItems.length}
                </span>
              </div>
              <ul className="space-y-3">
                {catItems.map((item) => (
                  <li key={item.id}>
                    <label className="flex items-start gap-3 cursor-pointer text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={() => toggleItem(item.id)}
                        className="mt-1 h-4 w-4 rounded border-slate-300 text-sky-700 focus:ring-sky-700 shrink-0"
                      />
                      <span className={item.checked ? "line-through text-slate-400" : "text-slate-800"}>
                        {item.label}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      {/* Live Markdown Summary Preview */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-3 shadow-xs">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900">Markdown Summary Preview</h3>
          <span className="text-xs text-slate-500">Ready for GitHub PRs or Neojan tasks</span>
        </div>
        <pre className="p-4 rounded-xl bg-slate-900 text-slate-100 text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap font-mono">
          {markdownSummary}
        </pre>
      </div>

      {/* CTA Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            Run Structured QA Tracking &amp; Client Delivery Inside Neojan
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Manage release tasks, QA bug queues, team HR/payroll, and INR invoicing together, or engage Dhruvi Software Solutions for dedicated engineering support.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href="/pricing"
            className="inline-flex items-center px-5 py-3 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors"
          >
            <span>Explore Pricing (INR)</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center px-5 py-3 rounded-lg text-sm font-semibold text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-300 transition-colors"
          >
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
