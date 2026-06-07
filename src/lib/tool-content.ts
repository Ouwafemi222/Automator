export interface ToolDetailContent {
  slug: string;
  headline: string;
  overview: string;
  useCases: string[];
  capabilities: string[];
  integrations: string[];
  idealFor: string;
}

export const toolDetails: Record<string, ToolDetailContent> = {
  make: {
    slug: "make",
    headline: "Enterprise-grade visual automation at scale",
    overview:
      "Make.com is my go-to for complex scenarios with routers, iterators, error handlers, and data stores. I design modular blueprints your team can maintain and monitor.",
    useCases: [
      "Multi-app revenue operations pipelines",
      "Error branches with Slack alerts and retries",
      "High-volume webhook ingestion and routing",
    ],
    capabilities: [
      "Scenario design and documentation",
      "Data store and aggregator optimization",
      "HTTP modules and custom webhooks",
    ],
    integrations: ["HubSpot", "Slack", "Google Sheets", "Airtable", "OpenAI"],
    idealFor: "Teams outgrowing simple zaps who need observability and scale.",
  },
  n8n: {
    slug: "n8n",
    headline: "Self-hosted automation with full control",
    overview:
      "n8n gives you unlimited workflows, custom nodes, and data residency. I deploy and architect n8n for regulated teams and high-throughput shops.",
    useCases: [
      "Self-hosted production clusters",
      "Custom nodes for proprietary APIs",
      "Queue mode for burst traffic",
    ],
    capabilities: [
      "Docker/K8s deployment guidance",
      "Workflow migration from Zapier or Make",
      "Credential vaulting and environments",
    ],
    integrations: ["PostgreSQL", "Redis", "REST APIs", "Slack", "GitHub"],
    idealFor: "Dev teams and businesses that need ownership of their automation stack.",
  },
  zapier: {
    slug: "zapier",
    headline: "Rapid connections across your SaaS stack",
    overview:
      "Zapier excels at fast time-to-value. I build governed multi-Zap ecosystems with formatter logic, filters, and cost-aware task usage.",
    useCases: [
      "Departmental Zap maps and consolidation",
      "Lead routing and CRM hygiene",
      "Marketing and ops trigger chains",
    ],
    capabilities: [
      "Zap audits and naming standards",
      "Code and Formatter step patterns",
      "Paths to graduate heavy flows to Make/n8n",
    ],
    integrations: ["5,000+ apps", "Webhooks", "Slack", "Google Workspace"],
    idealFor: "SMBs and startups scaling SaaS connections quickly.",
  },
  "power-automate": {
    slug: "power-automate",
    headline: "Automation inside the Microsoft universe",
    overview:
      "Power Automate connects SharePoint, Teams, Outlook, and Dynamics. I build flows that respect your existing Microsoft governance and security model.",
    useCases: [
      "Approval workflows in Teams",
      "SharePoint document routing",
      "Dynamics 365 sales and service automation",
    ],
    capabilities: [
      "Cloud vs desktop flow strategy",
      "Premium connector architecture",
      "ALM and environment promotion",
    ],
    integrations: ["Microsoft 365", "Dynamics", "Azure", "SharePoint"],
    idealFor: "Enterprises standardized on Microsoft 365 and Azure.",
  },
  openai: {
    slug: "openai",
    headline: "GPT-powered decisions inside your workflows",
    overview:
      "OpenAI models classify, summarize, extract, and generate inside Make, n8n, and custom apps. I wire GPT with guardrails, logging, and cost controls.",
    useCases: [
      "Lead scoring and email drafting",
      "Document extraction and summarization",
      "Assistants with tool-calling to your APIs",
    ],
    capabilities: [
      "Prompt design and evaluation",
      "Structured JSON outputs for downstream steps",
      "Token budgeting and caching strategies",
    ],
    integrations: ["Make.com", "n8n", "Zapier", "Custom backends", "Vector DBs"],
    idealFor: "Teams adding intelligence without building ML from scratch.",
  },
  anthropic: {
    slug: "anthropic",
    headline: "Claude for deep reasoning and long documents",
    overview:
      "Claude handles long context, policy-heavy content, and careful agentic loops. I integrate Claude where accuracy and nuance matter most.",
    useCases: [
      "Contract and policy review pipelines",
      "Support reply drafting with tone control",
      "Multi-step research agents with citations",
    ],
    capabilities: [
      "Claude API and tool-use patterns",
      "RAG over Notion, Drive, and help centers",
      "Safety and escalation rules",
    ],
    integrations: ["Make.com", "n8n", "Slack", "Custom APIs"],
    idealFor: "Legal, finance, and support teams with document-heavy workflows.",
  },
  "voice-ai": {
    slug: "voice-ai",
    headline: "Voice agents that sound human and log everything",
    overview:
      "I build inbound and outbound voice flows with Twilio, ElevenLabs, and LLMs — transcripts, sentiment, and CRM updates included.",
    useCases: [
      "Tier-1 support deflection",
      "Appointment booking and reminders",
      "After-hours lead qualification",
    ],
    capabilities: [
      "Call flow scripting and branching",
      "Warm transfer with context packets",
      "Analytics dashboards for QA",
    ],
    integrations: ["Twilio", "OpenAI", "HubSpot", "Custom webhooks"],
    idealFor: "Support centers and sales teams with high call volume.",
  },
  "ai-agents": {
    slug: "ai-agents",
    headline: "Agents that plan, act, and report back",
    overview:
      "AI agents chain tools — CRM updates, searches, tickets, and emails — with human checkpoints. I design agent graphs that fail safely.",
    useCases: [
      "Ops copilots for internal teams",
      "Research agents across wikis and tickets",
      "Autonomous follow-up with approval gates",
    ],
    capabilities: [
      "Tool schema design for LLMs",
      "Memory and state management",
      "Evaluation harnesses for reliability",
    ],
    integrations: ["OpenAI", "Anthropic", "Slack", "Notion", "Zendesk"],
    idealFor: "Teams ready to move beyond single-shot prompts to real agents.",
  },
  "custom-apis": {
    slug: "custom-apis",
    headline: "When no connector exists, we build the bridge",
    overview:
      "Custom REST and GraphQL middleware unlock legacy systems, partner portals, and internal tools for your automation fabric.",
    useCases: [
      "Legacy ERP and portal integrations",
      "Partner API gateways with auth",
      "Normalization layers between SaaS tools",
    ],
    capabilities: [
      "API design and OpenAPI specs",
      "Auth patterns: OAuth, API keys, JWT",
      "Rate limiting, logging, and retries",
    ],
    integrations: ["Any HTTP-capable system", "Make", "n8n", "Zapier"],
    idealFor: "Businesses with proprietary systems or strict integration requirements.",
  },
  webhooks: {
    slug: "webhooks",
    headline: "Real-time events that never get lost",
    overview:
      "Webhook receivers with signature checks, idempotency, dead-letter queues, and fan-out to multiple destinations.",
    useCases: [
      "Payment and subscription event routing",
      "Form and product event ingestion",
      "Multi-destination sync from one source",
    ],
    capabilities: [
      "HMAC verification and replay protection",
      "Retry and DLQ patterns",
      "Event schema versioning",
    ],
    integrations: ["Stripe", "Shopify", "Typeform", "Make", "n8n"],
    idealFor: "SaaS and e-commerce teams living on real-time events.",
  },
  airtable: {
    slug: "airtable",
    headline: "Ops databases that power automations",
    overview:
      "Airtable is the flexible spine for construction PM, agency ops, and lightweight CRMs. I sync it bidirectionally with your customer-facing tools.",
    useCases: [
      "Field ops and daily log tracking",
      "Inventory and asset registers",
      "Approval tables with automation triggers",
    ],
    capabilities: [
      "Base schema design",
      "Scripting and extension hooks",
      "Sync with Google Sheets and CRMs",
    ],
    integrations: ["Zapier", "Make", "n8n", "Slack", "Google Workspace"],
    idealFor: "Teams needing a configurable ops hub without a full ERP.",
  },
  slack: {
    slug: "slack",
    headline: "Your team’s automation command center",
    overview:
      "Slack is where alerts, approvals, and bot replies land. I wire workflows so the right channel gets the right context at the right time.",
    useCases: [
      "Deal and ticket notifications",
      "Approval buttons and slash commands",
      "Chatbot handoffs from web widgets",
    ],
    capabilities: [
      "Block Kit message design",
      "Workflow Builder + external triggers",
      "Thread-based audit trails",
    ],
    integrations: ["Make", "n8n", "Zapier", "HubSpot", "Jira"],
    idealFor: "Remote teams that coordinate work primarily in Slack.",
  },
  hubspot: {
    slug: "hubspot",
    headline: "CRM automation that keeps pipelines honest",
    overview:
      "HubSpot workflows plus external orchestration for lead routing, enrichment, and lifecycle marketing that stays in sync.",
    useCases: [
      "Lead scoring and owner assignment",
      "Deal stage automation from activity",
      "Marketing ↔ sales handoff",
    ],
    capabilities: [
      "Custom properties and pipelines",
      "Operations Hub sync patterns",
      "Reporting from unified data",
    ],
    integrations: ["Make", "n8n", "Zapier", "Slack", "Google Ads"],
    idealFor: "B2B revenue teams on HubSpot Marketing or Sales Hub.",
  },
  "google-workspace": {
    slug: "google-workspace",
    headline: "Sheets, Gmail, and Calendar as automation fuel",
    overview:
      "Google Workspace is everywhere — I connect Sheets as databases, Gmail for sequences, and Calendar for scheduling without manual copy-paste.",
    useCases: [
      "Sheet-backed reporting dashboards",
      "Gmail label and reply automation",
      "Calendar booking from form submissions",
    ],
    capabilities: [
      "Apps Script where appropriate",
      "OAuth service accounts for servers",
      "Drive folder workflows",
    ],
    integrations: ["Make", "n8n", "Zapier", "Airtable", "Slack"],
    idealFor: "Teams already living in Gmail, Sheets, and Google Drive.",
  },
};

export function getToolDetail(slug: string): ToolDetailContent | undefined {
  return toolDetails[slug];
}

export function getAllToolSlugs(): string[] {
  return Object.keys(toolDetails);
}
