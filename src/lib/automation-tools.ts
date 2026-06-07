export type ToolCategory = "workflow" | "ai" | "integration" | "platforms";

export interface AutomationTool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  accent: "gold" | "bronze" | "copper";
}

export const toolCategories: { id: ToolCategory; label: string }[] = [
  { id: "workflow", label: "Workflow Platforms" },
  { id: "ai", label: "AI & Voice" },
  { id: "integration", label: "Integration Layer" },
  { id: "platforms", label: "Connected Apps" },
];

export const automationTools: AutomationTool[] = [
  {
    id: "make",
    name: "Make.com",
    description:
      "Visual automation builder for complex multi-step scenarios, iterators, and enterprise orchestration.",
    category: "workflow",
    accent: "copper",
  },
  {
    id: "n8n",
    name: "n8n",
    description:
      "Self-hosted workflow engine with custom nodes, queue mode, and full data sovereignty.",
    category: "workflow",
    accent: "bronze",
  },
  {
    id: "zapier",
    name: "Zapier",
    description:
      "Fast SaaS-to-SaaS connections for teams that need speed without heavy infrastructure.",
    category: "workflow",
    accent: "gold",
  },
  {
    id: "power-automate",
    name: "Microsoft Power Automate",
    description:
      "Enterprise flows inside Microsoft 365, Dynamics, and Azure ecosystems.",
    category: "workflow",
    accent: "gold",
  },
  {
    id: "openai",
    name: "OpenAI",
    description:
      "GPT models, Assistants API, and embeddings for intelligent automation decisions.",
    category: "ai",
    accent: "gold",
  },
  {
    id: "anthropic",
    name: "Anthropic Claude",
    description:
      "Claude for long-context reasoning, document analysis, and safe agentic workflows.",
    category: "ai",
    accent: "bronze",
  },
  {
    id: "voice-ai",
    name: "AI Voice Agents",
    description:
      "Twilio, ElevenLabs, and LLM-powered inbound/outbound voice with live CRM logging.",
    category: "ai",
    accent: "copper",
  },
  {
    id: "ai-agents",
    name: "AI Agents & Copilots",
    description:
      "Autonomous agents that plan, call tools, and execute multi-step business tasks.",
    category: "ai",
    accent: "gold",
  },
  {
    id: "custom-apis",
    name: "Custom APIs",
    description:
      "REST, GraphQL, and bespoke middleware when off-the-shelf connectors fall short.",
    category: "integration",
    accent: "gold",
  },
  {
    id: "webhooks",
    name: "Webhooks & Events",
    description:
      "Real-time event buses, signature verification, and reliable retry pipelines.",
    category: "integration",
    accent: "bronze",
  },
  {
    id: "airtable",
    name: "Airtable",
    description:
      "Flexible databases that power ops dashboards, CRMs, and lightweight ERP flows.",
    category: "integration",
    accent: "copper",
  },
  {
    id: "slack",
    name: "Slack",
    description:
      "Notifications, approvals, slash commands, and bot handoffs inside your workspace.",
    category: "platforms",
    accent: "gold",
  },
  {
    id: "hubspot",
    name: "HubSpot",
    description:
      "CRM, marketing, and service hub automation for revenue teams.",
    category: "platforms",
    accent: "bronze",
  },
  {
    id: "google-workspace",
    name: "Google Workspace",
    description:
      "Sheets, Gmail, Drive, and Calendar woven into automated business processes.",
    category: "platforms",
    accent: "copper",
  },
];

export const categoryLabels: Record<ToolCategory, string> = {
  workflow: "Workflow Platforms",
  ai: "AI & Voice",
  integration: "Integration Layer",
  platforms: "Connected Apps",
};
