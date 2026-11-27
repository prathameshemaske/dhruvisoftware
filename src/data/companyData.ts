export interface CompanyInfo {
  name: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  foundingYear: number;
  location: string;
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
  tagline: "Building a Brighter Digital Tomorrow",
  shortDescription:
    "Dhruvi Software Solutions builds custom software, web applications, mobile apps, and SaaS platforms for growing businesses worldwide, alongside our in-house products Neojan and Talentgate.",
  longDescription:
    "Founded in 2021 in Maharashtra, India, Dhruvi Software Solutions partners with startups and established businesses globally to design, build, and maintain custom software, web portals, cross-platform mobile apps, and SaaS platforms. Because we also build and operate our own software products (Neojan and Talentgate), every client system is engineered for day-to-day reliability, maintainability, and clean user adoption.",
  foundingYear: 2021,
  location: "Maharashtra, India",
  contactNote: "Project enquiries via our consultation form — response within 1–2 business days.",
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
    { value: "2", label: "In-House Platforms", subtext: "Neojan (Live) & Talentgate" },
    { value: "100%", label: "Code & IP Ownership", subtext: "Transferred directly to clients" },
    { value: "12", label: "Core & Specialized Services", subtext: "Custom, Web, Mobile & SaaS" },
    { value: "7-Step", label: "Structured Delivery", subtext: "Discovery through post-launch care" },
  ],
  philosophy: [
    {
      title: "Product-Minded Engineering",
      description:
        "Operating our own software platforms (Neojan and Talentgate) keeps us grounded in real user workflows, data integrity, and long-term maintainability.",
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
        "We design, ship, and maintain our own software products — Neojan (HRMS, payroll, and task management) and Talentgate (recruitment and applicant tracking). Running live products gives our engineers practical discipline around usability, uptime, and clean code.",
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
