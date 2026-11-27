"use client";

import React, { useState } from "react";
import { CheckCircle2, Code2, Compass, Cpu, Flag, Layout, Rocket, ShieldCheck } from "lucide-react";

const processSteps = [
  {
    step: "01",
    title: "Discover",
    icon: <Compass className="h-4 w-4" />,
    summary: "Map your business goals, operational bottlenecks, and existing systems before writing code.",
    details: [
      "Stakeholder workflow and pain-point interviews",
      "Existing database, spreadsheet, and API inventory",
      "Scope, timeline, and milestone alignment",
    ],
  },
  {
    step: "02",
    title: "Define",
    icon: <Flag className="h-4 w-4" />,
    summary: "Convert requirements into a clear feature scope, relational schema, and release plan.",
    details: [
      "Prioritized feature breakdown and acceptance criteria",
      "PostgreSQL schema and API contract planning",
      "Sprint milestones and staging schedule",
    ],
  },
  {
    step: "03",
    title: "Design",
    icon: <Layout className="h-4 w-4" />,
    summary: "Design accessible screen layouts, user flows, and interactive prototypes for early validation.",
    details: [
      "Screen wireframes and role-specific navigation flows",
      "Figma UI components and accessible contrast standards",
      "Stakeholder walkthrough before engineering starts",
    ],
  },
  {
    step: "04",
    title: "Engineer",
    icon: <Code2 className="h-4 w-4" />,
    summary: "Build clean, modular TypeScript code across Next.js, Node.js, React Native, and PostgreSQL.",
    details: [
      "Iterative development sprints in your Git repository",
      "Strict TypeScript checks and peer code reviews",
      "Live staging preview URLs for ongoing review",
    ],
  },
  {
    step: "05",
    title: "Test",
    icon: <ShieldCheck className="h-4 w-4" />,
    summary: "Verify functional edge cases, role permissions, mobile responsiveness, and page performance.",
    details: [
      "End-to-end feature and integration validation",
      "Role-based access and input sanitization checks",
      "Cross-browser and mobile device testing",
    ],
  },
  {
    step: "06",
    title: "Launch",
    icon: <Rocket className="h-4 w-4" />,
    summary: "Deploy smoothly to production cloud infrastructure with backups, DNS, and monitoring.",
    details: [
      "Production cloud and database configuration",
      "Zero-downtime cutover and store release packaging",
      "Error logging, backups, and handoff documentation",
    ],
  },
  {
    step: "07",
    title: "Evolve",
    icon: <Cpu className="h-4 w-4" />,
    summary: "Support live users with security patches, performance tuning, and prioritized enhancements.",
    details: [
      "Real-user feedback review after launch",
      "Scheduled dependency and security updates",
      "Incremental Phase-2 features as usage grows",
    ],
  },
];

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="max-w-2xl space-y-2.5">
          <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
            Delivery Methodology
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our 7-Step Software Development Process
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            A structured, predictable delivery cadence from initial discovery to production launch and ongoing care.
          </p>
        </div>

        {/* Accessible Responsive Step Selector (Visible on Mobile & Desktop) */}
        <div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Development process phases">
          {processSteps.map((item, idx) => (
            <button
              key={item.step}
              type="button"
              role="tab"
              aria-selected={activeStep === idx}
              onClick={() => setActiveStep(idx)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap border transition-colors ${
                activeStep === idx
                  ? "bg-sky-700 text-white border-sky-700"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <span className="font-mono">{item.step}</span>
              <span>{item.title}</span>
            </button>
          ))}
        </div>

        {/* Step Detail Panel */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center space-x-3">
                <span className="text-2xl font-extrabold font-mono text-sky-700">
                  {processSteps[activeStep].step}
                </span>
                <div className="p-2 rounded-lg bg-sky-100 text-sky-800 border border-sky-200">
                  {processSteps[activeStep].icon}
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                {processSteps[activeStep].title} Phase
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {processSteps[activeStep].summary}
              </p>
            </div>

            <div className="lg:col-span-7 bg-white rounded-xl p-6 border border-slate-200 space-y-3">
              <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
                Key Activities &amp; Deliverables
              </p>
              <ul className="space-y-2.5">
                {processSteps[activeStep].details.map((detail, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
