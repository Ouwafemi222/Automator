import type { LucideIcon } from "lucide-react";
import {
  Building2,
  ClipboardList,
  Cog,
  FileInput,
  GitBranch,
  Mail,
  MessageSquare,
  Mic,
  Monitor,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

export type ServiceCategory = "operations" | "communications" | "advanced";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  category: ServiceCategory;
}

export interface EcosystemTool {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  accent: "blue" | "green" | "violet";
}

export interface PortfolioProject {
  id: string;
  title: string;
  summary: string;
  problem: string;
  tools: string[];
  roiMetric: string;
  image: string;
  category: "n8n" | "ai" | "voice" | "crm" | "zapier";
}

export const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#portfolio", label: "Work" },
  { href: "/#roi", label: "ROI" },
  { href: "/#contact", label: "Contact" },
] as const;

export const ecosystems: EcosystemTool[] = [
  {
    id: "make",
    name: "Make.com",
    description:
      "Complex multi-step scenarios, error handling, and enterprise-grade orchestration at scale.",
    icon: Workflow,
    accent: "violet",
  },
  {
    id: "n8n",
    name: "n8n",
    description:
      "Self-hosted workflows, custom nodes, and deep API integrations with full data control.",
    icon: GitBranch,
    accent: "green",
  },
  {
    id: "zapier",
    name: "Zapier",
    description:
      "Rapid SaaS connections, team-friendly automations, and fast time-to-value deployments.",
    icon: Zap,
    accent: "blue",
  },
  {
    id: "apis",
    name: "Custom APIs",
    description:
      "REST, webhooks, and bespoke middleware that tie your stack together seamlessly.",
    icon: Cog,
    accent: "blue",
  },
];

export const serviceTabs: { id: ServiceCategory; label: string }[] = [
  { id: "operations", label: "Operations" },
  { id: "communications", label: "Communications" },
  { id: "advanced", label: "Advanced Tech" },
];

