export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  fullDescription: string;
  category: string;
  architectureType: string;
  targetAudience: string[];
  keyCapabilities: Array<{ title: string; description: string; icon: string }>;
  modules: Array<{ name: string; detail: string }>;
  techStack: string[];
  status: string;
  highlights: string[];
  externalUrl?: string;
  pricingUrl?: string;
  schemaType: "SoftwareApplication";
  applicationCategory: string;
  operatingSystem: string;
}

export const productsData: ProductItem[] = [
  {
    id: "neojan",
    slug: "neojan",
    name: "Neojan",
    badge: "Live In-House Platform",
    tagline: "B2B Project, HRMS, QA Tracking & INR Invoicing Suite",
    description:
      "Neojan is our live B2B SaaS platform built by Dhruvi Software Solutions for project management, team/HR & payroll operations, QA bug tracking, and client invoicing in INR.",
    fullDescription:
      "Neojan (live at www.neojan.com) is an active, live B2B SaaS platform engineered and operated by Dhruvi Software Solutions. Built for Indian and global product teams, agencies, and growing businesses, Neojan brings project delivery, sprint & QA issue tracking, employee HR & payroll operations, and GST-ready client invoicing in INR into one unified cloud workspace.",
    category: "B2B SaaS · Project, HRMS, QA & Invoicing",
    architectureType: "Multi-Workspace Cloud Web Platform",
    targetAudience: [
      "Agencies, IT Teams & Growing Businesses",
      "HR & Payroll Administrators",
      "Engineering & QA Teams Tracking Tasks & Bugs",
      "Finance Leads Issuing Client Invoices in INR",
    ],
    keyCapabilities: [
      {
        title: "Project & QA Issue Tracking",
        description:
          "Manage client projects, sprint backlogs, QA test cases, bug severity queues, and delivery milestones in one workspace.",
        icon: "Workflow",
      },
      {
        title: "Team, HR & Payroll Operations",
        description:
          "Centralize employee directories, leave requests, attendance logs, and monthly payroll runs with role-based permissions.",
        icon: "BarChart3",
      },
      {
        title: "Client Invoicing in INR",
        description:
          "Generate itemized INR client invoices, track milestone billing statuses, and manage GST-compliant subscription and service records.",
        icon: "Database",
      },
      {
        title: "Role-Based Access Control",
        description:
          "Separate permissions cleanly across administrators, HR managers, project leads, QA engineers, and billing contacts.",
        icon: "ShieldCheck",
      },
    ],
    modules: [
      {
        name: "Project & QA Tracking",
        detail: "Assign tasks, log QA defects, prioritize sprints, and monitor delivery status.",
      },
      {
        name: "HRMS Directory & Attendance",
        detail: "Maintain employee profiles, attendance logs, and leave approval flows.",
      },
      {
        name: "Payroll & Team Operations",
        detail: "Structured monthly payroll workflows with restricted administrative access.",
      },
      {
        name: "Client Invoicing & Billing (INR)",
        detail: "Create INR invoices, track payment status, and reconcile client retainers and milestones.",
      },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    status: "Live Platform",
    highlights: [
      "Live B2B SaaS platform operated in-house by Dhruvi Software Solutions",
      "Combines project management, HR/payroll, QA tracking, and client invoicing in INR",
      "Free Starter plan (₹0/mo up to 5 users) and Growth plan at ₹2,499/mo (+ 18% GST)",
      "Accessible directly at www.neojan.com",
    ],
    externalUrl: "https://www.neojan.com",
    pricingUrl: "/pricing",
    schemaType: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web-based",
  },
];
