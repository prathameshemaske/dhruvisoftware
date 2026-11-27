export interface ServiceSectionBlock {
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  isCore?: boolean;
  title: string;
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  problemsSolved: ServiceSectionBlock[];
  solutionTypes: ServiceSectionBlock[];
  architectureAndSecurity: string[];
  qaAndDelivery: string[];
  benefits: string[];
  deliverables: string[];
  process: string[];
  technologies: string[];
  relatedServiceSlugs: string[];
  relatedCaseStudySlugs: string[];
  relatedIndustrySlugs: string[];
  relatedTechnologySlugs: string[];
  relatedInsightSlugs: string[];
  faqs: Array<{ question: string; answer: string }>;
  seoKeywords: string[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "custom-software-development",
    slug: "custom-software-development",
    isCore: true,
    title: "Custom Software Development",
    seoTitle: "Custom Software Development Company & Services",
    seoDescription:
      "Tailored business software, workflow automation, internal portals, and enterprise applications engineered with 100% source code ownership.",
    primaryKeyword: "Custom Software Development Company",
    shortDesc:
      "Bespoke business software, internal dashboards, and workflow automation engineered around your exact operational rules.",
    fullDesc:
      "Off-the-shelf tools force growing teams into awkward workarounds, duplicate spreadsheets, and escalating per-seat fees. As a custom software development company, Dhruvi Software Solutions designs and builds bespoke business software around your exact approval flows, inventory rules, customer portals, and integrations—with 100% source code and database ownership transferred directly to you.",
    icon: "Code2",
    problemsSolved: [
      {
        title: "Spreadsheet & Email Bottlenecks",
        description:
          "Replace manual copy-pasting across branches and email approval chains with a single auditable system of record.",
      },
      {
        title: "Rigid SaaS Subscriptions",
        description:
          "Eliminate recurring per-seat fees for tools where your team only uses a fraction of the features and still needs manual workarounds.",
      },
      {
        title: "Disconnected Departments",
        description:
          "Unify operations, finance, warehouse, and management views so every stakeholder works from live, consistent data.",
      },
    ],
    solutionTypes: [
      {
        title: "Business Process Automation",
        description:
          "Automate multi-step approvals, order routing, task assignments, scheduled reports, and email/webhook notifications.",
      },
      {
        title: "Enterprise Software & Internal Tools",
        description:
          "Role-secured operational platforms supporting multi-branch teams, department permissions, and traceable audit trails.",
      },
      {
        title: "Custom Dashboards & Portals",
        description:
          "Centralized admin consoles, client self-service portals, and filterable reporting dashboards with CSV and PDF exports.",
      },
      {
        title: "System & Database Integration",
        description:
          "Connect your custom software cleanly to existing accounting packages, payment gateways, CRMs, and shipping carriers.",
      },
    ],
    architectureAndSecurity: [
      "Normalized PostgreSQL relational database schemas with strict foreign-key integrity and automated backups",
      "Role-based access control (RBAC) enforcing granular read/write boundaries by department or branch",
      "Server-side input validation, parameterized queries, and encrypted HTTPS transport",
      "Modular TypeScript, Node.js, and Next.js architecture ready for future mobile or API expansion",
    ],
    qaAndDelivery: [
      "Milestone-based delivery with staging preview links at every sprint",
      "Edge-case testing across concurrent updates, permission boundaries, and data exports",
      "Complete Git repository, schema migrations, and technical handoff documentation",
    ],
    benefits: [
      "100% tailored to your actual workflows and approval policies",
      "Zero recurring per-user license fees on your custom internal platform",
      "Full ownership of source code, designs, and PostgreSQL data",
      "Modular codebase engineered for long-term maintainability",
    ],
    deliverables: [
      "Custom Business Web & Operational Applications",
      "Automated Workflow & Approval Engines",
      "Role-Based Admin Dashboards & Reports",
      "Third-Party API & Billing Integrations",
    ],
    process: [
      "Workflow Discovery & Business Rule Mapping",
      "Database Schema & System Architecture Design",
      "Iterative TypeScript Development Sprints",
      "Permission, Security & Integration Testing",
      "Cloud Deployment, Handoff & Ongoing Care",
    ],
    technologies: ["TypeScript", "Next.js", "React", "Node.js", "PostgreSQL", "Python", "Tailwind CSS"],
    relatedServiceSlugs: ["web-application-development", "api-integration", "software-modernization"],
    relatedCaseStudySlugs: ["supply-chain-automation", "fintech-portal-modernization"],
    relatedIndustrySlugs: ["logistics", "finance", "hr-and-recruitment"],
    relatedTechnologySlugs: ["typescript", "nextjs", "nodejs", "postgresql"],
    relatedInsightSlugs: [
      "custom-vs-off-the-shelf-software",
      "api-integration-best-practices-for-business-systems",
    ],
    faqs: [
      {
        question: "When does custom software make more sense than buying off-the-shelf SaaS?",
        answer:
          "Custom software pays off when your competitive workflows do not fit standard tools, your team wastes hours reconciling spreadsheets across departments, or per-seat SaaS costs keep climbing without solving your core bottleneck.",
      },
      {
        question: "How do you structure custom software projects for international clients?",
        answer:
          "We start with a clear scope and database blueprint, then deliver in structured sprints with staging previews and regular video check-ins tailored to your time zone across North America, Europe, UK, Australia, UAE, or India.",
      },
      {
        question: "Do we receive full ownership of the code?",
        answer:
          "Yes. You own 100% of the source code repositories, database schemas, UI designs, and documentation from day one.",
      },
      {
        question: "Can our custom software connect to existing ERP, CRM, or accounting tools?",
        answer:
          "Yes. We build dedicated REST API connectors and webhook pipelines so your custom application exchanges data reliably with existing systems.",
      },
    ],
    seoKeywords: [
      "custom software development company",
      "custom software development services",
      "custom business software development",
      "business process automation",
      "bespoke software development",
    ],
  },
  {
    id: "mobile-app-development",
    slug: "mobile-app-development",
    isCore: true,
    title: "Mobile App Development",
    seoTitle: "Mobile App Development Company | React Native iOS & Android",
    seoDescription:
      "Cross-platform iOS and Android mobile application development with React Native, TypeScript, secure Node.js backends, and App Store deployment.",
    primaryKeyword: "Mobile App Development Company",
    shortDesc:
      "Cross-platform iOS and Android mobile apps built with React Native and connected to secure cloud APIs.",
    fullDesc:
      "Dhruvi Software Solutions builds responsive, cross-platform iOS and Android mobile applications using React Native and TypeScript. Instead of maintaining two separate native codebases, we deliver unified mobile apps connected to secure Node.js and PostgreSQL backends—complete with offline caching, push notifications, and guided App Store and Google Play publishing.",
    icon: "Smartphone",
    problemsSolved: [
      {
        title: "High Cost of Duplicate iOS & Android Builds",
        description:
          "Maintaining two separate native codebases doubles feature engineering time and creates inconsistent mobile releases.",
      },
      {
        title: "Field & Mobile Connectivity Drops",
        description:
          "Mobile users on warehouse floors, transit routes, or cellular networks need local caching so work does not fail mid-task.",
      },
      {
        title: "Disconnected Mobile & Web Backends",
        description:
          "We design unified REST APIs so your mobile app, web portal, and admin dashboard share one reliable database.",
      },
    ],
    solutionTypes: [
      {
        title: "Cross-Platform iOS & Android Apps (React Native)",
        description:
          "Single-codebase React Native applications rendering real native navigation, gestures, and responsive layouts on both iOS and Android.",
      },
      {
        title: "Startup Mobile MVPs",
        description:
          "Focused version-1 mobile apps built to validate user adoption cleanly without cutting corners on authentication or data models.",
      },
      {
        title: "Enterprise & Field Operations Companion Apps",
        description:
          "Role-authenticated mobile workflows for approvals, task updates, status check-ins, and camera/document uploads.",
      },
      {
        title: "Mobile Backend & API Services",
        description:
          "Node.js and PostgreSQL backends handling secure login tokens, push notifications, file storage, and third-party integrations.",
      },
    ],
    architectureAndSecurity: [
      "TypeScript React Native codebase sharing validation contracts with your backend API",
      "Secure token authentication, encrypted device storage, and role-based API authorization",
      "Offline-aware request queuing and local state caching for intermittent mobile networks",
      "Third-party integrations for push notifications (Firebase), payments, maps, and analytics",
    ],
    qaAndDelivery: [
      "Cross-device layout and screen-size testing across iOS and Android form factors",
      "API error handling, slow-network simulation, and notification delivery verification",
      "End-to-end release packaging for Apple App Store and Google Play Store review",
    ],
    benefits: [
      "Unified iOS and Android delivery from one maintainable TypeScript codebase",
      "Direct access to native device capabilities (camera, notifications, location)",
      "Offline caching and reliable sync over poor mobile connections",
      "Guided App Store and Google Play Store submission and post-launch updates",
    ],
    deliverables: [
      "iOS & Android React Native Applications",
      "Secure Mobile Backend API & Database",
      "Push Notification & Auth Workflows",
      "Store Release Builds & Ongoing Maintenance",
    ],
    process: [
      "Mobile User Flows & Screen Wireframing",
      "UI Prototype & Navigation Architecture",
      "React Native & Backend API Engineering",
      "Multi-Device QA & Network Testing",
      "App Store & Play Store Publishing",
    ],
    technologies: ["React Native", "TypeScript", "iOS", "Android", "Node.js", "PostgreSQL", "Firebase"],
    relatedServiceSlugs: ["web-application-development", "mvp-development", "api-integration"],
    relatedCaseStudySlugs: ["supply-chain-automation"],
    relatedIndustrySlugs: ["logistics", "saas-and-startups"],
    relatedTechnologySlugs: ["react-native", "typescript", "nodejs", "postgresql"],
    relatedInsightSlugs: [
      "cross-platform-mobile-app-development-guide",
      "saas-mvp-development-guide",
    ],
    faqs: [
      {
        question: "Do you build native Swift/Kotlin apps or cross-platform React Native apps?",
        answer:
          "Our core mobile engineering capability is cross-platform iOS and Android development with React Native and TypeScript. This lets businesses launch on both stores faster from one codebase. If an application requires heavy 3D rendering or custom low-level hardware drivers, we advise candidly on native options during discovery.",
      },
      {
        question: "Can the mobile app connect to our existing web application or database?",
        answer:
          "Yes. We integrate mobile apps directly with existing REST APIs or build a shared Node.js API layer so web and mobile users stay synchronized in real time.",
      },
      {
        question: "Do you support Apple App Store and Google Play Store submissions?",
        answer:
          "Yes. We prepare production signing builds, metadata checklists, and store review fixes through publication, and offer ongoing OS-compatibility maintenance afterward.",
      },
    ],
    seoKeywords: [
      "mobile app development company",
      "mobile application development services",
      "cross platform app development",
      "React Native app development",
      "Android app development",
      "iOS app development",
      "custom mobile app development",
    ],
  },
  {
    id: "web-application-development",
    slug: "web-application-development",
    isCore: true,
    title: "Web Application Development",
    seoTitle: "Web Application Development Company | React & Next.js Apps",
    seoDescription:
      "Custom web applications, B2B customer portals, SaaS platforms, and admin dashboards built with React, Next.js, Node.js, and PostgreSQL.",
    primaryKeyword: "Web Application Development Company",
    shortDesc:
      "Fast, responsive web applications, customer portals, admin dashboards, and SaaS platforms engineered with React and Next.js.",
    fullDesc:
      "Modern businesses run in the browser—from multi-tenant SaaS products to customer portals and high-volume admin dashboards. As a web application development company, Dhruvi Software Solutions builds fast, accessible, role-secured web applications powered by Next.js, React, TypeScript, Node.js, and PostgreSQL.",
    icon: "Globe",
    problemsSolved: [
      {
        title: "Slow, Hard-to-Maintain Web Interfaces",
        description:
          "Replace sluggish legacy pages and tangled JavaScript with server-rendered Next.js views and typed React components.",
      },
      {
        title: "Scattered Customer & Employee Workflows",
        description:
          "Give clients, partners, and internal staff dedicated portals with clear permissions instead of exchanging attachments over email.",
      },
      {
        title: "Reporting Delays on Growing Data Sets",
        description:
          "Eliminate browser freezes with server-side pagination, indexed PostgreSQL queries, and clean export workflows.",
      },
    ],
    solutionTypes: [
      {
        title: "Custom Business Web Applications",
        description:
          "Browser-based operational tools built around your company's exact forms, calculations, approvals, and reporting needs.",
      },
      {
        title: "Customer, Partner & Employee Portals",
        description:
          "Authenticated self-service portals for order tracking, account management, onboarding checklists, and document exchange.",
      },
      {
        title: "SaaS Web Applications & Admin Consoles",
        description:
          "Multi-workspace SaaS products with subscription billing, workspace settings, usage reporting, and admin controls.",
      },
      {
        title: "Data-Rich Management Dashboards",
        description:
          "Fast, filterable tables, audit logs, and workflow queues built with accessibility and Core Web Vitals in mind.",
      },
    ],
    architectureAndSecurity: [
      "Next.js App Router combining server-rendered speed with responsive client interactivity",
      "Role-based access control (RBAC) and session protection verified at every route and API endpoint",
      "PostgreSQL schema design, composite indexing, and parameterized queries",
      "Clean API integrations with Stripe, email providers, CRMs, and internal services",
    ],
    qaAndDelivery: [
      "Cross-browser and responsive verification across desktop, tablet, and mobile viewports",
      "Lighthouse performance, Core Web Vitals, and WCAG AA accessibility validation",
      "Automated TypeScript and lint checks integrated into deployment workflows",
    ],
    benefits: [
      "Fast page loads and strong Core Web Vitals on desktop and mobile",
      "Clean, responsive layouts accessible across modern browsers",
      "Structured PostgreSQL data modeling built for growth",
      "Full source code ownership with zero platform lock-in",
    ],
    deliverables: [
      "Custom Web Applications & SaaS Platforms",
      "Authenticated Customer & Admin Portals",
      "RESTful APIs & Database Migrations",
      "Performance-Tuned UI Component Library",
    ],
    process: [
      "User Journeys & Information Architecture",
      "UI Design System & Interactive Layouts",
      "Next.js Frontend & Node.js API Build",
      "Cross-Browser, Security & Speed QA",
      "Cloud Launch & Continuous Enhancements",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    relatedServiceSlugs: ["custom-software-development", "saas-development", "software-modernization"],
    relatedCaseStudySlugs: [
      "supply-chain-automation",
      "recruitment-platform-scaling",
      "fintech-portal-modernization",
    ],
    relatedIndustrySlugs: ["finance", "logistics", "hr-and-recruitment", "saas-and-startups"],
    relatedTechnologySlugs: ["nextjs", "react", "typescript", "postgresql"],
    relatedInsightSlugs: [
      "react-vs-nextjs-for-web-applications",
      "legacy-software-modernization-guide",
    ],
    faqs: [
      {
        question: "Why do you build most web applications with Next.js and React?",
        answer:
          "Next.js gives us server rendering for fast initial load times and strong SEO on public routes, while React and TypeScript keep complex authenticated dashboards modular and reliable.",
      },
      {
        question: "Can you build a web portal that connects to our existing database?",
        answer:
          "Yes. We regularly build secure Next.js portals and Node.js APIs layered cleanly over existing PostgreSQL or SQL data stores.",
      },
      {
        question: "How do you handle security and user roles in business web apps?",
        answer:
          "We enforce authentication and role-based permissions on the server for every API route and data query, never relying on UI-only hiding.",
      },
    ],
    seoKeywords: [
      "web application development company",
      "web app development company",
      "custom web application development",
      "enterprise web applications",
      "custom web portal development",
      "React development company",
      "Next.js development company",
    ],
  },
  {
    id: "saas-development",
    slug: "saas-development",
    title: "SaaS Product Development",
    seoTitle: "SaaS Application Development Company | Multi-Tenant Platforms",
    seoDescription:
      "End-to-end SaaS product development with multi-tenant workspace isolation, Stripe billing, RBAC, and Next.js + PostgreSQL architecture.",
    primaryKeyword: "SaaS Application Development",
    shortDesc:
      "Turn software concepts into reliable multi-tenant SaaS web applications with workspace isolation and subscription billing.",
    fullDesc:
      "Because Dhruvi Software Solutions builds and operates its own SaaS products (Neojan and Talentgate), we understand the practical engineering challenges of launching and maintaining subscription software—from multi-workspace data isolation and role permissions to Stripe billing and smooth customer onboarding.",
    icon: "Cloud",
    problemsSolved: [
      {
        title: "Cross-Tenant Data Leaks & Fragile Permissions",
        description:
          "Enforce clean workspace boundaries across databases and API routes so customer data stays strictly isolated.",
      },
      {
        title: "Subscription & Plan Enforcement Friction",
        description:
          "Automate plan upgrades, seat checks, and Stripe webhook handling without manual billing reconciliation.",
      },
    ],
    solutionTypes: [
      {
        title: "Multi-Tenant B2B SaaS Platforms",
        description:
          "Company workspaces, team invitations, role permissions, and activity audit logs.",
      },
      {
        title: "Subscription & Admin Control Panels",
        description:
          "Stripe checkout, billing webhooks, plan entitlements, and customer support admin views.",
      },
    ],
    architectureAndSecurity: [
      "Tenant-scoped PostgreSQL schemas and server-side authorization checks",
      "Idempotent Stripe billing webhooks and automated entitlement sync",
      "CI/CD preview environments for safe ongoing product releases",
    ],
    qaAndDelivery: [
      "Tenant boundary verification tests preventing cross-workspace access",
      "Subscription lifecycle and failed-payment webhook testing",
    ],
    benefits: [
      "Engineered by a team running live SaaS platforms of its own",
      "Clean company workspace and role permission isolation",
      "Automated subscription payments and billing webhooks",
      "Maintainable TypeScript foundation ready for iterative releases",
    ],
    deliverables: [
      "Multi-Tenant SaaS Web Application",
      "Workspace Onboarding & Admin Panels",
      "Stripe Billing & Webhook Integration",
      "Deployment Pipeline & Documentation",
    ],
    process: [
      "Product Scoping & Tenant Architecture",
      "UI Design & Onboarding Flows",
      "Backend, Auth & Workspace Engineering",
      "Billing Integration & Security QA",
      "Launch & Continuous Product Iterations",
    ],
    technologies: ["Next.js", "React", "Node.js", "TypeScript", "PostgreSQL", "Stripe API"],
    relatedServiceSlugs: ["mvp-development", "web-application-development", "product-engineering"],
    relatedCaseStudySlugs: ["recruitment-platform-scaling"],
    relatedIndustrySlugs: ["saas-and-startups", "hr-and-recruitment"],
    relatedTechnologySlugs: ["nextjs", "typescript", "postgresql", "nodejs"],
    relatedInsightSlugs: ["saas-mvp-development-guide", "react-vs-nextjs-for-web-applications"],
    faqs: [
      {
        question: "How do you isolate customer data in a multi-tenant SaaS app?",
        answer:
          "Every workspace record carries explicit tenant scoping enforced in server-side queries and authorization middleware, verified during QA.",
      },
      {
        question: "Can we launch an MVP first and expand into full SaaS tiers later?",
        answer:
          "Yes. We structure the initial schema and billing hooks cleanly so you can launch quickly without rewriting core authentication or data models later.",
      },
    ],
    seoKeywords: [
      "SaaS development company",
      "SaaS application development",
      "multi tenant SaaS architecture",
      "SaaS product development services",
    ],
  },
  {
    id: "mvp-development",
    slug: "mvp-development",
    title: "MVP Development",
    seoTitle: "MVP Development Company | Startup Software Prototyping",
    seoDescription:
      "Focused MVP software development for startups and new product lines—built on clean Next.js, React Native, and PostgreSQL foundations.",
    primaryKeyword: "MVP Development Company",
    shortDesc:
      "Validate your product idea with real users quickly using a focused, maintainable version-1 build.",
    fullDesc:
      "A Minimum Viable Product should help you test real customer demand without wasting months on low-priority features—or shipping throwaway code that needs an immediate rewrite. We scope the critical user journey tightly and build production-ready web or mobile MVPs on clean TypeScript architecture.",
    icon: "Rocket",
    problemsSolved: [
      {
        title: "Over-Built First Releases",
        description:
          "Trim non-essential admin bells and whistles so your core workflow reaches real users weeks sooner.",
      },
      {
        title: "Throwaway Prototype Debt",
        description:
          "Build version 1 on structured TypeScript and PostgreSQL so version 2 evolves smoothly from the same codebase.",
      },
    ],
    solutionTypes: [
      {
        title: "SaaS & Web Product MVPs",
        description: "Core user onboarding, primary workflow, billing integration, and clean analytics.",
      },
      {
        title: "Cross-Platform Mobile MVPs",
        description: "React Native iOS and Android apps sharing one backend API.",
      },
    ],
    architectureAndSecurity: [
      "Clean relational data model built to grow past early adopters",
      "Essential authentication, validation, and error handling included from day one",
    ],
    qaAndDelivery: [
      "Weekly staging previews for founder testing and stakeholder feedback",
      "Clear backlog split separating v1 launch scope from v2 enhancements",
    ],
    benefits: [
      "Focused delivery around core value-proving features",
      "Clean codebase ready to scale instead of throwing away",
      "Transparent milestone scope and communication",
      "100% source code ownership from day one",
    ],
    deliverables: [
      "Production-Ready Web or Mobile MVP",
      "Interactive UI Prototype",
      "Cloud Hosting & Database Setup",
      "Phase-2 Technical Roadmap",
    ],
    process: [
      "Core Scope Prioritization",
      "UI Wireframing & Clickable Flow",
      "Focused Engineering Sprints",
      "QA & Early User Readiness",
      "Launch & Feedback Iteration",
    ],
    technologies: ["Next.js", "React Native", "Node.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    relatedServiceSlugs: ["saas-development", "ui-ux-design", "mobile-app-development"],
    relatedCaseStudySlugs: ["recruitment-platform-scaling"],
    relatedIndustrySlugs: ["saas-and-startups"],
    relatedTechnologySlugs: ["nextjs", "react-native", "typescript"],
    relatedInsightSlugs: ["saas-mvp-development-guide", "cross-platform-mobile-app-development-guide"],
    faqs: [
      {
        question: "Will we need to rewrite our MVP once traction grows?",
        answer:
          "No. Because we build MVPs with strict TypeScript, normalized PostgreSQL schemas, and clean APIs, you extend the existing foundation rather than starting over.",
      },
    ],
    seoKeywords: [
      "MVP development company",
      "SaaS MVP development",
      "startup app development",
      "minimum viable product development",
    ],
  },
  {
    id: "product-engineering",
    slug: "product-engineering",
    title: "Product Engineering",
    seoTitle: "Software Product Engineering Services | Full-Lifecycle Build",
    seoDescription:
      "End-to-end digital product engineering covering product scoping, UX design, full-stack TypeScript development, QA, and ongoing evolution.",
    primaryKeyword: "Software Product Engineering",
    shortDesc:
      "Full-lifecycle product design, engineering, QA, cloud deployment, and iterative feature delivery.",
    fullDesc:
      "Shipping version 1 is only the beginning of a software product. We partner with founders and product teams across the full lifecycle—architecture planning, UI systems, automated quality checks, cloud deployment, and continuous post-launch iterations informed by our own experience operating Neojan and Talentgate.",
    icon: "Cpu",
    problemsSolved: [
      {
        title: "Fragmented Design, Backend & DevOps Handoffs",
        description: "Keep product UX, full-stack engineering, and deployment aligned under one cohesive team.",
      },
    ],
    solutionTypes: [
      {
        title: "End-to-End Software Product Delivery",
        description: "Continuous roadmap execution from discovery through post-launch feature releases.",
      },
    ],
    architectureAndSecurity: [
      "Component-driven design systems paired with typed backend services",
      "Automated lint, type-check, and CI build verification on every change",
    ],
    qaAndDelivery: [
      "Predictable sprint cadence with staging verification before production release",
      "Clear architectural documentation for smooth internal team collaboration",
    ],
    benefits: [
      "Cohesive ownership across UI, backend, database, and cloud setup",
      "Predictable sprint updates and clear technical communication",
      "Product-tested discipline from operating our own platforms",
    ],
    deliverables: [
      "System Architecture & Component Library",
      "Full-Stack Application & Automated CI/CD",
      "Technical & API Documentation",
      "Ongoing Release Iterations",
    ],
    process: [
      "Product Discovery & Architecture",
      "Design System & Screen Flows",
      "Iterative Engineering & Reviews",
      "QA & Performance Verification",
      "Release & Roadmap Evolution",
    ],
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "Python", "Docker", "PostgreSQL"],
    relatedServiceSlugs: ["saas-development", "ui-ux-design", "maintenance-support"],
    relatedCaseStudySlugs: ["recruitment-platform-scaling", "supply-chain-automation"],
    relatedIndustrySlugs: ["saas-and-startups", "hr-and-recruitment"],
    relatedTechnologySlugs: ["nextjs", "react", "typescript", "postgresql"],
    relatedInsightSlugs: ["saas-mvp-development-guide", "react-vs-nextjs-for-web-applications"],
    faqs: [
      {
        question: "How do you collaborate with our internal product manager or CTO?",
        answer:
          "We work directly inside shared issue trackers, Git repositories, and staging environments with transparent weekly sprint demos.",
      },
    ],
    seoKeywords: [
      "software product development",
      "product engineering company",
      "software engineering services",
    ],
  },
  {
    id: "enterprise-software-development",
    slug: "enterprise-software-development",
    title: "Enterprise Software Development",
    seoTitle: "Enterprise Software Development Company | Secure Business Systems",
    seoDescription:
      "Role-secured enterprise web applications, multi-department portals, audit trails, and ERP/CRM integrations engineered for reliability.",
    primaryKeyword: "Enterprise Software Development",
    shortDesc:
      "Secure, role-based operational software connecting multi-department teams, approvals, and core business systems.",
    fullDesc:
      "Growing organizations need internal software that enforces department permissions, keeps an auditable record of operational changes, and connects cleanly with existing databases, CRMs, or ERPs. We build structured enterprise web applications designed for daily operational dependability.",
    icon: "Building2",
    problemsSolved: [
      {
        title: "Uncontrolled Access & Missing Audit History",
        description: "Replace shared spreadsheets with granular role permissions and traceable action logs.",
      },
    ],
    solutionTypes: [
      {
        title: "Multi-Department Operations & Approval Portals",
        description: "Centralized platforms coordinating branch staff, managers, and finance reviewers.",
      },
    ],
    architectureAndSecurity: [
      "Granular role-based access control (RBAC) across views and API mutations",
      "Audit logs capturing user actions, timestamps, and record changes",
      "Indexed PostgreSQL reporting tables for large multi-branch datasets",
    ],
    qaAndDelivery: [
      "Permission matrix validation across every user role",
      "Phased rollout and team onboarding support",
    ],
    benefits: [
      "Strict role-based access control across departments",
      "Reliable integration with existing business databases and tools",
      "Clear documentation and long-term maintenance support",
    ],
    deliverables: [
      "Custom Enterprise Operations Portals",
      "Role & Permission Management Systems",
      "Audit-Logged Reporting Dashboards",
      "System Connectors & Documentation",
    ],
    process: [
      "Operational Workflow & Role Audit",
      "Security & Database Modeling",
      "Module-by-Module Implementation",
      "User Acceptance & Security QA",
      "Phased Rollout & Support",
    ],
    technologies: ["Node.js", "React", "Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    relatedServiceSlugs: ["custom-software-development", "api-integration", "software-modernization"],
    relatedCaseStudySlugs: ["supply-chain-automation", "fintech-portal-modernization"],
    relatedIndustrySlugs: ["logistics", "finance"],
    relatedTechnologySlugs: ["nextjs", "nodejs", "postgresql", "typescript"],
    relatedInsightSlugs: [
      "custom-vs-off-the-shelf-software",
      "legacy-software-modernization-guide",
    ],
    faqs: [
      {
        question: "Can we roll out new enterprise modules department by department?",
        answer:
          "Yes. We structure modules cleanly so teams can adopt high-priority workflows first while keeping existing tools running during transition.",
      },
    ],
    seoKeywords: [
      "enterprise software development",
      "enterprise web application development",
      "custom enterprise software",
    ],
  },
  {
    id: "api-integration",
    slug: "api-integration",
    title: "API & System Integration",
    seoTitle: "API Development and Integration Services",
    seoDescription:
      "Custom REST APIs, webhooks, payment gateways, and automated data synchronization connecting your CRM, ERP, and business tools.",
    primaryKeyword: "API Development and Integration",
    shortDesc:
      "Connect separate business tools, databases, and payment gateways so data syncs automatically without manual entry.",
    fullDesc:
      "Disconnected tools create manual copy-pasting, mismatched figures, and slow customer responses. We design and build secure REST APIs, webhook receivers, and synchronization services that connect your custom portals, payment processors, accounting systems, and third-party SaaS tools reliably.",
    icon: "Network",
    problemsSolved: [
      {
        title: "Duplicate Manual Data Entry",
        description: "Eliminate re-keying orders, invoices, and customer updates between separate software tools.",
      },
      {
        title: "Silent Webhook & Sync Failures",
        description: "Build idempotency, signature checks, and retry logging so failed syncs are caught and recovered.",
      },
    ],
    solutionTypes: [
      {
        title: "Custom REST APIs & Microservice Gateways",
        description: "Cleanly documented endpoints powering web portals, mobile apps, and partner integrations.",
      },
      {
        title: "Payment, Shipping & CRM Connectors",
        description: "Automated bi-directional sync with Stripe, shipping carriers, and accounting exports.",
      },
    ],
    architectureAndSecurity: [
      "Signed webhook verification, idempotency keys, and scoped API credentials",
      "Strict request payload validation and structured error logging",
    ],
    qaAndDelivery: [
      "Payload edge-case, timeout, and duplicate-webhook testing",
      "Clear endpoint documentation for internal or partner developers",
    ],
    benefits: [
      "Eliminates manual copy-pasting errors across systems",
      "Keeps customer, order, and billing data synchronized",
      "Resilient retry and error logging visibility",
    ],
    deliverables: [
      "Custom REST APIs & Webhook Handlers",
      "Third-Party SaaS & ERP Connectors",
      "Payment & Billing Gateway Integrations",
      "API Documentation & Monitoring Logs",
    ],
    process: [
      "System & API Contract Audit",
      "Data Mapping & Idempotency Rules",
      "Connector Engineering & Testing",
      "Error Handling & Alerting Setup",
      "Deployment & Monitoring",
    ],
    technologies: ["Node.js", "TypeScript", "Python", "PostgreSQL", "REST APIs", "Webhooks"],
    relatedServiceSlugs: ["custom-software-development", "web-application-development", "cloud-devops"],
    relatedCaseStudySlugs: ["supply-chain-automation"],
    relatedIndustrySlugs: ["logistics", "finance", "saas-and-startups"],
    relatedTechnologySlugs: ["nodejs", "typescript", "postgresql"],
    relatedInsightSlugs: ["api-integration-best-practices-for-business-systems"],
    faqs: [
      {
        question: "How do you prevent duplicate records when webhooks fire more than once?",
        answer:
          "We implement idempotency keys and database uniqueness constraints so repeated webhook deliveries are safely ignored without duplicating orders or charges.",
      },
    ],
    seoKeywords: [
      "API development and integration",
      "API integration services",
      "system integration development",
    ],
  },
  {
    id: "cloud-devops",
    slug: "cloud-devops",
    title: "Cloud & DevOps Services",
    seoTitle: "Cloud & DevOps Engineering Services | CI/CD & Docker",
    seoDescription:
      "Reliable cloud infrastructure setup, Docker containerization, GitHub Actions CI/CD pipelines, and uptime monitoring for web and SaaS apps.",
    primaryKeyword: "Cloud and DevOps",
    shortDesc:
      "Cloud hosting setup, Docker containerization, automated CI/CD pipelines, and monitoring for stable releases.",
    fullDesc:
      "Reliable software depends on repeatable deployments, automated backups, and clear server observability. We configure production cloud environments on AWS, Google Cloud, DigitalOcean, and Vercel with Docker containers and GitHub Actions CI/CD pipelines so your team ships updates predictably.",
    icon: "Server",
    problemsSolved: [
      {
        title: "Risky Manual Server Deployments",
        description: "Replace manual SSH file uploads with automated build, lint, test, and zero-downtime deployment pipelines.",
      },
    ],
    solutionTypes: [
      {
        title: "CI/CD Pipelines & Containerization",
        description: "GitHub Actions workflows and Docker setups ensuring consistent staging and production builds.",
      },
    ],
    architectureAndSecurity: [
      "Environment-separated secrets management and least-privilege cloud IAM roles",
      "Automated PostgreSQL backup schedules and HTTPS/TLS termination via Nginx or managed edge",
    ],
    qaAndDelivery: [
      "Staging parity checks and rollback-ready deployment pipelines",
    ],
    benefits: [
      "Repeatable, low-risk automated releases",
      "Clear server health monitoring and backup hygiene",
      "Cost-conscious cloud resource sizing",
    ],
    deliverables: [
      "Cloud Hosting & Network Configuration",
      "GitHub Actions CI/CD Pipelines",
      "Dockerfiles & Deployment Configs",
      "Backup & Uptime Alerting Setup",
    ],
    process: [
      "Infrastructure & Traffic Review",
      "Cloud & Database Provisioning",
      "CI/CD & Container Setup",
      "Security, TLS & Backup Verification",
      "Monitoring & Ongoing Care",
    ],
    technologies: ["AWS", "Google Cloud", "Docker", "GitHub Actions", "Nginx", "Vercel"],
    relatedServiceSlugs: ["maintenance-support", "saas-development", "web-application-development"],
    relatedCaseStudySlugs: ["fintech-portal-modernization"],
    relatedIndustrySlugs: ["saas-and-startups", "finance"],
    relatedTechnologySlugs: ["nextjs", "nodejs", "postgresql"],
    relatedInsightSlugs: ["saas-mvp-development-guide"],
    faqs: [
      {
        question: "Do you set up infrastructure inside our own cloud account?",
        answer:
          "Yes. All cloud accounts, domains, and deployment pipelines are configured under your organization's ownership so you retain full administrative control.",
      },
    ],
    seoKeywords: [
      "cloud and devops services",
      "CI CD pipeline setup",
      "Docker deployment services",
    ],
  },
  {
    id: "software-modernization",
    slug: "software-modernization",
    title: "Software Modernization",
    seoTitle: "Software Modernization Services | Legacy App Migration",
    seoDescription:
      "Incremental legacy software modernization, slow database optimization, and React/Next.js interface upgrades without operational downtime.",
    primaryKeyword: "Software Modernization",
    shortDesc:
      "Modernize aging codebases, slow databases, and outdated screens step by step without disrupting daily work.",
    fullDesc:
      "Aging business applications slow down teams during peak hours and make even minor updates risky. Rather than gambling on a disruptive overnight rewrite, we modernize legacy software incrementally—tuning slow database queries, wrapping core data in clean TypeScript APIs, and replacing high-friction screens module by module.",
    icon: "RefreshCw",
    problemsSolved: [
      {
        title: "Sluggish Legacy Reporting & UI Timeouts",
        description: "Profile bottleneck SQL queries and modernize slow pages into responsive Next.js views.",
      },
      {
        title: "Fear of Breaking Active Business Operations",
        description: "Run phased parallel rollouts so staff keep working without interruption while modules transition.",
      },
    ],
    solutionTypes: [
      {
        title: "Phased Frontend & Portal Refactoring",
        description: "Upgrade outdated interfaces to accessible React, Next.js, and TypeScript.",
      },
      {
        title: "Database Indexing & Schema Cleanup",
        description: "Eliminate query bottlenecks and introduce clean migration tooling.",
      },
    ],
    architectureAndSecurity: [
      "Incremental strangler-pattern module replacement preserving business continuity",
      "Modern authentication, RBAC permissions, and dependency vulnerability remediation",
    ],
    qaAndDelivery: [
      "Parallel parity validation comparing legacy and modernized outputs prior to cutover",
    ],
    benefits: [
      "Zero interruption to daily business operations during upgrades",
      "Faster page loads and mobile/tablet usability",
      "Clean TypeScript codebase ready for future enhancements",
    ],
    deliverables: [
      "Codebase & Database Bottleneck Audit",
      "Phased Migration Roadmap",
      "Modernized Web Interfaces & APIs",
      "Verified Data Migration & Cutover",
    ],
    process: [
      "System & Query Audit",
      "Incremental Migration Plan",
      "Module-by-Module Refactoring",
      "Parallel Parity & Load Testing",
      "Controlled Switchover",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
    relatedServiceSlugs: ["web-application-development", "custom-software-development", "maintenance-support"],
    relatedCaseStudySlugs: ["fintech-portal-modernization"],
    relatedIndustrySlugs: ["finance", "logistics"],
    relatedTechnologySlugs: ["nextjs", "react", "typescript", "postgresql"],
    relatedInsightSlugs: ["legacy-software-modernization-guide", "react-vs-nextjs-for-web-applications"],
    faqs: [
      {
        question: "Do we have to shut down our existing system while you modernize it?",
        answer:
          "No. We migrate workflows incrementally alongside your existing database and run parallel output checks before switching users to each modernized module.",
      },
    ],
    seoKeywords: [
      "software modernization",
      "legacy software modernization services",
      "application modernization company",
    ],
  },
  {
    id: "ui-ux-design",
    slug: "ui-ux-design",
    title: "UI/UX Product Design",
    seoTitle: "UI/UX Design Services for Web, Mobile & SaaS Software",
    seoDescription:
      "Clear, accessible user interfaces, Figma prototypes, and reusable component design systems built for complex business and SaaS software.",
    primaryKeyword: "UI/UX Design",
    shortDesc:
      "Intuitive screen flows, Figma prototypes, and accessible UI design systems built for real daily software use.",
    fullDesc:
      "Business software fails when employees or customers need lengthy training manuals just to complete routine tasks. Our UI/UX product design practice simplifies complex multi-step workflows into clear, accessible web and mobile screens—delivered as developer-ready Figma systems aligned with Tailwind CSS and React.",
    icon: "Layout",
    problemsSolved: [
      {
        title: "Cluttered Dashboards & Low User Adoption",
        description: "Streamline dense tables, forms, and navigation so users complete tasks with fewer clicks and errors.",
      },
    ],
    solutionTypes: [
      {
        title: "SaaS & Web Application UX Systems",
        description: "Information architecture, wireframes, and responsive Figma component libraries.",
      },
      {
        title: "Mobile App Interface Design",
        description: "Touch-friendly iOS and Android flows designed around real mobile usage patterns.",
      },
    ],
    architectureAndSecurity: [
      "WCAG AA color contrast, keyboard focus states, and semantic form labeling built into the design tokens",
    ],
    qaAndDelivery: [
      "Interactive clickable prototypes reviewed with stakeholders prior to frontend engineering",
    ],
    benefits: [
      "Faster user onboarding and fewer input mistakes",
      "Consistent visual system across web portals and mobile apps",
      "Clean Figma-to-React handoff reducing frontend rework",
    ],
    deliverables: [
      "User Flow Maps & Wireframes",
      "Interactive Figma Prototypes",
      "Accessible UI Design System",
      "Responsive Desktop & Mobile Specs",
    ],
    process: [
      "User Task & Friction Analysis",
      "Information Architecture & Wireframes",
      "Visual UI & Interactive Prototype",
      "Stakeholder Review & Refinement",
      "Engineering Design Handoff",
    ],
    technologies: ["Figma", "Tailwind CSS", "React", "TypeScript"],
    relatedServiceSlugs: ["web-application-development", "mobile-app-development", "mvp-development"],
    relatedCaseStudySlugs: ["recruitment-platform-scaling"],
    relatedIndustrySlugs: ["saas-and-startups", "hr-and-recruitment"],
    relatedTechnologySlugs: ["react", "nextjs", "react-native"],
    relatedInsightSlugs: ["saas-mvp-development-guide"],
    faqs: [
      {
        question: "Can you redesign the interface of an existing web app without rebuilding the backend?",
        answer:
          "Yes. We frequently pair UI/UX redesigns with frontend Next.js/React refactoring while keeping proven backend APIs intact.",
      },
    ],
    seoKeywords: [
      "UI UX design services",
      "SaaS UI UX design",
      "software product design",
    ],
  },
  {
    id: "maintenance-support",
    slug: "maintenance-support",
    title: "Maintenance & Support",
    seoTitle: "Software Maintenance and Support Services",
    seoDescription:
      "Ongoing application maintenance, security patching, dependency upgrades, bug fixes, and feature enhancements for web and mobile software.",
    primaryKeyword: "Software Maintenance and Support",
    shortDesc:
      "Ongoing bug fixes, dependency security patches, uptime checks, and steady feature improvements.",
    fullDesc:
      "Software needs consistent care long after launch day—frameworks evolve, dependencies need security patches, and business rules change. Our maintenance and support retainer keeps your web applications, mobile apps, and PostgreSQL databases secure, fast, and continuously improving.",
    icon: "ShieldAlert",
    problemsSolved: [
      {
        title: "Unpatched Dependencies & Post-Launch Drift",
        description: "Keep Next.js, React Native, Node.js, and server packages updated safely before vulnerabilities or store policy changes break builds.",
      },
    ],
    solutionTypes: [
      {
        title: "Proactive Patching & Uptime Monitoring",
        description: "Regular dependency audits, error-log reviews, backup verification, and security fixes.",
      },
      {
        title: "Continuous Feature Enhancements",
        description: "Dedicated monthly engineering capacity for new reports, UI refinements, and API updates.",
      },
    ],
    architectureAndSecurity: [
      "Scheduled security updates, database backup verification, and Core Web Vitals checks",
    ],
    qaAndDelivery: [
      "Regression testing in staging before deploying dependency or feature updates",
    ],
    benefits: [
      "Predictable monthly engineering support after launch",
      "Timely security patches and framework upgrades",
      "Continuity with engineers who understand your architecture",
    ],
    deliverables: [
      "Uptime & Error Log Reviews",
      "Dependency & Security Patching",
      "Bug Fixes & Performance Tuning",
      "Monthly Summary & Backlog Progress",
    ],
    process: [
      "Codebase & Hosting Onboarding Audit",
      "Monitoring & Issue Workflow Setup",
      "Scheduled Patching & Backups",
      "Ongoing Fixes & Feature Releases",
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "AWS", "Docker", "GitHub Actions"],
    relatedServiceSlugs: ["cloud-devops", "software-modernization", "custom-software-development"],
    relatedCaseStudySlugs: ["fintech-portal-modernization"],
    relatedIndustrySlugs: ["finance", "saas-and-startups"],
    relatedTechnologySlugs: ["nextjs", "nodejs", "postgresql"],
    relatedInsightSlugs: ["legacy-software-modernization-guide"],
    faqs: [
      {
        question: "Do you maintain applications that were originally built by another team?",
        answer:
          "Yes, provided the stack aligns with our core expertise (React, Next.js, Node.js, TypeScript, React Native, PostgreSQL). We begin with a codebase health audit before starting monthly support.",
      },
    ],
    seoKeywords: [
      "software maintenance and support",
      "application maintenance services",
      "SaaS maintenance support",
    ],
  },
];
