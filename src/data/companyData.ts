export interface CompanyInfo {
  name: string;
  tradeName: string;
  legalEntityName: string;
  entityType: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  foundingYear: number;
  location: string;
  registeredAddress: string;
  supportEmail: string;
  supportPhone: string;
  businessHours: string;
  responseSla: string;
  contactNote: string;
  serviceRegions: string[];
  socialLinks: {
    linkedin: string;
    twitter: string;
  };
  metrics: Array<{ value: string; label: string; subtext: string }>;
  philosophy: Array<{ title: string; description: string; icon: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

export const companyData: CompanyInfo = {
  name: "Dhruvi Software Solutions",
  tradeName: "Dhruvi Software Solutions",
  legalEntityName: "[ACTUAL_PROPRIETOR_NAME]", // TODO: replace locally with exact proprietor name from PAN/GST
  entityType: "Sole Proprietorship",
  tagline: "Building a Brighter Digital Tomorrow",
  shortDescription:
    "Dhruvi Software Solutions builds custom software, web applications, mobile apps, and SaaS platforms for businesses in India and worldwide, and operates Neojan.",
  longDescription:
    "Founded in 2021 and headquartered in Mumbai, Maharashtra, India, Dhruvi Software Solutions is a Sole Proprietorship partnering with growing businesses and startups to design, build, and maintain custom software, web portals, cross-platform mobile apps, and B2B SaaS platforms. Alongside custom client software engineering, we operate Neojan — our live B2B SaaS platform for project management, HR/payroll operations, QA tracking, and client invoicing in INR.",
  foundingYear: 2021,
  location: "Mumbai, Maharashtra, India",
  registeredAddress:
    "302, Sainath Nagar, Pocket No. 07, C Cross Road No. 21, MIDC, Mumbai, Maharashtra 400093, India",
  supportEmail: "contact@dhruvisoftwaresolutions.com",
  supportPhone: "+91-XXXXXXXXXX", // TODO: replace locally with live business phone
  businessHours: "Monday – Friday, 10:00 AM – 6:30 PM IST",
  responseSla: "Within 24 business hours (billing/dispute resolution within 2–3 business days)",
  contactNote: "Project & product enquiries — response within 24 business hours.",
  serviceRegions: [
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "United Arab Emirates",
    "India",
    "Europe",
  ],
  socialLinks: {
    linkedin: "",
    twitter: "",
  },
  metrics: [
    { value: "1", label: "Live B2B SaaS Platform", subtext: "Neojan (Projects, HRMS & Invoicing)" },
    { value: "100%", label: "Code & IP Ownership", subtext: "Transferred directly to clients" },
    { value: "12", label: "Core & Specialized Services", subtext: "Custom, Web, Mobile & SaaS" },
    { value: "7-Step", label: "Structured Delivery", subtext: "Discovery through post-launch care" },
  ],
  philosophy: [
    {
      title: "Product-Minded Engineering",
      description:
        "Operating our own live B2B SaaS platform (Neojan) keeps us grounded in real user workflows, data integrity, and long-term maintainability.",
      icon: "Cpu",
    },
    {
      title: "Built Around Operational Reality",
      description:
        "We map your actual workflows, approvals, and reporting bottlenecks before writing code so the software fits your team instead of adding extra steps.",
      icon: "Target",
    },
    {
      title: "Security & Quality by Default",
      description:
        "Role-based access control, input validation, structured database schemas, and cross-device testing are built into every milestone.",
      icon: "ShieldCheck",
    },
    {
      title: "Complete Code & IP Ownership",
      description:
        "Clients receive full ownership of source code repositories, database schemas, UI design files, and deployment documentation.",
      icon: "Key",
    },
  ],
  faqs: [
    {
      question: "What types of software does Dhruvi Software Solutions build?",
      answer:
        "We specialize in custom business software, web applications (customer portals, internal dashboards, and SaaS platforms), and cross-platform mobile apps built with React Native, Next.js, TypeScript, Node.js, and PostgreSQL.",
    },
    {
      question: "Do you work with international clients outside India?",
      answer:
        "Yes. From our engineering base in Maharashtra, India, we collaborate remotely with startups and mid-sized businesses across the US, UK, Canada, Australia, UAE, and Europe using overlapping review calls, staging previews, and structured milestone delivery.",
    },
    {
      question: "What makes Dhruvi different from traditional outsourcing agencies?",
      answer:
        "We design, ship, and maintain our own live B2B SaaS product — Neojan (projects, HRMS, payroll, QA tracking, and INR invoicing). Running a live product gives our engineers practical discipline around usability, uptime, and clean code.",
    },
    {
      question: "Can you modernize an existing legacy system without halting daily work?",
      answer:
        "Yes. We use an incremental migration approach: auditing the existing database and workflows first, introducing modern APIs and Next.js interfaces module by module, and verifying data parity before switching users over.",
    },
    {
      question: "Who owns the source code and intellectual property?",
      answer:
        "You retain 100% ownership of all custom source code, repositories, design assets, and database schemas produced for your project.",
    },
  ],
};
