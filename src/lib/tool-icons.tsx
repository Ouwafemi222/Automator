import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Brain,
  Cog,
  GitBranch,
  Globe,
  LayoutGrid,
  MessageSquare,
  Mic,
  Sparkles,
  Table2,
  Users,
  Webhook,
  Workflow,
  Zap,
} from "lucide-react";

export const toolIconMap: Record<string, LucideIcon> = {
  make: Workflow,
  n8n: GitBranch,
  zapier: Zap,
  "power-automate": LayoutGrid,
  openai: Sparkles,
  anthropic: Brain,
  "voice-ai": Mic,
  "ai-agents": Bot,
  "custom-apis": Cog,
  webhooks: Webhook,
  airtable: Table2,
  slack: MessageSquare,
  hubspot: Users,
  "google-workspace": Globe,
};

export function getToolIcon(id: string): LucideIcon {
  return toolIconMap[id] ?? Cog;
}

export const toolAccentStyles = {
  gold: {
    border: "border-accent-gold/35",
    bg: "bg-accent-gold/10",
    text: "text-accent-gold-dark",
  },
  bronze: {
    border: "border-accent-bronze/35",
    bg: "bg-accent-bronze/10",
    text: "text-accent-bronze",
  },
  copper: {
    border: "border-accent-copper/35",
    bg: "bg-accent-copper/10",
    text: "text-accent-copper",
  },
} as const;
