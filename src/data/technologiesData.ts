export interface TechnologyItem {
  slug: string;
  name: string;
  category: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  overview: string;
  whenToUse: string[];
  solutionsBuilt: string[];
  architecturePatterns: string[];
  benefits: string[];
  tradeoffs: string[];
  relatedServiceSlugs: string[];
  relatedCaseStudySlugs: string[];
  faqs: Array<{ question: string; answer: string }>;
}

export const technologiesData: TechnologyItem[] = [
  {
    slug: "react",
    name: "React",
    category: "Frontend Engineering",
    seoTitle: "React Development Company & Engineering Services",
    seoDescription:
      "Custom React web applications, interactive business dashboards, and SaaS interfaces built with TypeScript and clean component architecture.",
    headline: "React Application Development for Interactive Business Software",
    overview:
      "React is our primary library for building responsive, stateful user interfaces—from Kanban hiring boards in Talentgate to data-rich operational dashboards and client portals.",
    whenToUse: [
      "Interactive admin dashboards with complex filtering, tables, and real-time state updates",
      "Multi-step SaaS onboarding, workflow builders, and collaborative workspaces",
      "Modular design systems shared across multiple internal or customer-facing portals",
    ],
    solutionsBuilt: [
      "Data-heavy financial and logistics reporting interfaces",
      "Drag-and-drop Kanban pipelines and operational workflow tools",
      "Role-aware SaaS workspaces with reusable UI component libraries",
    ],
    architecturePatterns: [
      "Strict TypeScript component props and typed API response contracts",
      "Server-state separation and optimistic UI feedback with error rollback",
      "Accessible semantic markup (keyboard navigation, ARIA labeling, WCAG AA contrast)",
    ],
    benefits: [
      "Predictable component reuse that lowers long-term UI maintenance costs",
      "Rich ecosystem of accessible UI primitives and form validation tools",
      "Seamless pairing with Next.js for server rendering and SEO",
    ],
    tradeoffs: [
      "Client-only React SPAs ship larger initial JavaScript bundles and require server-rendering layers like Next.js when organic SEO or fast first paint is critical.",
      "Unstructured state management can grow brittle over time without strict TypeScript interfaces and clear data-fetching boundaries.",
    ],
    relatedServiceSlugs: ["web-application-development", "saas-development", "ui-ux-design"],
    relatedCaseStudySlugs: ["recruitment-platform-scaling", "fintech-portal-modernization"],
    faqs: [
      {
        question: "When do you recommend plain React vs. Next.js?",
        answer:
          "We use Next.js as our default foundation for most React web applications because it gives us server rendering, routing, and API boundaries out of the box, while keeping client-only React patterns for highly interactive internal views.",
      },
      {
        question: "Can you modernize an older React codebase?",
        answer:
          "Yes. We incrementally upgrade legacy React class components, untyped JavaScript, and slow bundle setups to modern TypeScript and App Router architecture.",
      },
    ],
  },
  {
    slug: "nextjs",
    name: "Next.js",
    category: "Full-Stack Web Framework",
    seoTitle: "Next.js Development Company | Full-Stack Web Applications",
    seoDescription:
      "Next.js web application development for fast SaaS platforms, customer portals, and SEO-ready business web apps built with React and TypeScript.",
    headline: "Next.js Application Engineering for Speed, SEO & Maintainability",
    overview:
      "Next.js powers our own web platforms and client web applications. By combining React Server Components, App Router caching, and server-side rendering, Next.js delivers fast initial loads for public pages and structured layouts for authenticated portals.",
    whenToUse: [
      "SaaS products and web platforms that combine public marketing pages with authenticated dashboards",
      "B2B portals where fast initial page render and clean URL routing matter",
      "Legacy dashboard modernizations moving away from slow server templates",
    ],
    solutionsBuilt: [
      "Multi-location warehouse inventory and approval web portals",
      "Multi-tenant SaaS HRMS and applicant tracking web applications",
      "Modernized financial reporting portals with server-rendered data tables",
    ],
    architecturePatterns: [
      "App Router layout nesting separating public marketing and authenticated workspace shells",
      "Server Components keeping heavy formatting and data fetches off the client bundle",
      "Built-in image optimization, metadata APIs, and route handlers",
    ],
    benefits: [
      "Strong Core Web Vitals (low TTFB, fast LCP, minimal client JavaScript)",
      "Search-engine-ready HTML rendering without separate prerender workarounds",
      "Unified TypeScript codebase for UI, routing, and BFF API routes",
    ],
    tradeoffs: [
      "Next.js caching and Server/Client component boundaries require experienced architecture so sensitive tenant data is never accidentally cached across users.",
      "For simple static brochures or pure mobile-only APIs, a lighter static site or dedicated API server can be simpler.",
    ],
    relatedServiceSlugs: ["web-application-development", "saas-development", "software-modernization"],
    relatedCaseStudySlugs: ["supply-chain-automation", "fintech-portal-modernization"],
    faqs: [
      {
        question: "Is Next.js suitable for authenticated enterprise dashboards, not just marketing sites?",
        answer:
          "Yes. Nested layouts, server-side session checks, and streaming data loading make Next.js well suited for complex multi-role portals as well as public web pages.",
      },
      {
        question: "Does Next.js lock us into a single hosting provider?",
        answer:
          "No. While Next.js deploys cleanly on Vercel, it also runs reliably in Docker containers on AWS or self-managed Linux infrastructure.",
      },
    ],
  },
  {
    slug: "nodejs",
    name: "Node.js",
    category: "Backend & API Engineering",
    seoTitle: "Node.js Development Company | Backend & API Engineering",
    seoDescription:
      "Reliable Node.js REST APIs, backend services, webhook processors, and business automation systems built in TypeScript.",
    headline: "Node.js Backend Services, REST APIs & System Integrations",
    overview:
      "Node.js with TypeScript forms the backbone of our backend services, powering RESTful APIs, authentication layers, scheduled workflows, and third-party integrations across Neojan, Talentgate, and client platforms.",
    whenToUse: [
      "JSON-first REST APIs serving both Next.js web portals and React Native mobile apps",
      "Integration middleware syncing CRMs, payment gateways, carriers, and accounting systems",
      "Teams wanting shared TypeScript validation schemas across frontend and backend",
    ],
    solutionsBuilt: [
      "Multi-warehouse order routing and approval API backends",
      "Multi-tenant SaaS backends with Stripe billing and webhook verification",
      "Automated email notification, document parsing, and scheduled sync workers",
    ],
    architecturePatterns: [
      "Layered controller, service, and repository separation with strict request validation",
      "Idempotent webhook handlers with retry-safe job execution",
      "Role-based authorization middleware and structured error logging",
    ],
    benefits: [
      "Shared TypeScript types between frontend, mobile, and backend reduce integration bugs",
      "High concurrency for I/O-heavy API gateways, webhooks, and database queries",
      "Clean containerization with Docker for predictable deployments",
    ],
    tradeoffs: [
      "CPU-intensive tasks like heavy machine learning inference or large media transcoding are better offloaded to Python workers or dedicated background queues.",
    ],
    relatedServiceSlugs: ["api-integration", "custom-software-development", "enterprise-software-development"],
    relatedCaseStudySlugs: ["supply-chain-automation", "recruitment-platform-scaling"],
    faqs: [
      {
        question: "How do you keep Node.js backends maintainable as a project grows?",
        answer:
          "We enforce strict TypeScript, schema validation at every API boundary, modular domain folders, and clear separation between HTTP handlers, business logic, and PostgreSQL queries.",
      },
      {
        question: "Can Node.js connect to our existing SQL or third-party SOAP/REST systems?",
        answer:
          "Yes. We regularly build adapters and scheduled synchronization services connecting modern Node.js APIs with existing databases and legacy vendor endpoints.",
      },
    ],
  },
  {
    slug: "typescript",
    name: "TypeScript",
    category: "Engineering Language Standard",
    seoTitle: "TypeScript Software Development | Full-Stack Type Safety",
    seoDescription:
      "End-to-end TypeScript development across React, Next.js, Node.js, and React Native for fewer runtime bugs and easier long-term maintenance.",
    headline: "Full-Stack TypeScript for Safer Refactoring & Long-Term Code Quality",
    overview:
      "Every web, backend, and mobile codebase we ship at Dhruvi Software Solutions is written in strict TypeScript. Strong compile-time contracts eliminate entire classes of API mismatch bugs and make onboarding future engineers straightforward.",
    whenToUse: [
      "Any long-lived business application, SaaS product, or multi-team codebase",
      "Full-stack web and mobile platforms sharing domain models across client and server",
      "Legacy JavaScript codebases undergoing phased modernization",
    ],
    solutionsBuilt: [
      "End-to-end typed Next.js + Node.js + PostgreSQL business platforms",
      "Typed React Native mobile clients sharing validation logic with backend APIs",
      "Incremental JavaScript-to-TypeScript migrations for financial and operational portals",
    ],
    architecturePatterns: [
      "Strict compiler settings (`strict: true`) enforced in CI/CD before merge",
      "Shared DTO interfaces and runtime schema validation at API boundaries",
      "Explicit error types and predictable state machine unions in UI workflows",
    ],
    benefits: [
      "Catches mismatched fields and null-handling errors before code reaches staging",
      "Self-documenting interfaces make handoffs to client engineering teams clean",
      "Safer refactoring when business rules or database schemas evolve",
    ],
    tradeoffs: [
      "Requires disciplined type modeling upfront rather than bypassing checks with `any`; poorly maintained type definitions add noise without safety.",
    ],
    relatedServiceSlugs: ["custom-software-development", "product-engineering", "software-modernization"],
    relatedCaseStudySlugs: ["fintech-portal-modernization", "supply-chain-automation"],
    faqs: [
      {
        question: "Why does TypeScript matter to non-technical business owners?",
        answer:
          "Fewer production regressions, faster onboarding if you expand your internal team later, and lower maintenance cost when adding new features months after launch.",
      },
    ],
  },
  {
    slug: "react-native",
    name: "React Native",
    category: "Cross-Platform Mobile Engineering",
    seoTitle: "React Native App Development Company | iOS & Android Apps",
    seoDescription:
      "Cross-platform iOS and Android mobile apps built with React Native and TypeScript, connected to secure Node.js and PostgreSQL backends.",
    headline: "React Native Cross-Platform App Development for iOS & Android",
    overview:
      "React Native allows startups and businesses to launch responsive iOS and Android mobile applications from a unified TypeScript codebase—sharing validation logic and engineering standards with your web platform.",
    whenToUse: [
      "Products targeting both iOS and Android simultaneously without maintaining two separate native teams",
      "Mobile companion apps for existing SaaS platforms, customer portals, or field teams",
      "Startups launching a mobile MVP with tight budget and timeline discipline",
    ],
    solutionsBuilt: [
      "Cross-platform business and customer mobile applications",
      "Mobile workflows with push notifications, offline caching, camera uploads, and GPS",
      "Authenticated mobile clients integrated with Node.js REST APIs",
    ],
    architecturePatterns: [
      "TypeScript-first React Native architecture with clean navigation stacks",
      "Offline queue & local state persistence for unreliable mobile networks",
      "Secure token storage, push notification routing, and store release pipelines",
    ],
    benefits: [
      "Significant cost and schedule efficiency over building two separate native codebases",
      "Consistent behavior and shared API contracts across iOS, Android, and web",
      "Direct access to native device capabilities like camera, location, and notifications",
    ],
    tradeoffs: [
      "Apps built around heavy 3D graphics, low-level audio/video DSP, or specialized hardware drivers may require dedicated native Swift/Kotlin development instead of cross-platform frameworks.",
    ],
    relatedServiceSlugs: ["mobile-app-development", "mvp-development", "api-integration"],
    relatedCaseStudySlugs: ["supply-chain-automation"],
    faqs: [
      {
        question: "Do React Native apps feel genuinely responsive on both iOS and Android?",
        answer:
          "Yes. React Native renders real native UI views rather than wrapping a mobile website in a WebView, giving users smooth scrolling, native navigation gestures, and direct hardware access.",
      },
      {
        question: "Do you handle Apple App Store and Google Play Store submission?",
        answer:
          "Yes. We configure release builds, store listings, signing certificates, and privacy declarations through publication.",
      },
    ],
  },
  {
    slug: "postgresql",
    name: "PostgreSQL",
    category: "Databases & Data Architecture",
    seoTitle: "PostgreSQL Database Development & Schema Architecture",
    seoDescription:
      "Reliable PostgreSQL schema design, multi-tenant data isolation, query optimization, and legacy database modernization.",
    headline: "PostgreSQL Data Modeling, Multi-Tenant Isolation & Query Performance",
    overview:
      "PostgreSQL is our primary relational database across Neojan, Talentgate, and client business platforms. Business software runs on accurate data—so we invest heavily in normalized schemas, foreign-key constraints, indexing, and safe migrations.",
    whenToUse: [
      "Business systems handling inventory, orders, billing, HR, or financial records requiring ACID transactions",
      "Multi-tenant SaaS products requiring clean workspace data isolation",
      "Reporting portals where indexing and query tuning keep dashboards fast at scale",
    ],
    solutionsBuilt: [
      "Multi-location warehouse stock ledgers with transactional updates",
      "Multi-workspace HRMS, payroll, and applicant tracking schemas",
      "Optimized reporting tables replacing slow legacy database bottlenecks",
    ],
    architecturePatterns: [
      "Version-controlled schema migrations and explicit foreign-key integrity",
      "Composite indexing and pagination strategies tailored to real filter queries",
      "Encrypted backups, read-safe query patterns, and least-privilege DB roles",
    ],
    benefits: [
      "Strong relational consistency prevents orphaned records and silent calculation drift",
      "Flexible JSONB support when semi-structured metadata sits alongside relational tables",
      "Open-source reliability with zero proprietary database licensing fees",
    ],
    tradeoffs: [
      "Schema changes in high-volume production tables require disciplined zero-downtime migration patterns rather than ad-hoc table edits.",
    ],
    relatedServiceSlugs: ["custom-software-development", "enterprise-software-development", "software-modernization"],
    relatedCaseStudySlugs: ["supply-chain-automation", "fintech-portal-modernization"],
    faqs: [
      {
        question: "Can you optimize an existing slow PostgreSQL database without rewriting the app?",
        answer:
          "Yes. Often adding missing composite indexes, fixing N+1 queries, and introducing keyset pagination resolves slow dashboards without replacing the entire application.",
      },
    ],
  },
];
