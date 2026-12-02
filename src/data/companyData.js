import {
  Smartphone, Globe, Database, Layers,
  Headphones, Code2, Workflow, Cloud,
  Rocket, Users, ShieldCheck, Layers3,
  Cpu, RefreshCw, HeartHandshake, Award
} from 'lucide-react';

export const WHATSAPP_NUMBER = '918861788812';

export const COMPANY_INFO = {
  name: 'Jnan-Vexa Technologies Private Limited',
  shortName: 'Jnan-Vexa Technologies',
  tagline: 'Build · Innovate · Scale',
  heroHeadlineTop: 'Your Trusted Software',
  heroHeadlineAccent: 'Development Partner.',
  heroSubheadline: 'End-to-End Software Solutions for a Smarter Tomorrow',
  heroDesc:
    'At Jnan-Vexa Technologies, we are open for all projects — turning ideas into powerful, scalable digital solutions across Mobile, Web, SAP, Oracle, ERP, .NET, ServiceNow, Cloud, and BPO services.',
  servicesMotto: 'Turning Ideas into Powerful Digital Solutions',
  vision: 'To be a global leader in software innovation.',
  mission: 'To empower businesses with cutting-edge technology solutions.',
  email: 'info@jnanvexa.com',
  phone: '+91 88617 88812',
  phoneHref: 'tel:+918861788812',
  address: '2nd floor, Saroja Tower, 33, Hosur Rd, Post, Adugodi, Bengaluru, Karnataka 560030',
  mapsUrl:
    'https://maps.google.com/?q=2nd+floor,+Saroja+Tower,+33,+Hosur+Rd,+Post,+Adugodi,+Bengaluru,+Karnataka+560030',
};

export const HERO_PILLARS = [
  { icon: Rocket, text: 'Innovative Solutions' },
  { icon: Users, text: 'Dedicated Expert Team' },
  { icon: ShieldCheck, text: 'On-Time Delivery' },
  { icon: Layers3, text: 'Scalable Architecture' },
];

