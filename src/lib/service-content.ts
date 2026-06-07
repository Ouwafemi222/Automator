import type { ServiceCategory } from "./data";

export interface ServiceDetailContent {
  slug: string;
  headline: string;
  overview: string;
  benefits: string[];
  deliverables: string[];
  tools: string[];
  idealFor: string;
}

export const serviceDetails: Record<string, ServiceDetailContent> = {
  pm: {
    slug: "pm",
    headline: "Automate project delivery from intake to done",
    overview:
      "I connect your PM stack so tasks assign themselves, deadlines trigger alerts, and status updates flow across tools without anyone copying data by hand.",
    benefits: [
      "Auto-assign tasks by role, workload, or project phase",
      "Slack and email alerts before deadlines slip",
      "Bi-directional sync between Asana, Monday, ClickUp, and Notion",
      "Executive dashboards built from live task data",
    ],
    deliverables: [
      "Workflow audit and tool map",
      "Automation blueprint with error handling",
      "Live scenarios in Make, n8n, or Zapier",
      "Handoff docs and team training",
    ],
    tools: ["Make.com", "n8n", "Asana", "Monday.com", "Slack"],
    idealFor: "Agencies, SaaS teams, and ops leads managing 10+ active projects.",
  },
  construction: {
    slug: "construction",
    headline: "Field-to-office automation for construction teams",
    overview:
      "Daily logs, subcontractor schedules, and budget data stay in sync between the jobsite and your PM software — no more triple entry across spreadsheets.",
    benefits: [
      "Mobile form submissions routed to PM dashboards",
      "Gantt and schedule updates from approved change orders",
      "Budget vs. actual alerts when thresholds are hit",
      "Subcontractor compliance doc tracking",
    ],
    deliverables: [
      "Site-to-office integration design",
      "Automated daily log and RFI routing",
      "Budget and schedule sync workflows",
      "Reporting dashboard connections",
    ],
    tools: ["Zapier", "Airtable", "Procore", "Google Sheets", "Make.com"],
    idealFor: "General contractors, builders, and construction PM firms.",
  },
  crm: {
    slug: "crm",
    headline: "CRM pipelines that update themselves",
    overview:
      "Leads get scored, stages advance on activity, and follow-ups fire automatically so your sales team spends time closing — not clicking.",
    benefits: [
      "Lead routing by territory, deal size, or product fit",
      "Auto stage progression from emails, calls, and meetings",
      "Dormant deal re-engagement sequences",
      "Revenue forecasting from live pipeline data",
    ],
    deliverables: [
      "CRM workflow assessment",
      "Lead scoring and routing automations",
      "Follow-up sequence architecture",
      "Pipeline analytics and Slack alerts",
    ],
    tools: ["HubSpot", "Salesforce", "Pipedrive", "Make.com", "Slack"],
    idealFor: "B2B sales teams, agencies, and founders running lean CRM ops.",
  },
  forms: {
    slug: "forms",
    headline: "Smart forms that feed your entire stack",
    overview:
      "Every submission is validated, enriched, and routed to the right system — CRM, project tool, or billing — within seconds of hitting submit.",
    benefits: [
      "Conditional logic and field validation",
      "Duplicate detection and lead enrichment",
      "Multi-destination routing by form type",
      "Instant notifications to owners and Slack channels",
    ],
    deliverables: [
      "Form-to-system mapping",
      "Validation and enrichment workflows",
      "Error handling and admin alerts",
      "Submission logging and audit trail",
    ],
    tools: ["Typeform", "Jotform", "Webhooks", "Airtable", "n8n"],
    idealFor: "Businesses with high-volume intake, applications, or client onboarding.",
  },
  email: {
    slug: "email",
    headline: "Email sequences that react to behavior",
    overview:
      "Campaigns trigger from product events, CRM changes, and engagement signals — with deliverability monitoring so messages land in the inbox.",
    benefits: [
      "Behavior-based drip and nurture flows",
      "Deliverability and bounce monitoring",
      "A/B branch logic for subject and content tests",
      "CRM sync for opens, clicks, and replies",
    ],
    deliverables: [
      "Lifecycle email architecture",
      "ESP integration (Mailchimp, ActiveCampaign, etc.)",
      "Event-triggered sequence builds",
      "Performance dashboard hooks",
    ],
    tools: ["Make.com", "Mailchimp", "ActiveCampaign", "HubSpot", "Webhooks"],
    idealFor: "SaaS, e-commerce, and service businesses with lifecycle marketing.",
  },
  chatbot: {
    slug: "chatbot",
    headline: "Chatbots that resolve, then escalate cleanly",
    overview:
      "24/7 bots grounded in your docs answer tier-1 questions, create tickets, and hand off to humans with full conversation context.",
    benefits: [
      "Knowledge-base grounded responses",
      "CRM and helpdesk ticket creation",
      "Human handoff with transcript and sentiment",
      "Multi-channel deploy (web, Slack, WhatsApp)",
    ],
    deliverables: [
      "Conversation flow design",
      "Knowledge base integration",
      "CRM / helpdesk handoff automations",
      "Analytics on resolution rate and CSAT",
    ],
    tools: ["OpenAI", "Intercom", "Zendesk", "Slack", "n8n"],
    idealFor: "Support teams, HR, and IT desks drowning in repeat questions.",
  },
  voice: {
    slug: "voice",
    headline: "AI voice agents with full call intelligence",
    overview:
      "Inbound and outbound voice flows handle tier-1 calls, log transcripts to your CRM, and surface sentiment so your team focuses on high-value conversations.",
    benefits: [
      "Natural language inbound and outbound flows",
      "Real-time transcription and CRM logging",
      "Sentiment and intent scoring per call",
      "Warm transfer to humans with full context",
    ],
    deliverables: [
      "Call flow scripting and branching",
      "Telephony integration (Twilio, etc.)",
      "CRM and ticketing sync",
      "Call analytics dashboard wiring",
    ],
    tools: ["Twilio", "OpenAI", "Custom APIs", "HubSpot", "Make.com"],
    idealFor: "Support centers, appointment booking, and high-volume inbound lines.",
  },
  browser: {
    slug: "browser",
    headline: "Browser automation for legacy and manual portals",
    overview:
      "When APIs don't exist, headless browsers log in, scrape, fill forms, and export data on a schedule — eliminating repetitive clicks.",
    benefits: [
      "Scheduled data extraction from web portals",
      "Automated form submission and file uploads",
      "Screenshot and audit logs for compliance",
      "Alerting when portal structure changes",
    ],
    deliverables: [
      "Process documentation and selectors",
      "Headless automation scripts",
      "Scheduler and error retry logic",
      "Output to sheets, DB, or webhooks",
    ],
    tools: ["Puppeteer", "Playwright", "n8n", "Make.com", "Google Sheets"],
    idealFor: "Teams stuck with vendor portals, government sites, or no-API systems.",
  },
  "make-arch": {
    slug: "make-arch",
    headline: "Enterprise-grade Make.com architectures",
    overview:
      "Modular scenarios with error branches, iterators, and observability — built for volume, not one-off zaps that break at scale.",
    benefits: [
      "Reusable module patterns across scenarios",
      "Error handlers, retries, and dead-letter queues",
      "Data store and aggregator optimization",
      "Team governance and naming conventions",
    ],
    deliverables: [
      "Architecture diagram and scenario map",
      "Production scenarios with logging",
      "Runbook for monitoring and rollback",
      "Team enablement and handoff",
    ],
    tools: ["Make.com", "Webhooks", "HTTP", "Data Stores", "Slack"],
    idealFor: "Teams outgrowing simple zaps and needing reliable orchestration.",
  },
  "n8n-arch": {
    slug: "n8n-arch",
    headline: "Self-hosted n8n for control and compliance",
    overview:
      "Queue mode, custom nodes, and secure self-hosting for teams that need data residency, unlimited runs, and deep API control.",
    benefits: [
      "Self-hosted deployment and scaling guidance",
      "Custom nodes for proprietary APIs",
      "Queue mode for high-throughput workflows",
      "Credential vaulting and environment separation",
    ],
    deliverables: [
      "Infrastructure and hosting setup",
      "Workflow migration from other platforms",
      "Custom node development where needed",
      "Monitoring, backups, and upgrade path",
    ],
    tools: ["n8n", "Docker", "PostgreSQL", "Redis", "REST APIs"],
    idealFor: "Regulated industries, dev teams, and high-volume automation shops.",
  },
  "zapier-arch": {
    slug: "zapier-arch",
    headline: "Zapier ecosystems that scale with your SaaS stack",
    overview:
      "Multi-Zap systems with formatter logic, filters, and governance so every team connects tools without creating automation debt.",
    benefits: [
      "Zap maps organized by department and trigger",
      "Formatter and Code step patterns",
      "Version control and change documentation",
      "Usage optimization to control task spend",
    ],
    deliverables: [
      "Zap audit and consolidation plan",
      "Standardized Zap templates",
      "Team playbook and naming rules",
      "Migration paths to Make/n8n when needed",
    ],
    tools: ["Zapier", "Formatter", "Webhooks", "Slack", "Google Workspace"],
    idealFor: "Growing startups and SMBs with 20+ Zaps across departments.",
  },
};

export function getServiceDetail(slug: string): ServiceDetailContent | undefined {
  return serviceDetails[slug];
}

export function getAllServiceSlugs(): string[] {
  return Object.keys(serviceDetails);
}

export const categoryLabels: Record<ServiceCategory, string> = {
  operations: "Operations",
  communications: "Communications",
  advanced: "Advanced Tech",
};
