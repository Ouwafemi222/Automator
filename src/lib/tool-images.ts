export const toolImages: Record<string, string> = {
  make: "/images/tools/make.jpg",
  n8n: "/images/tools/n8n.jpg",
  zapier: "/images/tools/zapier.jpg",
  "power-automate": "/images/tools/power-automate.jpg",
  openai: "/images/tools/openai.jpg",
  anthropic: "/images/tools/anthropic.jpg",
  "voice-ai": "/images/tools/voice-ai.jpg",
  "ai-agents": "/images/tools/ai-agents.jpg",
  "custom-apis": "/images/tools/custom-apis.jpg",
  webhooks: "/images/tools/webhooks.jpg",
  airtable: "/images/tools/airtable.jpg",
  slack: "/images/tools/slack.jpg",
  hubspot: "/images/tools/hubspot.jpg",
  "google-workspace": "/images/tools/google-workspace.jpg",
};

export function getToolImage(slug: string): string {
  return toolImages[slug] ?? "/images/tools/make.jpg";
}