export const SERVICES_LIST = [
  {
    id: 'mobile-apps',
    category: 'web-mobile',
    icon: Smartphone,
    accent: 'cyan',
    badge: 'Mobile Engineering',
    title: 'Mobile Applications',
    subtitle: 'iOS · Android · Cross-Platform',
    bullets: [
      'iOS & Android Apps',
      'Cross-Platform (Flutter, React Native)',
      'Feature-Rich & Scalable Apps',
    ],
    overview:
      'We design and engineer smooth, high-performance mobile apps for iOS and Android — built for scale, intuitive UX, and seamless backend connectivity.',
    techStack: ['Flutter', 'React Native', 'iOS (Swift)', 'Android (Kotlin)', 'REST & GraphQL APIs', 'Firebase'],
    deliverables: [
      'Native iOS & Android Applications',
      'Cross-Platform Flutter / React Native Apps',
      'App Store & Play Store Publishing',
      'Real-Time Sync, Push Notifications & Offline Support',
      'Admin Dashboard & API Integration',
      'Post-Launch Maintenance & Performance Tuning',
    ],
    timeline: 'Project-based / Dedicated Sprint Teams',
  },
  {
    id: 'web-apps',
    category: 'web-mobile',
    icon: Globe,
    accent: 'purple',
    badge: 'Full-Stack Web',
    title: 'Web Applications',
    subtitle: 'MERN Stack · Python · Responsive UI',
    bullets: [
      'MERN Stack (React, Node.js)',
      'Python (Django, Flask)',
      'Modern, Responsive Web Apps',
    ],
    overview:
      'From SaaS platforms and enterprise portals to high-converting corporate web apps, we deliver fast, secure, and responsive web applications.',
    techStack: ['React / Next.js', 'Node.js / Express', 'Python (Django, Flask)', 'PostgreSQL / MongoDB', 'TypeScript', 'Docker'],
    deliverables: [
      'Custom SaaS & Enterprise Web Portals',
      'MERN Stack Full-Cycle Development',
      'Python Django & Flask Backend Systems',
      'Responsive Mobile-First UI/UX Design',
      'REST / Microservices Architecture',
      'SEO-Ready & High-Performance Optimization',
    ],
    timeline: 'Agile Sprints / Fixed Scope',
  },
  {
    id: 'sap-solutions',
    category: 'enterprise',
    icon: Database,
    accent: 'cyan',
    badge: 'Enterprise SAP',
    title: 'SAP Solutions',
    subtitle: 'S/4HANA · ECC · BW4/HANA · GRC',
    bullets: [
      'SAP S/4HANA',
      'SAP ECC & All Modules',
      'SAP Analytics & BW4/HANA',
      'SAP GRC Security',
      'SAP SD | MM | FI | CO | PP | QM | PM',
    ],
    overview:
      'Comprehensive SAP implementation, migration, customization, and functional/technical support across every core module to streamline enterprise operations.',
    techStack: ['SAP S/4HANA', 'SAP ECC', 'SAP BW4/HANA', 'SAP Analytics Cloud', 'SAP GRC Security', 'ABAP / Fiori'],
    deliverables: [
      'SAP S/4HANA Implementation & Migration',
      'Functional Consulting: SD, MM, FI, CO, PP, QM, PM',
      'SAP Analytics & BW4/HANA Reporting',
      'SAP GRC Access Control & Security Audits',
      'Custom ABAP Enhancements & Fiori Apps',
      'Ongoing AMS & Production Support',
    ],
    timeline: 'End-to-End Implementation / Retainer',
  },
  {
    id: 'erp-systems',
    category: 'enterprise',
    icon: Layers,
    accent: 'purple',
    badge: 'Business Automation',
    title: 'ERP & Oracle Systems',
    subtitle: 'Oracle ERP · Custom ERP · ERPNext · Odoo · SAP',
    bullets: [
      'Oracle ERP, Fusion Cloud & APEX Projects',
      'Custom ERP Development',
      'ERPNext, Odoo & SAP Integration',
      'Business Process Automation',
    ],
    overview:
      'Unify finance, supply chain, inventory, and operations with end-to-end Oracle projects (Fusion Cloud, EBS, APEX, DB), bespoke ERP platforms, and ERPNext/Odoo/SAP integrations.',
    techStack: ['Oracle Fusion / EBS', 'Oracle APEX & DB', 'ERPNext', 'Odoo', 'SAP Integration', 'Python'],
    deliverables: [
      'Oracle ERP, Fusion Cloud & Database Projects',
      'Custom End-to-End ERP Architecture',
      'ERPNext & Odoo Implementation & Customization',
      'Third-Party CRM, Payment & SAP Integration',
      'Automated Invoicing, Inventory & HR Modules',
      'Data Migration & Team Onboarding',
    ],
    timeline: 'Tailored to Business Scale',
  },
  {
    id: 'bpo-services',
    category: 'bpo-cloud',
    icon: Headphones,
    accent: 'teal',
    badge: 'Operations & Support',
    title: 'BPO Services',
    subtitle: 'Data Processing · Back-Office · Outsourcing',
    bullets: [
      'Data Processing & Management',
      'Back-Office Support',
      'Business Process Outsourcing',
    ],
    overview:
      'Reliable, process-driven business support that frees your core engineering and leadership teams — accurate data operations and dedicated back-office execution.',
    techStack: ['Enterprise CRM Tools', 'Automated Data Pipelines', 'Excel & BI Reporting', 'Document Workflows'],
    deliverables: [
      'High-Accuracy Data Processing & Management',
      'Dedicated Back-Office Operations Support',
      'Scalable Business Process Outsourcing',
      'Data Cleansing, Validation & Digitization',
      'SLA-Backed Reporting & Quality Assurance',
      'Flexible Hourly or Dedicated Team Models',
    ],
    timeline: 'Ongoing Dedicated Team / Project-Based',
  },
  {
    id: 'dotnet-solutions',
    category: 'cloud-dotnet',
    icon: Code2,
    accent: 'cyan',
    badge: 'Microsoft Stack',
    title: '.NET Solutions',
    subtitle: 'ASP.NET Core · C# · Enterprise APIs',
    bullets: [
      'ASP.NET Core Development',
      'Enterprise Applications',
      'API & Cloud Integration',
    ],
    overview:
      'Mission-critical, high-throughput software engineered on the Microsoft .NET ecosystem — clean enterprise architecture, microservices, and Azure cloud integration.',
    techStack: ['ASP.NET Core', 'C#', '.NET 8', 'Entity Framework', 'SQL Server', 'Microsoft Azure'],
    deliverables: [
      'ASP.NET Core Web & Enterprise Portals',
      'Scalable REST & Microservice APIs',
      'Legacy .NET Framework Modernization',
      'Azure Cloud Integration & DevOps CI/CD',
      'Enterprise Security & Identity (OAuth/OIDC)',
      'Performance Optimization & Database Tuning',
    ],
    timeline: 'Agile Sprints / Enterprise Contracts',
  },
  {
    id: 'servicenow-solutions',
    category: 'enterprise',
    icon: Workflow,
    accent: 'teal',
    badge: 'Enterprise Workflow',
    title: 'ServiceNow Solutions',
    subtitle: 'ITSM · ITOM · Workflow Automation',
    bullets: [
      'ServiceNow Development',
      'Workflow Automation',
      'ITSM & ITOM Solutions',
    ],
    overview:
      'Modernize enterprise IT service management and operations with tailored ServiceNow workflows, custom portals, CMDB configuration, and automated integrations.',
    techStack: ['ServiceNow', 'ITSM', 'ITOM', 'Flow Designer', 'Service Portal', 'REST IntegrationHub'],
    deliverables: [
      'Custom ServiceNow App & Portal Development',
      'ITSM (Incident, Problem, Change, Catalog)',
      'ITOM Discovery, Service Mapping & Event Mgmt',
      'Cross-Platform Workflow Automation',
      'CMDB Architecture & Third-Party Integrations',
      'Ongoing Administration & Upgrade Support',
    ],
    timeline: 'Sprint-Based / Managed Services',
  },
  {
    id: 'other-domains',
    category: 'bpo-cloud',
    icon: Cloud,
    accent: 'purple',
    badge: 'Cloud, Data & Security',
    title: 'Other Key Domains',
    subtitle: 'Cloud · Data Analytics & BI · Cybersecurity',
    bullets: [
      'Cloud Solutions (AWS, Azure, GCP)',
      'Data Analytics & BI',
      'Cybersecurity & IT Consulting',
    ],
    overview:
      'Complete cloud infrastructure engineering, actionable business intelligence dashboards, security hardening, and strategic IT consulting for modern digital businesses.',
    techStack: ['AWS', 'Microsoft Azure', 'Google Cloud (GCP)', 'Java', 'Power BI / Analytics', 'Cybersecurity'],
    deliverables: [
      'Cloud Architecture, Migration & DevOps (AWS, Azure, GCP)',
      'Data Pipelines, Warehousing & BI Dashboards',
      'Application Security Audits & Hardening',
      'Java Enterprise Systems & Microservices',
      'IT Strategy & Architecture Consulting',
      '24/7 Infrastructure Monitoring & Optimization',
    ],
    timeline: 'Advisory / Project-Based',
  },
];