export const services: Service[] = [
  {
    id: "pm",
    title: "Project Management",
    description:
      "Automated task routing, deadline alerts, and cross-tool sync for teams that ship on time.",
    icon: ClipboardList,
    category: "operations",
  },
  {
    id: "construction",
    title: "Construction Management",
    description:
      "Site logs, subcontractor schedules, and budget dashboards connected to your field ops.",
    icon: Building2,
    category: "operations",
  },
  {
    id: "crm",
    title: "CRM Automation",
    description:
      "Pipeline updates, lead scoring, and follow-up sequences that never let a deal go cold.",
    icon: Users,
    category: "operations",
  },
  {
    id: "forms",
    title: "Online Forms",
    description:
      "Smart intake flows that validate, route, and enrich data into your core systems instantly.",
    icon: FileInput,
    category: "operations",
  },
  {
    id: "email",
    title: "Email Automation",
    description:
      "Drip campaigns, deliverability monitoring, and behavioral triggers that convert.",
    icon: Mail,
    category: "communications",
  },
  {
    id: "chatbot",
    title: "Chatbot Development",
    description:
      "24/7 support bots with CRM handoff, knowledge bases, and human escalation paths.",
    icon: MessageSquare,
    category: "communications",
  },
  {
    id: "voice",
    title: "AI Voice Agents",
    description:
      "Inbound/outbound voice flows with transcripts, sentiment, and live CRM logging.",
    icon: Mic,
    category: "communications",
  },
  {
    id: "browser",
    title: "Browser Automation",
    description:
      "Headless scraping, form filling, and legacy portal integrations without manual clicks.",
    icon: Monitor,
    category: "advanced",
  },
  {
    id: "make-arch",
    title: "Make.com Architectures",
    description:
      "Modular blueprints, error branches, and observability for mission-critical scenarios.",
    icon: Workflow,
    category: "advanced",
  },
  {
    id: "n8n-arch",
    title: "n8n Architectures",
    description:
      "Self-hosted clusters, queue modes, and custom nodes for regulated environments.",
    icon: GitBranch,
    category: "advanced",
  },
  {
    id: "zapier-arch",
    title: "Zapier Architectures",
    description:
      "Multi-Zap ecosystems, formatter logic, and governance for growing SaaS stacks.",
    icon: Zap,
    category: "advanced",
  },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "omnichannel-notification",
    title: "Multi-Channel Omnichannel Notification & Data Ingestion Pipeline",
    summary:
      "Linear n8n engine triggered by a secure webhook — fanning out payload data to Sheets, Gmail, SMS, and Telegram in one pass.",
    problem:
      "Critical events were trapped in a single system. Teams missed alerts because updates required manual copy-paste across four tools.",
    tools: ["n8n", "Webhooks", "Google Sheets", "Gmail", "Twilio", "Telegram"],
    roiMetric: "4 channels · 1 webhook",
    image: "/images/portfolio/omnichannel-notification.png",
    category: "n8n",
  },
  {
    id: "ai-crm-ticketing",
    title: "AI-Powered CRM Data Router & Intelligent Ticketing System",
    summary:
      "Telegram intake → Groq LLM classification → Supabase + Sheets storage → priority-based email routing and receipt confirmation.",
    problem:
      "Unstructured client messages had no priority tagging — urgent requests sat in the same queue as routine inquiries.",
    tools: ["n8n", "Groq", "Telegram", "Supabase", "Google Sheets", "Gmail"],
    roiMetric: "AI priority routing",
    image: "/images/portfolio/ai-crm-ticketing.png",
    category: "ai",
  },
  {
    id: "voice-receptionist",
    title: "Autonomous AI Voice Assistant & Appointment Receptionist",
    summary:
      "Live Vapi voice agent powered by OpenAI — answers inbound calls, greets naturally, and guides callers through appointment booking.",
    problem:
      "Missed calls and inconsistent phone handling meant lost appointments and a poor first impression for inbound prospects.",
    tools: ["Vapi", "OpenAI", "Deepgram"],
    roiMetric: "24/7 call handling",
    image: "/images/portfolio/voice-receptionist.png",
    category: "voice",
  },
  {
    id: "monday-lead-tracker",
    title: "High-Volume Sales Pipeline & Visual Lead Tracker",
    summary:
      "monday.com workspace mapping names, owners, dates, and funnel stages from imported CSV and form intake lists.",
    problem:
      "Lead lists from forms and CSV imports were scattered — no single view of ownership or pipeline progression.",
    tools: ["monday.com"],
    roiMetric: "Pipeline visualized",
    image: "/images/portfolio/monday-lead-tracker.png",
    category: "crm",
  },
  {
    id: "lead-capture-onboarding",
    title: "Multi-Step Lead Capture & Onboarding Pipeline",
    summary:
      "Jotform submission instantly populates Google Sheets and sends a personalized Gmail confirmation — zero manual entry.",
    problem:
      "Form submissions sat idle until someone manually copied data into a spreadsheet — slow follow-up killed conversion.",
    tools: ["Zapier", "Jotform", "Google Sheets", "Gmail"],
    roiMetric: "Instant onboarding",
    image: "/images/portfolio/lead-capture-onboarding.png",
    category: "zapier",
  },
  {
    id: "board-launch-notify",
    title: "Automated Project Board Launch & Notification System",
    summary:
      "monday.com New Board trigger fires an instant Gmail brief the moment a campaign tracking environment goes live.",
    problem:
      "New project boards were created silently — team members discovered campaigns late with no automatic notification.",
    tools: ["Zapier", "monday.com", "Gmail"],
    roiMetric: "Team notified instantly",
    image: "/images/portfolio/board-launch-notify.png",
    category: "zapier",
  },
  {
    id: "crm-sync-capsule",
    title: "Real-Time CRM Data Sync & Instant Client Engagement",
    summary:
      "Capsule CRM contact create/update instantly triggers a contextually targeted Gmail follow-up — before the lead goes cold.",
    problem:
      "CRM updates lagged hours before follow-up emails — hot leads cooled off while waiting for manual outreach.",
    tools: ["Zapier", "Capsule CRM", "Gmail"],
    roiMetric: "Zero-latency follow-up",
    image: "/images/portfolio/crm-sync-capsule.png",
    category: "crm",
  },
];

export const portfolioFilters = [
  { id: "all", label: "All Projects" },
  { id: "n8n", label: "n8n Workflows" },
  { id: "ai", label: "AI Automation" },
  { id: "voice", label: "Voice AI" },
  { id: "crm", label: "CRM & Pipeline" },
  { id: "zapier", label: "Zapier" },
] as const;

export type PortfolioFilterId = (typeof portfolioFilters)[number]["id"];
