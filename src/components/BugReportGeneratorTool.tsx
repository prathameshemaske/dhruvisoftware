"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, RotateCcw } from "lucide-react";

type Environment = "Production" | "Staging" | "Local";
type Severity = "Critical" | "High" | "Medium" | "Low";
type OutputFormat = "markdown" | "text";

const INITIAL_STATE = {
  title: "",
  environment: "Staging" as Environment,
  severity: "High" as Severity,
  browserDevice: "Chrome 131 · Windows 11 Desktop",
  steps: "1. Navigate to the billing settings page.\n2. Click 'Download GST Invoice'.\n3. Observe network response in DevTools.",
  expected: "PDF invoice downloads cleanly with INR line items and 200 OK status.",
  actual: "Spinner remains stuck and console logs a 500 timeout response.",
};

export function BugReportGeneratorTool() {
  const [form, setForm] = useState(INITIAL_STATE);
  const [format, setFormat] = useState<OutputFormat>("markdown");
  const [copied, setCopied] = useState(false);

  const generatedOutput = useMemo(() => {
    const title = form.title.trim() || "Untitled Bug Report";
    const steps = form.steps.trim() || "1. Describe steps cleanly...";
    const expected = form.expected.trim() || "Describe expected behavior...";
    const actual = form.actual.trim() || "Describe actual behavior...";
    const browserDevice = form.browserDevice.trim() || "Not specified";

    if (format === "markdown") {
      return [
        `### [Bug] ${title}`,
        "",
        `- **Environment:** ${form.environment}`,
        `- **Severity:** ${form.severity}`,
        `- **Browser / Device:** ${browserDevice}`,
        "",
        "#### Steps to Reproduce",
        steps,
        "",
        "#### Expected Result",
        expected,
        "",
        "#### Actual Result",
        actual,
      ].join("\n");
    }

    return [
      `BUG REPORT: ${title}`,
      `Environment: ${form.environment}`,
      `Severity: ${form.severity}`,
      `Browser / Device: ${browserDevice}`,
      "",
      "STEPS TO REPRODUCE:",
      steps,
      "",
      "EXPECTED RESULT:",
      expected,
      "",
      "ACTUAL RESULT:",
      actual,
    ].join("\n");
  }, [form, format]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_STATE);
    setCopied(false);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Inputs */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <h2 className="text-lg font-bold text-slate-900">Bug Details</h2>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="bug-title" className="block text-xs font-semibold text-slate-700">
                Bug Title
              </label>
              <input
                id="bug-title"
                type="text"
                placeholder="e.g., GST invoice download fails on Safari mobile"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-sky-700 focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="bug-env" className="block text-xs font-semibold text-slate-700">
                  Environment
                </label>
                <select
                  id="bug-env"
                  value={form.environment}
                  onChange={(e) => setForm({ ...form, environment: e.target.value as Environment })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-sky-700 focus:bg-white"
                >
                  <option value="Production">Production</option>
                  <option value="Staging">Staging</option>
                  <option value="Local">Local</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="bug-severity" className="block text-xs font-semibold text-slate-700">
                  Severity
                </label>
                <select
                  id="bug-severity"
                  value={form.severity}
                  onChange={(e) => setForm({ ...form, severity: e.target.value as Severity })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-sky-700 focus:bg-white"
                >
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="bug-browser" className="block text-xs font-semibold text-slate-700">
                Browser / Device
              </label>
              <input
                id="bug-browser"
                type="text"
                value={form.browserDevice}
                onChange={(e) => setForm({ ...form, browserDevice: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-sky-700 focus:bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="bug-steps" className="block text-xs font-semibold text-slate-700">
                Steps to Reproduce
              </label>
              <textarea
                id="bug-steps"
                rows={4}
                value={form.steps}
                onChange={(e) => setForm({ ...form, steps: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-sky-700 focus:bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="bug-expected" className="block text-xs font-semibold text-slate-700">
                Expected Result
              </label>
              <textarea
                id="bug-expected"
                rows={2}
                value={form.expected}
                onChange={(e) => setForm({ ...form, expected: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-sky-700 focus:bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="bug-actual" className="block text-xs font-semibold text-slate-700">
                Actual Result
              </label>
              <textarea
                id="bug-actual"
                rows={2}
                value={form.actual}
                onChange={(e) => setForm({ ...form, actual: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-sky-700 focus:bg-white"
              />
            </div>
          </div>
        </div>

        {/* Live Output Panel */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
              <button
                type="button"
                onClick={() => setFormat("markdown")}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  format === "markdown"
                    ? "bg-sky-700 text-white"
                    : "text-slate-700 hover:text-slate-900"
                }`}
              >
                Markdown
              </button>
              <button
                type="button"
                onClick={() => setFormat("text")}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  format === "text"
                    ? "bg-sky-700 text-white"
                    : "text-slate-700 hover:text-slate-900"
                }`}
              >
                Plain Text
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? "Copied!" : "Copy to Clipboard"}</span>
            </button>
          </div>

          <pre className="p-4 rounded-xl bg-slate-900 text-slate-100 text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap font-mono min-h-[340px]">
            {generatedOutput}
          </pre>
        </div>
      </div>

      {/* Neojan CTA Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
            Built-In QA &amp; Issue Tracking
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            Track QA Bugs, Sprints &amp; Client Invoicing Together in Neojan
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Move beyond copy-pasted bug docs—track bugs on the free Neojan Starter plan (₹0/month up to 5 users) or upgrade to Growth at ₹2,499/month (+ 18% GST) for sprints, HR approvals, and GST invoicing.
          </p>
        </div>
        <Link
          href="/pricing"
          className="inline-flex items-center px-5 py-3 rounded-lg text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 transition-colors shrink-0"
        >
          <span>View Neojan INR Pricing</span>
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
