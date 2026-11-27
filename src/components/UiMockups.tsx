"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ClipboardList,
  Cpu,
  Database,
  FileText,
  Globe,
  Kanban,
  LayoutDashboard,
  Lock,
  Users,
  Wallet,
} from "lucide-react";

export function NeojanDashboardMockup() {
  const [activeTab, setActiveTab] = useState<"tasks" | "hrms" | "payroll">("tasks");

  return (
    <div className="w-full rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden text-slate-800 text-xs sm:text-sm font-sans">
      {/* Window Header */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-3 sm:px-4 py-2.5">
        <div className="flex items-center space-x-1.5 min-w-0">
          <div className="h-2.5 w-2.5 rounded-full bg-slate-300 shrink-0" />
          <div className="h-2.5 w-2.5 rounded-full bg-slate-300 shrink-0" />
          <div className="h-2.5 w-2.5 rounded-full bg-slate-300 shrink-0" />
          <span className="ml-2 text-[11px] font-mono text-slate-600 truncate">
            neojan.com · HRMS &amp; Task Concept
          </span>
        </div>
        <span className="inline-flex items-center rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 border border-slate-200 shrink-0">
          Design Illustration
        </span>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 bg-slate-50 px-2 sm:px-4 overflow-x-auto whitespace-nowrap text-xs">
        <button
          type="button"
          onClick={() => setActiveTab("tasks")}
          className={`flex items-center space-x-2 px-4 py-2.5 font-medium border-b-2 transition-colors ${
            activeTab === "tasks"
              ? "border-sky-700 text-sky-800 bg-white"
              : "border-transparent text-slate-600 hover:text-slate-900"
          }`}
        >
          <LayoutDashboard className="h-4 w-4" />
          <span>Tasks &amp; Bugs</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("hrms")}
          className={`flex items-center space-x-2 px-4 py-2.5 font-medium border-b-2 transition-colors ${
            activeTab === "hrms"
              ? "border-sky-700 text-sky-800 bg-white"
              : "border-transparent text-slate-600 hover:text-slate-900"
          }`}
        >
          <Users className="h-4 w-4" />
          <span>HR &amp; Attendance</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("payroll")}
          className={`flex items-center space-x-2 px-4 py-2.5 font-medium border-b-2 transition-colors ${
            activeTab === "payroll"
              ? "border-sky-700 text-sky-800 bg-white"
              : "border-transparent text-slate-600 hover:text-slate-900"
          }`}
        >
          <Wallet className="h-4 w-4" />
          <span>Payroll &amp; Roles</span>
        </button>
      </div>

      {/* Workspace Preview */}
      <div className="p-4 sm:p-6 space-y-4">
        {activeTab === "tasks" && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-[11px] text-slate-600 font-medium">Module</div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">Task &amp; Sprint Tracking</div>
                <div className="text-[11px] text-slate-500 mt-1">Owners, due dates &amp; status</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-[11px] text-slate-600 font-medium">Module</div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">Bug &amp; Issue Queue</div>
                <div className="text-[11px] text-slate-500 mt-1">Severity tags &amp; QA triage</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-[11px] text-slate-600 font-medium">Security</div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">Role-Scoped Access</div>
                <div className="text-[11px] text-slate-500 mt-1">Team &amp; workspace isolation</div>
              </div>
            </div>

            <div className="rounded-lg bg-slate-50 border border-slate-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="font-semibold text-slate-900 flex items-center gap-2 text-xs">
                  <ClipboardList className="h-4 w-4 text-sky-700" />
                  <span>Illustrative Workflow Layout</span>
                </p>
                <span className="text-[11px] text-slate-500">Conceptual UI</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="pb-2 font-medium">Work Item</th>
                      <th className="pb-2 font-medium">Type</th>
                      <th className="pb-2 font-medium">Stage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    <tr>
                      <td className="py-2.5 font-medium text-slate-900">Leave approval notifications</td>
                      <td className="py-2.5 text-slate-600">Feature Task</td>
                      <td className="py-2.5">
                        <span className="inline-flex px-2 py-0.5 rounded text-[11px] bg-sky-50 text-sky-800 border border-sky-200 font-medium">
                          In Review
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-medium text-slate-900">Export timezone formatting</td>
                      <td className="py-2.5 text-slate-600">Bug Fix</td>
                      <td className="py-2.5">
                        <span className="inline-flex px-2 py-0.5 rounded text-[11px] bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium">
                          Verified
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-medium text-slate-900">Monthly payroll summary</td>
                      <td className="py-2.5 text-slate-600">HR Workflow</td>
                      <td className="py-2.5">
                        <span className="inline-flex px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-800 border border-slate-200 font-medium">
                          Scheduled
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {activeTab === "hrms" && (
          <div className="space-y-3">
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-4">
              <div>
                <div className="font-semibold text-slate-900 text-xs sm:text-sm">
                  Employee Directory &amp; Onboarding Records
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  Centralized department assignments, reporting managers, and role permissions.
                </div>
              </div>
              <span className="px-2.5 py-1 text-[11px] rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium shrink-0">
                Core HR
              </span>
            </div>
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-4">
              <div>
                <div className="font-semibold text-slate-900 text-xs sm:text-sm">
                  Attendance &amp; Leave Approval Flows
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  Team members submit leave requests directly; managers approve with clear audit history.
                </div>
              </div>
              <span className="px-2.5 py-1 text-[11px] rounded bg-sky-50 text-sky-800 border border-sky-200 font-medium shrink-0">
                Approvals
              </span>
            </div>
          </div>
        )}

        {activeTab === "payroll" && (
          <div className="space-y-3">
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
              <div className="font-semibold text-slate-900 text-xs sm:text-sm">
                Structured Payroll &amp; Role-Restricted Visibility
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Payroll records, salary structures, and cycle exports are isolated to authorized HR and finance roles—separating sensitive compensation workflows from general team task boards.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-500">
        Illustrative interface diagram showing Neojan&apos;s HRMS and task capabilities (not a live customer screenshot).
      </div>
    </div>
  );
}

export function TalentgateDashboardMockup() {
  return (
    <div className="w-full rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden text-slate-800 text-xs sm:text-sm font-sans">
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-3 sm:px-4 py-2.5">
        <div className="flex items-center space-x-1.5 min-w-0">
          <div className="h-2.5 w-2.5 rounded-full bg-slate-300 shrink-0" />
          <div className="h-2.5 w-2.5 rounded-full bg-slate-300 shrink-0" />
          <div className="h-2.5 w-2.5 rounded-full bg-slate-300 shrink-0" />
          <span className="ml-2 text-[11px] font-mono text-slate-600 truncate">
            Talentgate · Hiring Pipeline Concept
          </span>
        </div>
        <span className="inline-flex items-center rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 border border-slate-200 shrink-0">
          Design Illustration
        </span>
      </div>

      <div className="p-4 sm:p-6 overflow-x-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 min-w-[540px]">
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <span className="font-semibold text-slate-800 flex items-center gap-1.5 text-xs">
                <Users className="h-3.5 w-3.5 text-slate-600" />
                <span>Screening</span>
              </span>
              <span className="text-[11px] font-mono text-slate-600">Stage 1</span>
            </div>
            <div className="p-3 rounded bg-white border border-slate-200 space-y-1.5">
              <div className="font-semibold text-slate-900 text-xs">Sample Applicant A</div>
              <div className="text-[11px] text-slate-600">Full-Stack Engineer</div>
              <div className="text-[11px] text-slate-500 flex items-center gap-1">
                <FileText className="h-3 w-3 text-sky-700" /> React, Node.js, PostgreSQL
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <span className="font-semibold text-sky-800 flex items-center gap-1.5 text-xs">
                <Kanban className="h-3.5 w-3.5 text-sky-700" />
                <span>Interview</span>
              </span>
              <span className="text-[11px] font-mono text-sky-800">Stage 2</span>
            </div>
            <div className="p-3 rounded bg-white border border-sky-200 space-y-1.5">
              <div className="font-semibold text-slate-900 text-xs">Sample Applicant B</div>
              <div className="text-[11px] text-slate-600">Backend Developer</div>
              <div className="text-[11px] text-sky-800 bg-sky-50 px-2 py-1 rounded border border-sky-100 font-medium">
                Structured Scorecard Attached
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <span className="font-semibold text-emerald-800 flex items-center gap-1.5 text-xs">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                <span>Decision</span>
              </span>
              <span className="text-[11px] font-mono text-emerald-800">Stage 3</span>
            </div>
            <div className="p-3 rounded bg-white border border-emerald-200 space-y-1.5">
              <div className="font-semibold text-slate-900 text-xs">Sample Applicant C</div>
              <div className="text-[11px] text-slate-600">Product Designer</div>
              <div className="text-[11px] text-emerald-800 font-medium">
                Automated Status Notification
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-500">
        Illustrative interface diagram showing Talentgate&apos;s planned hiring pipeline (launching soon).
      </div>
    </div>
  );
}

export function CustomSoftwareArchitectureDiagram() {
  return (
    <div className="w-full rounded-xl border border-slate-200 bg-white p-5 sm:p-8 shadow-xs text-slate-800 font-sans space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
            Reference System Blueprint
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            How We Structure Production Web &amp; Mobile Systems
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
            Every platform cleanly separates user interfaces, authenticated API boundaries, business workflows, and PostgreSQL storage so features evolve safely.
          </p>
        </div>
        <span className="text-[11px] font-medium text-slate-600 bg-slate-50 px-2.5 py-1 rounded border border-slate-200 w-fit shrink-0">
          Architecture Illustration
        </span>
      </div>

      {/* Original SVG Flow Illustration */}
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 sm:p-4 overflow-x-auto">
        <svg
          viewBox="0 0 880 120"
          className="w-full min-w-[620px] h-auto"
          role="img"
          aria-label="Four-layer web and mobile software architecture flow"
        >
          <rect x="8" y="16" width="190" height="88" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="103" y="45" textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="700">LAYER 01 · CLIENTS</text>
          <text x="103" y="66" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">Web &amp; Mobile UI</text>
          <text x="103" y="84" textAnchor="middle" fill="#475569" fontSize="10">Next.js · React Native</text>

          <line x1="198" y1="60" x2="226" y2="60" stroke="#0369a1" strokeWidth="1.8" />
          <polygon points="222,55 232,60 222,65" fill="#0369a1" />

          <rect x="232" y="16" width="190" height="88" rx="8" fill="#f0f9ff" stroke="#0369a1" strokeWidth="1.6" />
          <text x="327" y="45" textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="700">LAYER 02 · ACCESS</text>
          <text x="327" y="66" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">Auth &amp; API Gateway</text>
          <text x="327" y="84" textAnchor="middle" fill="#334155" fontSize="10">RBAC · Schema Checks</text>

          <line x1="422" y1="60" x2="450" y2="60" stroke="#0369a1" strokeWidth="1.8" />
          <polygon points="446,55 456,60 446,65" fill="#0369a1" />

          <rect x="456" y="16" width="190" height="88" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="551" y="45" textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="700">LAYER 03 · LOGIC</text>
          <text x="551" y="66" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">Workflow Services</text>
          <text x="551" y="84" textAnchor="middle" fill="#475569" fontSize="10">Node.js · Webhooks · Jobs</text>

          <line x1="646" y1="60" x2="674" y2="60" stroke="#047857" strokeWidth="1.8" />
          <polygon points="670,55 680,60 670,65" fill="#047857" />

          <rect x="680" y="16" width="192" height="88" rx="8" fill="#ecfdf5" stroke="#047857" strokeWidth="1.6" />
          <text x="776" y="45" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="700">LAYER 04 · DATA</text>
          <text x="776" y="66" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">PostgreSQL Store</text>
          <text x="776" y="84" textAnchor="middle" fill="#334155" fontSize="10">ACID Schemas · Backups</text>
        </svg>
      </div>

      {/* Supporting 4-Column Layer Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
          <div className="inline-flex p-2 rounded-lg bg-sky-100 text-sky-800 border border-sky-200">
            <Globe className="h-5 w-5" />
          </div>
          <h3 className="font-semibold text-slate-900 text-sm">1. Client Applications</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Next.js web portals and React Native iOS/Android apps sharing typed API contracts.
          </p>
        </div>

        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
          <div className="inline-flex p-2 rounded-lg bg-indigo-100 text-indigo-800 border border-indigo-200">
            <Lock className="h-5 w-5" />
          </div>
          <h3 className="font-semibold text-slate-900 text-sm">2. Auth &amp; API Layer</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Session validation, role-based access control (RBAC), and payload schema checks.
          </p>
        </div>

        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
          <div className="inline-flex p-2 rounded-lg bg-slate-200 text-slate-800 border border-slate-300">
            <Cpu className="h-5 w-5" />
          </div>
          <h3 className="font-semibold text-slate-900 text-sm">3. Workflow Services</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Node.js approval queues, webhook handlers, billing sync, and background workers.
          </p>
        </div>

        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
          <div className="inline-flex p-2 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-200">
            <Database className="h-5 w-5" />
          </div>
          <h3 className="font-semibold text-slate-900 text-sm">4. Relational Data</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            PostgreSQL schemas with foreign-key integrity, indexing, and automated backups.
          </p>
        </div>
      </div>
    </div>
  );
}