export const TECH_STACK = [
  { name: 'React', tag: 'Frontend & Web UI', color: '#00CFFF', short: 'Re' },
  { name: 'Node.js', tag: 'Scalable Backend', color: '#22c55e', short: 'JS' },
  { name: 'Python', tag: 'Django · Flask · AI', color: '#38bdf8', short: 'Py' },
  { name: '.NET', tag: 'ASP.NET Core', color: '#818cf8', short: '.NET' },
  { name: 'SAP', tag: 'S/4HANA · ECC · GRC', color: '#00CFFF', short: 'SAP' },
  { name: 'Oracle', tag: 'Fusion Cloud · EBS · DB', color: '#ef4444', short: 'Or' },
  { name: 'Java', tag: 'Enterprise Systems', color: '#f97316', short: 'Jv' },
  { name: 'C#', tag: 'Microsoft Ecosystem', color: '#a855f7', short: 'C#' },
  { name: 'Azure', tag: 'Microsoft Cloud', color: '#38bdf8', short: 'Az' },
  { name: 'AWS', tag: 'Cloud Infrastructure', color: '#f59e0b', short: 'AWS' },
  { name: 'ServiceNow', tag: 'ITSM & ITOM', color: '#08B99D', short: 'now' },
  { name: 'Flutter', tag: 'Cross-Platform Mobile', color: '#00CFFF', short: 'Fl' },
];

export const WHY_CHOOSE_US = [
  {
    icon: Cpu,
    color: 'cyan',
    title: 'Expertise Across Technologies',
    desc: 'Deep engineering capability across Mobile, Web, SAP, ERP, .NET, Java, ServiceNow, and Cloud ecosystems.',
  },
  {
    icon: RefreshCw,
    color: 'purple',
    title: 'Agile Development Process',
    desc: 'Transparent sprints, rapid iterations, and continuous QA ensure faster time-to-market with zero surprises.',
  },
  {
    icon: HeartHandshake,
    color: 'teal',
    title: 'Client-Centric Approach',
    desc: 'Open for all projects — startups to enterprises — with flexible engagement tailored to your exact goals.',
  },
  {
    icon: Award,
    color: 'cyan',
    title: 'Long-Term Partnership',
    desc: 'We stand beside you beyond deployment with proactive upgrades, cloud scaling, and dedicated support.',
  },
];

export const DEV_PROCESS = [
  {
    num: '01',
    title: 'Understand Your Needs',
    desc: 'We analyze your business workflows, project goals, technical scope, and timeline in detail.',
  },
  {
    num: '02',
    title: 'Plan & Design',
    desc: 'We architect scalable systems, select the ideal tech stack, and design intuitive user experiences.',
  },
  {
    num: '03',
    title: 'Develop & Test',
    desc: 'Our engineers build in agile sprints with clean code and rigorous multi-device quality assurance.',
  },
  {
    num: '04',
    title: 'Deploy & Support',
    desc: 'We launch seamlessly to production and provide continuous monitoring, updates, and maintenance.',
  },
];

export const SERVICE_OPTIONS = [
  'Mobile Applications (iOS / Android / Flutter)',
  'Web Applications (MERN / Python)',
  'SAP Solutions (S/4HANA / ECC / GRC)',
  'Oracle Projects (Fusion Cloud / EBS / APEX / DB)',
  'ERP Systems (Custom / ERPNext / Odoo)',
  '.NET Solutions (ASP.NET Core / C#)',
  'ServiceNow Solutions (ITSM / ITOM)',
  'Cloud Solutions (AWS / Azure / GCP)',
  'Data Analytics & BI / Cybersecurity',
  'BPO Services (Data & Back-Office)',
  'Custom / Full-Cycle Software Project',
];
