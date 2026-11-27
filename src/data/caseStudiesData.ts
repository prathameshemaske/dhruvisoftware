export interface CaseStudyItem {
  id: string;
  slug: string;
  title: string;
  engagementType: "Client Domain Engagement" | "In-House Product Engineering";
  client: string;
  industry: string;
  industrySlug: string;
  summary: string;
  overview: string;
  challenge: string;
  objectives: string[];
  solution: string;
  architectureDetails: string[];
  featuresImplemented: string[];
  qaAndTesting: string[];
  securityConsiderations: string[];
  results: Array<{ metric: string; label: string }>;
  techStack: string[];
  relatedServiceSlugs: string[];
  relatedTechnologySlugs: string[];
  featured: boolean;
  category: string;
}

export const caseStudiesData: CaseStudyItem[] = [
  {
    id: "supply-chain-automation",
    slug: "supply-chain-automation",
    title: "Centralizing Multi-Location Inventory & Operations for Logistics Management",
    engagementType: "Client Domain Engagement",
    client: "Logistics & Distribution Organization",
    industry: "Logistics & Supply Chain",
    industrySlug: "logistics",
    summary:
      "Replaced disconnected spreadsheets and email approvals across warehouse locations with a unified web operations and inventory management platform.",
    overview:
      "A growing logistics and distribution operation needed one reliable system of record for stock levels, order routing, and branch approvals across multiple warehouses.",
    challenge:
      "Warehouse teams relied on separate spreadsheets and manual email threads across 14 warehouse locations, resulting in stock discrepancies, delayed order approvals, and limited visibility for operations managers.",
    objectives: [
      "Consolidate branch inventory records into a single PostgreSQL source of truth.",
      "Automate multi-step order routing and manager approval workflows.",
      "Provide fast search, stock alerts, and exportable operational reports.",
      "Enforce branch-level and role-based permissions across staff and leadership.",
    ],
    solution:
      "Dhruvi Software Solutions designed and built a custom Next.js and Node.js web platform backed by PostgreSQL, uniting inventory adjustments, dispatch approvals, carrier status integrations, and audit-logged reporting.",
    architectureDetails: [
      "Modular Node.js and TypeScript REST API paired with PostgreSQL relational schemas",
      "Next.js App Router portal with responsive data tables, filtering, and CSV/PDF exports",
      "Webhook and API connectors for carrier tracking and dispatch updates",
      "Role-based access permissions separating warehouse operators, branch leads, and admins",
    ],
    featuresImplemented: [
      "Centralized stock ledger with branch transfer tracking",
      "Rule-based approval queues replacing email sign-offs",
      "Carrier tracking integration and dispatch status views",
      "Scheduled operational summary exports for management",
    ],
    qaAndTesting: [
      "End-to-end validation of stock adjustment edge cases and concurrent updates",
      "Permission boundary testing across branch manager and staff roles",
      "Cross-browser and tablet usability checks for warehouse floor workflows",
    ],
    securityConsiderations: [
      "Role-based access control restricting write actions by branch and user role",
      "Server-side input validation and audit trails on inventory and order state changes",
      "Encrypted HTTPS transport and parameterized database queries",
    ],
    results: [
      { metric: "Unified", label: "Single inventory system across branches" },
      { metric: "Real-Time", label: "Stock & dispatch status visibility" },
      { metric: "Auditable", label: "Approval workflows replacing email chains" },
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    relatedServiceSlugs: [
      "custom-software-development",
      "web-application-development",
      "api-integration",
    ],
    relatedTechnologySlugs: ["nextjs", "typescript", "nodejs", "postgresql"],
    featured: true,
    category: "Custom Software Engineering",
  },
  {
    id: "recruitment-platform-scaling",
    slug: "recruitment-platform-scaling",
    title: "Engineering Talentgate: Multi-Workspace Applicant Tracking & Hiring Pipeline",
    engagementType: "In-House Product Engineering",
    client: "In-House Product (Talentgate by Dhruvi)",
    industry: "HR & Recruitment",
    industrySlug: "hr-and-recruitment",
    summary:
      "Designed and engineered Talentgate, our in-house SaaS recruitment suite with visual Kanban hiring pipelines, structured resume indexing, and team scorecards.",
    overview:
      "Talentgate is an internal software product built by Dhruvi Software Solutions to give growing companies a focused, fast alternative to bloated applicant tracking software.",
    challenge:
      "Hiring managers and recruiters often struggle with cluttered enterprise ATS interfaces or manual spreadsheet trackers that slow down candidate screening and fragment interviewer feedback.",
    objectives: [
      "Build a clean multi-workspace SaaS foundation isolating each company's candidate data.",
      "Design an intuitive drag-and-drop pipeline for moving candidates across hiring stages.",
      "Index uploaded resumes by skill and experience for quick recruiter search.",
      "Standardize interviewer evaluation with structured scorecards and automated email updates.",
    ],
    solution:
      "Our product engineering team architected Talentgate using Next.js, TypeScript, Node.js, and PostgreSQL with workspace isolation, structured CV parsing workflows, collaborative feedback rubrics, and automated candidate notification triggers.",
    architectureDetails: [
      "Multi-workspace PostgreSQL schema isolating tenant jobs, candidates, and scorecards",
      "Next.js interactive Kanban pipeline board with optimistic state updates",
      "Automated resume parsing and keyword indexing service",
      "Transactional email notifications triggered on stage transitions",
    ],
    featuresImplemented: [
      "Job requisition management and structured application intake",
      "Kanban candidate pipeline with customizable hiring stages",
      "Interviewer scorecards and collaborative review notes",
      "Candidate search by skill tags, experience, and role status",
    ],
    qaAndTesting: [
      "Workspace isolation verification ensuring zero cross-tenant data leakage",
      "File upload validation and malformed CV edge-case testing",
      "Responsive layout testing across desktop and tablet hiring workflows",
    ],
    securityConsiderations: [
      "Tenant-scoped authorization checks on every API endpoint",
      "Sanitized document parsing and restricted file-type validation",
      "Role-gated access to candidate PII and interview evaluations",
    ],
    results: [
      { metric: "Multi-Tenant", label: "Isolated company workspaces" },
      { metric: "Kanban UI", label: "Visual candidate stage tracking" },
      { metric: "Structured", label: "Consistent interview scorecards" },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
    relatedServiceSlugs: [
      "saas-development",
      "web-application-development",
      "product-engineering",
    ],
    relatedTechnologySlugs: ["nextjs", "react", "typescript", "postgresql"],
    featured: true,
    category: "SaaS Product Engineering",
  },
  {
    id: "fintech-portal-modernization",
    slug: "fintech-portal-modernization",
    title: "Modernizing a Legacy Financial Reporting Portal into a Responsive Web Application",
    engagementType: "Client Domain Engagement",
    client: "Financial Services Organization",
    industry: "Finance & Services",
    industrySlug: "finance",
    summary:
      "Incrementally refactored an aging financial reporting portal into a fast, maintainable React and Next.js web application without interrupting daily reporting.",
    overview:
      "A financial services team depended on a legacy internal reporting portal that had become slow during peak reporting windows and difficult to maintain or extend.",
    challenge:
      "The legacy application suffered from sluggish page renders, heavy database queries during peak hours, outdated UI controls, and brittle code that made simple enhancements risky.",
    objectives: [
      "Replace slow legacy screens with a responsive Next.js and TypeScript interface.",
      "Eliminate database query bottlenecks on high-volume financial summary tables.",
      "Execute the upgrade incrementally so daily operations never experience downtime.",
      "Strengthen role-based access control across analyst and manager views.",
    ],
    solution:
      "Using an incremental modernization plan, we connected a modern Next.js frontend and Node.js API layer to the core financial data store, indexed slow reporting queries, and migrated modules one workflow at a time.",
    architectureDetails: [
      "Incremental strangler-pattern rollout preserving existing core workflows during transition",
      "Next.js App Router views with server-rendered initial data and responsive filtering",
      "PostgreSQL query tuning and indexing for heavy reporting tables",
      "Strict session authentication and role-based view permissions",
    ],
    featuresImplemented: [
      "Fast interactive financial tables with server-side pagination and filters",
      "Role-scoped dashboards for analysts, reviewers, and leadership",
      "Exportable audit-friendly summary reports",
      "Clean, responsive interface usable across desktop and tablet devices",
    ],
    qaAndTesting: [
      "Parallel output comparison between legacy reports and modernized endpoints",
      "Query profiling under simulated peak reporting loads",
      "Permission verification across every user tier before module cutover",
    ],
    securityConsiderations: [
      "Strict server-side authorization checks on every reporting endpoint",
      "Parameterized queries and audit logging on report exports",
      "Secure session management and least-privilege database roles",
    ],
    results: [
      { metric: "Zero", label: "Operational downtime during phased rollout" },
      { metric: "Indexed", label: "Optimized reporting queries & pagination" },
      { metric: "Maintainable", label: "Modular TypeScript & React codebase" },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
    relatedServiceSlugs: [
      "software-modernization",
      "web-application-development",
      "enterprise-software-development",
    ],
    relatedTechnologySlugs: ["nextjs", "react", "typescript", "postgresql"],
    featured: true,
    category: "Software Modernization",
  },
];
