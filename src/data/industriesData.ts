export interface IndustryItem {
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  intro: string;
  problems: Array<{ title: string; detail: string }>;
  solutions: string[];
  workflows: string[];
  securityAndReliability: string[];
  integrations: string[];
  technologies: string[];
  proofLinks: Array<{ label: string; href: string; note: string }>;
  relatedServiceSlugs: string[];
  faqs: Array<{ question: string; answer: string }>;
}

export const industriesData: IndustryItem[] = [
  {
    slug: "logistics",
    name: "Logistics & Supply Chain",
    seoTitle: "Logistics & Supply Chain Software Development",
    seoDescription:
      "Custom logistics, warehouse inventory, and dispatch management software built with Next.js, Node.js, React Native, and PostgreSQL.",
    headline: "Custom Software for Logistics, Warehousing & Dispatch Operations",
    intro:
      "Distribution and logistics teams often lose hours reconciling spreadsheets, branch emails, and carrier updates. We build centralized inventory portals, approval workflows, and mobile-ready dispatch tools tailored to your multi-location operations.",
    problems: [
      {
        title: "Fragmented Multi-Warehouse Inventory",
        detail: "Branch spreadsheets fall out of sync quickly, causing stockouts, over-ordering, and manual reconciliation delays.",
      },
      {
        title: "Email-Based Order & Transfer Approvals",
        detail: "Waiting on manual email threads slows down inter-branch transfers and hides who approved what.",
      },
      {
        title: "Disconnected Carrier & Accounting Tools",
        detail: "Staff re-key shipment statuses and invoice details across separate vendor portals.",
      },
    ],
    solutions: [
      "Multi-branch warehouse inventory and stock ledger portals",
      "Automated order routing and multi-level manager approval queues",
      "Cross-platform mobile apps for field check-ins and barcode/status updates",
      "Carrier webhook and ERP/accounting API integrations",
    ],
    workflows: [
      "Inbound stock receipt -> branch ledger update -> low-stock threshold alerts",
      "Order creation -> automated credit/stock check -> manager approval -> dispatch tracking",
      "Inter-warehouse transfer request -> transit status -> destination sign-off",
    ],
    securityAndReliability: [
      "Branch-scoped role permissions so staff only access assigned warehouse records",
      "Full audit trails on every stock adjustment, transfer, and order override",
      "Transactional PostgreSQL updates preventing race conditions during concurrent stock edits",
    ],
    integrations: [
      "Shipping carrier tracking APIs and webhooks",
      "Accounting & billing software connectors",
      "CSV/PDF manifest and inventory report generators",
    ],
    technologies: ["Next.js", "React", "Node.js", "TypeScript", "PostgreSQL", "React Native"],
    proofLinks: [
      {
        label: "Centralizing Multi-Location Inventory & Operations",
        href: "/work/supply-chain-automation",
        note: "Case Study — Replaced spreadsheets across 14 warehouse locations with a unified portal.",
      },
    ],
    relatedServiceSlugs: [
      "custom-software-development",
      "web-application-development",
      "api-integration",
    ],
    faqs: [
      {
        question: "Can custom logistics software connect with our existing accounting or ERP system?",
        answer:
          "Yes. We build REST API and webhook integrations that sync orders, invoices, and stock movements with your existing accounting or ERP tools.",
      },
      {
        question: "Can warehouse teams use the system on tablets or mobile devices?",
        answer:
          "Yes. Our web portals are responsive across desktop and tablet screens, and we can pair them with React Native mobile apps when offline support or camera scanning is required.",
      },
    ],
  },
  {
    slug: "hr-and-recruitment",
    name: "HR & Recruitment",
    seoTitle: "HR & Recruitment Software Development",
    seoDescription:
      "Custom HRMS, payroll portals, and applicant tracking software engineered by the creators of Neojan and Talentgate.",
    headline: "HRMS, Payroll & Applicant Tracking Software Engineering",
    intro:
      "Because Dhruvi Software Solutions builds and operates Neojan (HRMS, payroll, and task management) and Talentgate (applicant tracking and hiring pipelines), we bring direct product experience to HR portals, onboarding systems, and recruitment platforms.",
    problems: [
      {
        title: "Disconnected HR, Attendance & Task Tools",
        detail: "Teams juggle separate tools for leave approvals, payroll inputs, and daily project tracking.",
      },
      {
        title: "Unstructured Hiring Pipelines",
        detail: "Candidate resumes sit in shared inboxes while interview feedback is lost across chat messages.",
      },
      {
        title: "Sensitive Employee Data Exposure",
        detail: "Spreadsheet-based HR tracking lacks granular permission separation between managers, HR, and finance.",
      },
    ],
    solutions: [
      "Custom HRMS portals for employee records, leave, and attendance workflows",
      "Applicant tracking systems (ATS) with visual pipelines and interview scorecards",
      "Employee onboarding portals and internal workflow automation",
      "Payroll calculation helpers and structured export integrations",
    ],
    workflows: [
      "Job posting -> CV intake & skill indexing -> Kanban screening -> interviewer scorecard -> offer tracking",
      "Employee onboarding -> document checklist -> role provisioning -> leave & attendance cycle",
    ],
    securityAndReliability: [
      "Strict role-based access control (RBAC) protecting payroll and candidate PII",
      "Workspace-isolated multi-tenant database design for HR SaaS products",
      "Validated file uploads and sanitized document parsing pipelines",
    ],
    integrations: [
      "Transactional email providers for candidate and employee notifications",
      "Calendar scheduling and interview invite workflows",
      "Accounting exports and payroll reporting formats",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
    proofLinks: [
      {
        label: "Neojan — Live HRMS & Task Management Platform",
        href: "/products/neojan",
        note: "In-house product managing HR, payroll, tasks, and team collaboration.",
      },
      {
        label: "Talentgate — Applicant Tracking Suite",
        href: "/work/recruitment-platform-scaling",
        note: "In-house SaaS engineering case study covering Kanban pipelines and scorecards.",
      },
    ],
    relatedServiceSlugs: [
      "saas-development",
      "web-application-development",
      "custom-software-development",
    ],
    faqs: [
      {
        question: "Do you build custom HR portals or integrate with existing HR tools?",
        answer:
          "We do both — building tailored internal HR/onboarding portals when off-the-shelf suites do not match your policies, and integrating with existing payroll or calendar tools via APIs.",
      },
      {
        question: "Can we evaluate Neojan or Talentgate for our own team?",
        answer:
          "Yes. Neojan is live at www.neojan.com, and you can request early launch updates for Talentgate via our contact page.",
      },
    ],
  },
  {
    slug: "finance",
    name: "Financial Services & Portals",
    seoTitle: "Financial Web Portal & Dashboard Development",
    seoDescription:
      "Fast, role-secured financial reporting dashboards, client portals, and legacy system modernization built without operational downtime.",
    headline: "Financial Reporting Portals & Legacy System Modernization",
    intro:
      "Financial operations teams depend on accurate reporting, fast filtering across large tables, and strict permission boundaries. We modernize aging internal financial portals into clean, dependable web applications without disrupting daily operations.",
    problems: [
      {
        title: "Slow Legacy Dashboards During Peak Reporting",
        detail: "Unindexed queries and aging frontend code stall reporting tools right when teams need numbers most.",
      },
      {
        title: "Risky All-at-Once Rewrites",
        detail: "Teams cannot afford downtime or calculation discrepancies when replacing active financial portals.",
      },
      {
        title: "Inconsistent Access Controls & Audit Visibility",
        detail: "Growing teams need clear role boundaries and traceable export/action logs.",
      },
    ],
    solutions: [
      "Incremental legacy financial dashboard modernization",
      "High-speed server-rendered reporting tables with pagination and exports",
      "Client and advisor web portals with role-based access control",
      "Payment gateway and accounting system API integrations",
    ],
    workflows: [
      "Authenticated login -> role-scoped portfolio/ledger view -> filtered report generation -> audit-logged export",
      "Phased strangler-pattern migration -> parallel parity verification -> zero-downtime module cutover",
    ],
    securityAndReliability: [
      "Least-privilege role permissions and server-side validation on all data endpoints",
      "Database query indexing and pagination to prevent timeout failures",
      "Parallel verification testing against legacy calculations before retiring old modules",
    ],
    integrations: [
      "Stripe and payment gateway webhooks",
      "Accounting ledger exports (CSV/PDF) and REST API sync",
      "Internal identity and role directory integration",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
    proofLinks: [
      {
        label: "Modernizing a Legacy Financial Reporting Portal",
        href: "/work/fintech-portal-modernization",
        note: "Case Study — Phased zero-downtime migration to Next.js and optimized PostgreSQL queries.",
      },
    ],
    relatedServiceSlugs: [
      "software-modernization",
      "web-application-development",
      "enterprise-software-development",
    ],
    faqs: [
      {
        question: "How do you prevent errors when migrating a legacy financial dashboard?",
        answer:
          "We migrate module by module and run parallel validation checks comparing legacy outputs against the new APIs before retiring any old screen.",
      },
      {
        question: "Do you handle payment gateway integrations like Stripe?",
        answer:
          "Yes, we regularly integrate Stripe billing, subscriptions, and webhook reconciliation into SaaS and business web portals.",
      },
    ],
  },
  {
    slug: "saas-and-startups",
    name: "SaaS & Startups",
    seoTitle: "SaaS & Startup Software Product Development",
    seoDescription:
      "MVP development, multi-tenant SaaS engineering, and web/mobile product builds for startups and software businesses.",
    headline: "SaaS Application Engineering & Startup MVP Development",
    intro:
      "Startups and SaaS founders need to ship a credible first release quickly without painting themselves into an unmaintainable corner. Because we built and operate our own SaaS products, we focus on clean multi-tenant architecture, clear onboarding, and maintainable TypeScript codebases.",
    problems: [
      {
        title: "Over-Scoped First Versions",
        detail: "Building secondary features before validating core user value burns budget and delays market feedback.",
      },
      {
        title: "Fragile Prototypes That Require a Rewrite",
        detail: "Rushed no-code or unindexed prototypes often break when real teams onboard with multiple roles and workspaces.",
      },
      {
        title: "Disconnected Web, Mobile & Billing Flows",
        detail: "Subscriptions, permissions, and mobile companion apps need one coherent backend architecture.",
      },
    ],
    solutions: [
      "Focused 4–8 week SaaS MVP builds with clean post-launch foundations",
      "Multi-tenant SaaS web applications with workspace isolation and RBAC",
      "Cross-platform React Native companion mobile apps for iOS and Android",
      "Stripe subscription billing, onboarding flows, and admin consoles",
    ],
    workflows: [
      "Core scope definition -> UI prototype -> iterative engineering sprints -> staging testing -> launch",
      "User signup -> workspace creation -> role invites -> Stripe subscription lifecycle",
    ],
    securityAndReliability: [
      "Tenant-isolated PostgreSQL schemas and row/workspace ownership checks",
      "Automated CI/CD pipelines for predictable post-launch feature iterations",
      "100% source code and IP transfer from day one",
    ],
    integrations: [
      "Stripe subscriptions and webhook handling",
      "Transactional email and authentication flows",
      "Third-party CRM, analytics, and customer support APIs",
    ],
    technologies: ["Next.js", "React", "React Native", "Node.js", "TypeScript", "PostgreSQL"],
    proofLinks: [
      {
        label: "Neojan — Live SaaS HRMS & Task Platform",
        href: "/products/neojan",
        note: "In-house SaaS product built and maintained by Dhruvi.",
      },
      {
        label: "Talentgate — Multi-Tenant Recruitment Suite",
        href: "/products/talentgate",
        note: "Upcoming in-house SaaS product.",
      },
    ],
    relatedServiceSlugs: [
      "mvp-development",
      "saas-development",
      "mobile-app-development",
    ],
    faqs: [
      {
        question: "Can we start with a web MVP and add a mobile app later?",
        answer:
          "Yes. We design clean REST APIs and shared TypeScript validation models so a React Native iOS/Android app can connect to the same backend cleanly when you are ready.",
      },
      {
        question: "Will our internal team be able to take over the codebase later?",
        answer:
          "Yes. You receive full Git repository ownership, typed TypeScript code, schema migrations, and clear setup documentation.",
      },
    ],
  },
];
