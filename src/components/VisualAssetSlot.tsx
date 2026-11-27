import React from "react";
import Image from "next/image";

export type ArchitectureVariant =
  | "logistics-sync"
  | "talentgate-ats"
  | "fintech-modernization"
  | "default";

interface VisualAssetSlotProps {
  /** Provide an authentic image path once available (e.g. "/screenshots/neojan-tasks.png"). */
  imageSrc?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  caption: string;
  variant?: ArchitectureVariant;
  title?: string;
}

/**
 * Future-ready media slot.
 * Renders an authentic screenshot when `imageSrc` is supplied, or an original
 * inline SVG system architecture illustration clearly labeled as an architectural diagram.
 */
export function VisualAssetSlot({
  imageSrc,
  imageAlt = "",
  imageWidth = 1200,
  imageHeight = 675,
  caption,
  variant = "default",
  title,
}: VisualAssetSlotProps) {
  if (imageSrc) {
    return (
      <figure className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
          className="w-full h-auto object-cover"
        />
        <figcaption className="px-4 py-2.5 text-xs text-slate-600 border-t border-slate-200 bg-slate-50">
          {caption}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-slate-800">
          {title || "System Architecture Diagram"}
        </span>
        <span className="text-[11px] font-medium text-slate-600 bg-white px-2 py-0.5 rounded border border-slate-200">
          Design Illustration · Architecture Flow
        </span>
      </div>
      <div className="p-4 sm:p-6 bg-white">
        <ArchitectureSvg variant={variant} />
      </div>
      <figcaption className="px-4 py-2.5 text-xs text-slate-600 border-t border-slate-200 bg-slate-50">
        {caption}
      </figcaption>
    </figure>
  );
}

function ArchitectureSvg({ variant }: { variant: ArchitectureVariant }) {
  if (variant === "logistics-sync") {
    return (
      <svg
        viewBox="0 0 820 220"
        className="w-full h-auto"
        role="img"
        aria-label="Multi-location warehouse inventory and approval architecture diagram"
      >
        <rect x="0" y="0" width="820" height="220" rx="8" fill="#f8fafc" />
        {/* Branch Nodes */}
        <rect x="24" y="26" width="165" height="46" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="106" y="47" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">Warehouse Branches</text>
        <text x="106" y="63" textAnchor="middle" fill="#475569" fontSize="10">Stock &amp; Dispatch Events</text>

        <rect x="24" y="90" width="165" height="46" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="106" y="111" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">Manager Portal</text>
        <text x="106" y="127" textAnchor="middle" fill="#475569" fontSize="10">Next.js Approval Queue</text>

        <rect x="24" y="154" width="165" height="46" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="106" y="175" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">Carrier Webhooks</text>
        <text x="106" y="191" textAnchor="middle" fill="#475569" fontSize="10">Tracking &amp; Status Sync</text>

        {/* Connectors Left -> Middle */}
        <line x1="189" y1="49" x2="295" y2="105" stroke="#0369a1" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="189" y1="113" x2="295" y2="113" stroke="#0369a1" strokeWidth="1.5" />
        <line x1="189" y1="177" x2="295" y2="121" stroke="#0369a1" strokeWidth="1.5" strokeDasharray="4 3" />

        {/* API & RBAC Layer */}
        <rect x="295" y="60" width="210" height="106" rx="10" fill="#f0f9ff" stroke="#0369a1" strokeWidth="1.8" />
        <text x="400" y="92" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="700">NODE.JS + TYPESCRIPT API</text>
        <text x="400" y="114" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">RBAC &amp; Approval Rules</text>
        <text x="400" y="134" textAnchor="middle" fill="#334155" fontSize="10">Branch Permissions · Audit Logs</text>
        <text x="400" y="150" textAnchor="middle" fill="#334155" fontSize="10">CSV / PDF Export Workers</text>

        {/* Connector Middle -> Right */}
        <line x1="505" y1="113" x2="590" y2="113" stroke="#047857" strokeWidth="1.8" />
        <polygon points="586,108 596,113 586,118" fill="#047857" />

        {/* PostgreSQL Ledger */}
        <rect x="596" y="54" width="200" height="118" rx="10" fill="#ecfdf5" stroke="#047857" strokeWidth="1.8" />
        <text x="696" y="88" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="700">POSTGRESQL LEDGER</text>
        <text x="696" y="110" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">Unified Inventory</text>
        <text x="696" y="130" textAnchor="middle" fill="#334155" fontSize="10">ACID Stock Transactions</text>
        <text x="696" y="146" textAnchor="middle" fill="#334155" fontSize="10">Branch Transfer History</text>
      </svg>
    );
  }

  if (variant === "talentgate-ats") {
    return (
      <svg
        viewBox="0 0 820 220"
        className="w-full h-auto"
        role="img"
        aria-label="Multi-workspace applicant tracking architecture diagram"
      >
        <rect x="0" y="0" width="820" height="220" rx="8" fill="#f8fafc" />
        <rect x="24" y="48" width="175" height="124" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="111" y="82" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="700">NEXT.JS WORKSPACE</text>
        <text x="111" y="104" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">Kanban Hiring UI</text>
        <text x="111" y="126" textAnchor="middle" fill="#475569" fontSize="10">Stage Transitions</text>
        <text x="111" y="142" textAnchor="middle" fill="#475569" fontSize="10">Interviewer Scorecards</text>

        <line x1="199" y1="110" x2="262" y2="110" stroke="#0369a1" strokeWidth="1.8" />
        <polygon points="258,105 268,110 258,115" fill="#0369a1" />

        <rect x="268" y="48" width="230" height="124" rx="10" fill="#f0f9ff" stroke="#0369a1" strokeWidth="1.8" />
        <text x="383" y="82" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="700">API &amp; INDEXING SERVICES</text>
        <text x="383" y="104" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">Tenant Isolation Layer</text>
        <text x="383" y="126" textAnchor="middle" fill="#334155" fontSize="10">CV Skill Extraction &amp; Tagging</text>
        <text x="383" y="142" textAnchor="middle" fill="#334155" fontSize="10">Automated Candidate Emails</text>

        <line x1="498" y1="110" x2="562" y2="110" stroke="#047857" strokeWidth="1.8" />
        <polygon points="558,105 568,110 558,115" fill="#047857" />

        <rect x="568" y="48" width="228" height="124" rx="10" fill="#ecfdf5" stroke="#047857" strokeWidth="1.8" />
        <text x="682" y="82" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="700">POSTGRESQL TENANT DB</text>
        <text x="682" y="104" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">Isolated Workspaces</text>
        <text x="682" y="126" textAnchor="middle" fill="#334155" fontSize="10">Scoped Jobs &amp; Candidate PII</text>
        <text x="682" y="142" textAnchor="middle" fill="#334155" fontSize="10">Role-Gated Evaluations</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 820 220"
      className="w-full h-auto"
      role="img"
      aria-label="Incremental legacy portal modernization architecture diagram"
    >
      <rect x="0" y="0" width="820" height="220" rx="8" fill="#f8fafc" />
      <rect x="24" y="34" width="185" height="68" rx="8" fill="#f0f9ff" stroke="#0369a1" strokeWidth="1.8" />
      <text x="116" y="62" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="700">NEW MODULES</text>
      <text x="116" y="81" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">Next.js + TypeScript UI</text>

      <rect x="24" y="120" width="185" height="68" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="116" y="148" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">LEGACY MODULES</text>
      <text x="116" y="167" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="600">Kept Active Until Cutover</text>

      <line x1="209" y1="68" x2="290" y2="105" stroke="#0369a1" strokeWidth="1.6" />
      <line x1="209" y1="154" x2="290" y2="115" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />

      <rect x="290" y="54" width="225" height="112" rx="10" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
      <text x="402" y="86" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="700">PARALLEL VERIFICATION LAYER</text>
      <text x="402" y="108" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">Node.js API &amp; Parity Checks</text>
      <text x="402" y="128" textAnchor="middle" fill="#475569" fontSize="10">Strict Role Permissions &amp; Auth</text>
      <text x="402" y="144" textAnchor="middle" fill="#475569" fontSize="10">Report Output Reconciliation</text>

      <line x1="515" y1="110" x2="585" y2="110" stroke="#047857" strokeWidth="1.8" />
      <polygon points="581,105 591,110 581,115" fill="#047857" />

      <rect x="591" y="54" width="205" height="112" rx="10" fill="#ecfdf5" stroke="#047857" strokeWidth="1.8" />
      <text x="693" y="86" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="700">TUNED POSTGRESQL</text>
      <text x="693" y="108" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">Indexed Reporting DB</text>
      <text x="693" y="128" textAnchor="middle" fill="#334155" fontSize="10">Composite Indexes &amp; Pagination</text>
      <text x="693" y="144" textAnchor="middle" fill="#334155" fontSize="10">Zero-Downtime Cutover</text>
    </svg>
  );
}
