export interface ComparisonRow {
  feature: string;
  neojan: string;
  competitor: string;
}

export interface AlternativeSummary {
  name: string;
  positioning: string;
  bestFor: string;
  billingNote: string;
}

export interface CompareEntry {
  slug: string;
  competitorLabel: string;
  title: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  summary: string;
  comparisonRows: ComparisonRow[];
  whenToChooseNeojan: string[];
  whenToChooseCompetitor: string[];
  alternativesOverview?: AlternativeSummary[];
  faqs: Array<{ question: string; answer: string }>;
}

export const compareData: CompareEntry[] = [
  {
    slug: "neojan-vs-jira",
    competitorLabel: "Jira",
    title: "Neojan vs. Jira (2026): INR Pricing, Bug Tracking & Agency Ops",
    metaDescription:
      "Compare Neojan vs. Jira for Indian software agencies and product teams: flat INR plans, GST billing, built-in QA, HRMS/payroll, and client invoicing.",
    h1: "Neojan vs. Jira (2026): INR Pricing, Bug Tracking & Agency Ops",
    eyebrow: "PRODUCT COMPARISON · NEOJAN VS JIRA",
    summary:
      "Jira is built for deep engineering workflow customization, often paired with third-party Marketplace plugins and USD per-seat billing. Neojan consolidates sprint/QA bug tracking, HR/payroll operations, and INR client invoicing into flat Rupee tiers designed for Indian software teams and agencies.",
    comparisonRows: [
      {
        feature: "Pricing Model & Currency",
        neojan: "Starter ₹0/month (up to 5 users); Growth ₹2,499/month (up to 15 users, ₹199/extra user + 18% GST) via Razorpay",
        competitor: "Per-user USD pricing; costs scale directly per seat plus separate Marketplace add-on fees",
      },
      {
        feature: "GST Invoicing & Local Compliance",
        neojan: "GST-compliant INR billing from Dhruvi Software Solutions (Mumbai, India)",
        competitor: "International USD card billing requiring forex reconciliation",
      },
      {
        feature: "QA & Bug Tracking",
        neojan: "Built-in bug tracking on Starter, plus unlimited sprints & backlog management on Growth",
        competitor: "Highly configurable issue workflows and custom fields (often requires admin setup)",
      },
      {
        feature: "HRMS, Leave & Payroll",
        neojan: "Time & basic attendance logs on Starter; full employee directory & multi-level leave approvals on Growth",
        competitor: "Not included; requires separate HR and payroll software tools",
      },
      {
        feature: "Client Invoicing in INR",
        neojan: "Native client invoicing and retainer/milestone tracking inside the same workspace",
        competitor: "Not included; requires separate accounting or Harvest/Tempo invoicing plugins",
      },
      {
        feature: "Onboarding & Admin Overhead",
        neojan: "Ready to run in minutes without dedicated Jira administration",
        competitor: "Powerful scheme customization with higher configuration overhead",
      },
    ],
    whenToChooseNeojan: [
      "You run an Indian software agency, IT consultancy, or SME looking for predictable INR pricing with GST billing.",
      "You want project tracking, QA bug queues, team HR/payroll, and INR client invoicing in one subscription.",
      "Your team prefers fast day-one setup over maintaining complex workflow schemes and paid add-ons.",
    ],
    whenToChooseCompetitor: [
      "You have a large enterprise engineering organization deeply standardized on Atlassian Bitbucket, Confluence, and custom JQL automation.",
      "You require specialized Marketplace plugins (such as enterprise portfolio or compliance extensions) already approved by your IT team.",
    ],
    faqs: [
      {
        question: "How does Neojan pricing compare to Jira for a 5–15 person team?",
        answer:
          "Neojan Starter is free (₹0/month) for up to 5 users, and Neojan Growth is ₹2,499/month (+ 18% GST) for up to 15 users (₹199 per additional user)—billed cleanly in INR without USD forex fluctuations.",
      },
      {
        question: "Does Neojan include bug tracking and QA workflows without plugins?",
        answer:
          "Yes. Basic bug tracking is included in the free Starter plan, and Growth unlocks unlimited sprints, backlog management, and approval workflows.",
      },
      {
        question: "Can we also manage CRM proposals and client invoicing inside Neojan?",
        answer:
          "Yes. Neojan Growth includes employee directory, leave approvals, CRM (clients & proposals), and GST-compliant client invoicing with online payment links.",
      },
      {
        question: "How can we pay for Neojan subscriptions in India?",
        answer:
          "Paid plans are payable monthly or annually in INR via Razorpay supporting UPI, Debit/Credit Cards, Net Banking, and Payment Links.",
      },
    ],
  },
  {
    slug: "neojan-vs-zoho-sprints",
    competitorLabel: "Zoho Sprints",
    title: "Neojan vs. Zoho Sprints: Unified Bug Tracker, Payroll & Invoicing",
    metaDescription:
      "Compare Neojan vs. Zoho Sprints: run sprint management, QA bug tracking, HR/payroll, and INR client invoicing inside one platform without stitching separate apps.",
    h1: "Neojan vs. Zoho Sprints: Unified Bug Tracker, Payroll & Invoicing",
    eyebrow: "PRODUCT COMPARISON · NEOJAN VS ZOHO SPRINTS",
    summary:
      "Zoho offers sprint boards through Zoho Sprints, while HR, payroll, and invoicing live in separate Zoho products (Zoho People, Zoho Payroll, Zoho Books). Neojan combines project sprints, QA tracking, employee HR/payroll, and client invoicing in INR inside one coherent B2B SaaS workspace.",
    comparisonRows: [
      {
        feature: "All-in-One Workspace vs. App Suite",
        neojan: "Single unified platform combining Projects, QA bugs, HRMS/Payroll, and INR Invoicing",
        competitor: "Focused agile sprint tool; requires separate Zoho People, Payroll, and Books subscriptions",
      },
      {
        feature: "QA Defect & Issue Queues",
        neojan: "Native QA tracking connected directly to project tasks and team owners",
        competitor: "Agile story/sprint tracking (deeper bug tracking often sits in Zoho BugTracker)",
      },
      {
        feature: "Team HR & Payroll Operations",
        neojan: "Integrated employee directory, leave approvals, attendance, and payroll workflow",
        competitor: "Handled via separate Zoho People and Zoho Payroll apps",
      },
      {
        feature: "Client Invoicing in INR",
        neojan: "Direct milestone & retainer client invoicing in INR inside Neojan",
        competitor: "Requires connecting Zoho Invoice or Zoho Books separately",
      },
      {
        feature: "Pricing Structure",
        neojan: "Free Starter (₹0/mo, up to 5 users) & Growth (₹2,499/mo, up to 15 users + ₹199/extra user + 18% GST)",
        competitor: "Per-user pricing per individual app or Zoho One bundle",
      },
    ],
    whenToChooseNeojan: [
      "You want one login, one permissions model, and one INR bill for projects, QA, HR/payroll, and client invoicing.",
      "You want to avoid configuring cross-app webhooks and separate admin panels across four different SaaS tools.",
    ],
    whenToChooseCompetitor: [
      "Your finance or sales organization already runs deeply on Zoho CRM, Zoho Books, and Zoho One across every department.",
      "You specifically need Zoho ecosystem integrations and already license Zoho People and Zoho Payroll.",
    ],
    faqs: [
      {
        question: "Why choose Neojan over using Zoho Sprints plus separate HR and invoicing tools?",
        answer:
          "Neojan consolidates project tasks, QA bug tracking, HR/payroll operations, and INR client invoicing under one workspace and one flat monthly plan, reducing tool sprawl.",
      },
      {
        question: "Does Neojan support Indian GST billing and INR invoicing?",
        answer:
          "Yes. Both Neojan's own subscription invoices and its built-in client invoicing workflows support INR and GST breakdowns.",
      },
      {
        question: "How many users are covered under Neojan tiers?",
        answer:
          "Starter is free (₹0/month) for up to 5 users and 2 active projects. Growth is ₹2,499/month (+ 18% GST) for up to 15 users, with additional users billed at ₹199/user.",
      },
      {
        question: "Is Neojan live right now or still in beta?",
        answer:
          "Neojan is live and active via neojan.com with transparent INR plans listed on our Pricing page.",
      },
    ],
  },
  {
    slug: "neojan-vs-clickup",
    competitorLabel: "ClickUp",
    title: "Neojan vs. ClickUp: Built for Indian Software Agencies & SMEs",
    metaDescription:
      "Compare Neojan vs. ClickUp for Indian agencies and SMEs: predictable INR/UPI pricing, native QA + HR/payroll + invoicing, and zero setup bloat.",
    h1: "Neojan vs. ClickUp: Built for Indian Software Agencies & SMEs",
    eyebrow: "PRODUCT COMPARISON · NEOJAN VS CLICKUP",
    summary:
      "ClickUp offers broad horizontal task customization priced per member in USD, which often leads agencies to spend weeks designing templates while still paying separately for HR, payroll, and GST invoicing. Neojan focuses specifically on software teams and SMEs needing fast QA, HR/payroll, and INR client billing.",
    comparisonRows: [
      {
        feature: "Billing Currency & Payment Methods",
        neojan: "INR billing (Starter ₹0/mo; Growth ₹2,499/mo + 18% GST) via Razorpay (UPI, Cards, Net Banking)",
        competitor: "Per-member USD pricing billed via international cards",
      },
      {
        feature: "Setup Complexity",
        neojan: "Opinionated structure for projects, QA issues, HR, payroll, and client invoicing",
        competitor: "Blank-canvas hierarchy (Spaces/Folders/Lists) requiring heavy workspace design",
      },
      {
        feature: "Built-in HR & Payroll",
        neojan: "Native employee attendance, leave tracking, and monthly payroll in Growth & Business",
        competitor: "Not available natively; requires external HRMS/payroll software",
      },
      {
        feature: "Client Invoicing in INR",
        neojan: "Built directly into the platform for service milestones and retainers",
        competitor: "Not included; relies on external accounting integrations",
      },
      {
        feature: "Document & Whiteboard Tooling",
        neojan: "Focused operational workspace without bloated consumer note features",
        competitor: "Extensive wiki Docs, Whiteboards, and general productivity widgets",
      },
    ],
    whenToChooseNeojan: [
      "You want predictable INR pricing with UPI/Razorpay support and GST-ready billing for your company.",
      "You prefer purpose-built QA, HRMS/payroll, and client invoicing modules instead of maintaining dozens of custom ClickUp views.",
    ],
    whenToChooseCompetitor: [
      "Your organization primarily needs collaborative wikis, whiteboards, marketing calendars, and horizontal non-engineering workflows.",
      "You already handle payroll and client invoicing in dedicated finance platforms and want an all-purpose doc/task tool.",
    ],
    faqs: [
      {
        question: "How is Neojan simpler to adopt than ClickUp for a software agency?",
        answer:
          "Neojan ships with dedicated modules for project delivery, QA bug triage, employee attendance/payroll, and INR invoicing ready on day one—without building custom templates from scratch.",
      },
      {
        question: "Are there per-seat USD surprises when scaling up to 15 users?",
        answer:
          "No. Neojan Growth covers up to 15 users at a flat ₹2,499/month (+ 18% GST), with extra seats priced predictably in Rupees at ₹199/user.",
      },
      {
        question: "Does Neojan replace standalone bug trackers and spreadsheet invoicing?",
        answer:
          "Yes, Neojan combines sprint/QA tracking with GST-ready INR client invoicing in the same operational system.",
      },
      {
        question: "Can Dhruvi customize workflows if we need bespoke integrations?",
        answer:
          "Yes. Beyond SaaS plans, Dhruvi Software Solutions builds custom API integrations and software modules under separate Statement of Work engagements.",
      },
    ],
  },
  {
    slug: "jira-alternatives-india",
    competitorLabel: "Jira Alternatives in India",
    title: "Best Jira Alternatives in India (2026) With INR & GST Billing",
    metaDescription:
      "Evaluate top Jira alternatives in India for 2026: Neojan, Zoho Sprints, Linear, ClickUp, and Plane compared on INR pricing, GST billing, QA, and setup speed.",
    h1: "Best Jira Alternatives in India (2026) With INR & GST Billing",
    eyebrow: "BUYER GUIDE · JIRA ALTERNATIVES INDIA",
    summary:
      "Indian engineering teams and software agencies often outgrow spreadsheets before wanting Jira's plugin complexity or USD forex billing. Below is a practical, transparent comparison of Neojan alongside four respected alternatives used by Indian teams in 2026.",
    comparisonRows: [
      {
        feature: "Neojan",
        neojan: "Starter ₹0/mo (5 users); Growth ₹2,499/mo (15 users + 18% GST via Razorpay)",
        competitor: "All-in-one Projects, QA, HR Approvals, CRM & GST INR Invoicing",
      },
      {
        feature: "Zoho Sprints",
        neojan: "INR / localized Zoho India billing",
        competitor: "Agile sprint tool (HR/Accounting require separate Zoho apps)",
      },
      {
        feature: "Linear",
        neojan: "USD per-seat billing",
        competitor: "Ultra-fast developer issue tracking; no HR/payroll or invoicing",
      },
      {
        feature: "ClickUp",
        neojan: "USD per-seat billing",
        competitor: "Flexible tasks + Docs; requires heavy workspace setup",
      },
      {
        feature: "Plane",
        neojan: "Open-source self-host or USD cloud",
        competitor: "Jira-like issue tracker; engineering ops only (no payroll/invoicing)",
      },
    ],
    alternativesOverview: [
      {
        name: "1. Neojan — Best All-in-One INR Platform for Agencies & SMEs",
        positioning:
          "Built and operated in Mumbai by Dhruvi Software Solutions, Neojan brings project/QA tracking, HR attendance & leave approvals, CRM proposals, and GST INR client invoicing together (Starter ₹0/mo up to 5 users; Growth ₹2,499/mo up to 15 users, ₹199/extra user).",
        bestFor: "Indian software agencies, IT consultancies, and growing product teams wanting one GST-compliant INR subscription.",
        billingNote: "INR + 18% GST via Razorpay (UPI, Cards, Net Banking, Payment Links)",
      },
      {
        name: "2. Zoho Sprints — Best If Already Standardized on Zoho One",
        positioning:
          "A solid agile sprint tracker for teams whose HR, finance, and CRM already run inside Zoho's wider ecosystem.",
        bestFor: "Existing Zoho One customers adding agile sprint tracking.",
        billingNote: "INR billing per user/app inside the Zoho ecosystem",
      },
      {
        name: "3. Linear — Best Keyboard-First UI for Pure Product Engineering Teams",
        positioning:
          "Known for speed and clean engineering cycles, though finance, HR, payroll, and client invoicing must live elsewhere.",
        bestFor: "VC-backed software product teams comfortable with USD card billing and separate finance tools.",
        billingNote: "Per-member USD billing",
      },
      {
        name: "4. ClickUp — Best Horizontal Workspace When Docs Matter Most",
        positioning:
          "Combines tasks, wikis, and whiteboards across non-technical teams, though configuration takes discipline and pricing scales per seat in USD.",
        bestFor: "Cross-functional teams prioritizing customizable Docs alongside task lists.",
        billingNote: "Per-member USD billing",
      },
      {
        name: "5. Plane — Best Open-Source Self-Hosted Option",
        positioning:
          "Offers an open-source Jira-style issue tracker you can self-host or run in the cloud, focused purely on engineering issue management.",
        bestFor: "DevOps-heavy teams wanting an open-source self-hosted issue tracker.",
        billingNote: "Self-hosted server costs or USD cloud plans",
      },
    ],
    whenToChooseNeojan: [
      "You want native INR + 18% GST billing and Razorpay payment methods without forex fees.",
      "You need project management, QA bug tracking, HR/payroll, and client invoicing unified in one B2B SaaS platform.",
    ],
    whenToChooseCompetitor: [
      "You strictly need an open-source self-hosted tracker (Plane), minimalist engineering-only cycles (Linear), or existing Zoho One/Atlassian alignment.",
    ],
    faqs: [
      {
        question: "Which Jira alternative supports native INR billing and Razorpay in India?",
        answer:
          "Neojan offers a free Starter Plan (₹0/month for up to 5 users) and a Growth Plan at ₹2,499/month (+ 18% GST for up to 15 users, ₹199/additional user) with UPI, Card, Net Banking, and Payment Link support via Razorpay.",
      },
      {
        question: "Can Neojan replace both Jira and separate invoicing/HR spreadsheets?",
        answer:
          "Yes. Neojan combines task and QA bug tracking with employee directory/leave approvals, CRM proposals, and GST-compliant client invoicing in INR inside one platform.",
      },
      {
        question: "Is a credit card required to get started with Neojan?",
        answer:
          "No. You can begin on the free Starter Plan (₹0/month) and pay for Growth via UPI, Net Banking, Debit/Credit Cards, or official Razorpay Payment Links.",
      },
      {
        question: "What if our company needs QA retainers or custom software integrations alongside Neojan?",
        answer:
          "Dhruvi Software Solutions also provides QA Automation & Managed Support Retainers starting at ₹30,000/month (+ 18% GST) and bespoke custom software development scoped via Custom Quote per SOW.",
      },
    ],
  },
];
