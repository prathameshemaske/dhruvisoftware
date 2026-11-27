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
    tagline: "Modern HRMS & Task Management",
    description:
      "An all-in-one workforce and operations platform built by Dhruvi Software Solutions to manage tasks, bug tracking, HR workflows, payroll, and team collaboration in one place.",
    fullDescription:
      "Neojan is designed, engineered, and operated in-house by Dhruvi Software Solutions. Built for modern teams that outgrow disconnected spreadsheets and chat threads, Neojan brings daily task management, bug tracking, HR administration, payroll workflows, and team collaboration into a single unified web workspace.",
    category: "HRMS & Work Management Platform",
    architectureType: "Multi-Workspace Cloud Web Platform",
    targetAudience: [
      "Growing Businesses & Product Teams",
      "HR & Payroll Administrators",
      "Engineering & QA Teams Tracking Tasks & Bugs",
      "Remote & Hybrid Organizations",
    ],
    keyCapabilities: [
      {
        title: "Task & Bug Management",
        description:
          "Organize sprints, assign tasks, track software bugs, and monitor delivery status without switching between separate issue trackers.",
        icon: "Workflow",
      },
      {
        title: "HR & Payroll Administration",
        description:
          "Centralize employee records, leave requests, attendance tracking, and structured payroll cycles inside one workspace.",
        icon: "BarChart3",
      },
      {
        title: "Team Collaboration Workspace",
        description:
          "Keep project discussions, status updates, and departmental handoffs connected directly to the tasks and people involved.",
        icon: "Database",
      },
      {
        title: "Role-Based Access Control",
        description:
          "Separate permissions cleanly across administrators, HR managers, team leads, and employees to protect sensitive HR and payroll data.",
        icon: "ShieldCheck",
      },
    ],
    modules: [
      {
        name: "Tasks & Issue Tracking",
        detail: "Assign tasks, log bugs, prioritize backlogs, and review team progress.",
      },
      {
        name: "HRMS Directory & Attendance",
        detail: "Maintain employee profiles, attendance logs, and leave approval flows.",
      },
      {
        name: "Payroll Management",
        detail: "Structured payroll processing with clear records and role-restricted access.",
      },
      {
        name: "Collaboration & Notifications",
        detail: "Keep teams aligned on ownership, deadlines, and cross-functional updates.",
      },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    status: "Live Platform",
    highlights: [
      "Designed, built, and actively operated by Dhruvi Software Solutions",
      "Combines HRMS, payroll, task management, and bug tracking in one workspace",
      "Accessible directly at www.neojan.com",
      "Continuously maintained and improved in production",
    ],
    externalUrl: "https://www.neojan.com",
    schemaType: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web-based",
  },
  {
    id: "talentgate",
    slug: "talentgate",
    name: "Talentgate",
    badge: "In Development · Launching Soon",
    tagline: "People · Opportunities · Growth",
    description:
      "An upcoming HR and recruitment platform built to help hiring teams organize job openings, track candidates across visual pipelines, and structure interview evaluations.",
    fullDescription:
      "Talentgate is Dhruvi Software Solutions' upcoming recruitment and applicant tracking suite. Engineered to replace scattered email inboxes and spreadsheets, it combines visual Kanban hiring pipelines, resume skill indexing, collaborative interview scorecards, and candidate status notifications.",
    category: "Recruitment & Applicant Tracking Suite",
    architectureType: "Multi-Tenant SaaS Web Application",
    targetAudience: [
      "HR & Talent Acquisition Teams",
      "Hiring Managers & Technical Interviewers",
      "Startups & Scaling Companies",
    ],
    keyCapabilities: [
      {
        title: "Visual Candidate Pipeline",
        description:
          "Move applicants through screening, technical review, and offer stages on a clear Kanban hiring board.",
        icon: "Kanban",
      },
      {
        title: "Structured Resume Indexing",
        description:
          "Organize candidate CVs by skills, role experience, and search keywords so recruiters shortlist faster.",
        icon: "Sparkles",
      },
      {
        title: "Collaborative Scorecards",
        description:
          "Capture consistent interview notes and evaluation rubrics from every interviewer in one candidate record.",
        icon: "Users",
      },
      {
        title: "Automated Candidate Updates",
        description:
          "Send timely status emails and interview scheduling updates without manual copy-pasting.",
        icon: "Mail",
      },
    ],
    modules: [
      { name: "Job Listings & Career Portals", detail: "Publish open roles and collect structured candidate applications." },
      { name: "Resume Search & Tagging", detail: "Filter talent pools by skills, location, and hiring stage." },
      { name: "Interview Scorecards", detail: "Standardize feedback across technical and HR interview rounds." },
      { name: "Pipeline Reporting", detail: "Monitor open roles, stage bottlenecks, and hiring activity." },
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    status: "Launching Soon",
    highlights: [
      "Engineered in-house by Dhruvi Software Solutions",
      "Built on clean multi-workspace SaaS architecture",
      "Designed for transparent recruiter and interviewer collaboration",
      "Currently completing pre-launch QA and security testing",
    ],
    schemaType: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web-based",
  },
];
