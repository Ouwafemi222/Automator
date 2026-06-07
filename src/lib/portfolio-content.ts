export type PortfolioCategory = "n8n" | "ai" | "voice" | "crm" | "zapier";

export interface ProjectDetailContent {
  slug: string;
  headline: string;
  overview: string;
  challenge: string;
  solution: string[];
  workflow: string[];
  outcomes: string[];
  idealFor: string;
}

export const projectDetails: Record<string, ProjectDetailContent> = {
  "omnichannel-notification": {
    slug: "omnichannel-notification",
    headline: "One webhook. Four channels. Zero manual handoffs.",
    overview:
      "A robust, linear data-routing engine built inside n8n to instantly handle server-side events. Triggered via a custom secure Webhook (POST request), the engine captures payload data in real time and simultaneously parses it across four distinct endpoints.",
    challenge:
      "Critical events were trapped in a single system — teams missed SMS alerts, email confirmations, and spreadsheet logs because updates required manual copy-paste across tools.",
    solution: [
      "Secure POST webhook as the single ingestion point",
      "Parallel fan-out to Google Sheets, Gmail, Twilio SMS, and Telegram",
      "Validated execution path with green-check node monitoring in n8n",
      "Linear architecture designed for reliability and easy debugging",
    ],
    workflow: [
      "Webhook receives POST payload",
      "Row appended to Google Sheets",
      "Email dispatched via Gmail",
      "SMS alert sent through Twilio",
      "Telegram message broadcast to team channel",
    ],
    outcomes: [
      "4 channels notified from 1 event",
      "Real-time data capture",
      "No manual routing required",
      "Audit trail in Sheets + messaging logs",
    ],
    idealFor: "Ops teams, SaaS products, and field services that need instant multi-channel alerts.",
  },
  "ai-crm-ticketing": {
    slug: "ai-crm-ticketing",
    headline: "Telegram in. AI classified. CRM updated. Team notified.",
    overview:
      "An advanced, multi-conditional AI automation ecosystem built to handle incoming client communications autonomously. The pipeline listens for Telegram messages, runs unstructured text through a Groq-powered LLM chain to extract intent, summary, and priority, then routes actions conditionally.",
    challenge:
      "Client messages arrived unstructured with no priority tagging — urgent requests sat in the same queue as routine inquiries, and data never reached the database consistently.",
    solution: [
      "Telegram trigger for real-time message intake",
      "Groq LLM chain for intent, summary, and priority extraction",
      "Dual persistence to Supabase and Google Sheets",
      "If/Else branching for urgent vs. standard email templates",
      "Telegram receipt confirmation back to the user",
    ],
    workflow: [
      "Telegram message received",
      "Basic LLM Chain analyzes content via Groq",
      "Fields cleaned and structured",
      "Record saved to Supabase + Google Sheets",
      "High priority → urgent Gmail | Normal → standard Gmail",
      "Final Telegram confirmation sent",
    ],
    outcomes: [
      "Autonomous ticket classification",
      "Priority-based routing",
      "Permanent CRM storage",
      "End-to-end audit trail",
    ],
    idealFor: "Agencies, support desks, and client-facing teams drowning in unstructured inbound messages.",
  },
  "voice-receptionist": {
    slug: "voice-receptionist",
    headline: "A front desk that never sleeps — and never puts callers on hold.",
    overview:
      "Backend configuration of a live, human-like voice agent designed to automate front-desk operations. Built using Vapi and powered by OpenAI's cognitive models, the assistant instantly answers inbound calls, greets prospects naturally, and guides them through an interactive appointment-booking flow.",
    challenge:
      "Missed calls and inconsistent phone handling meant lost appointments and a poor first impression for inbound prospects.",
    solution: [
      "Vapi voice platform with Deepgram transcription stack",
      "OpenAI GPT-4o Mini for natural conversational logic",
      "Assistant speaks first with a warm, on-brand greeting",
      "Custom system prompt for appointment booking flows",
      "Cost and latency monitoring built into the Vapi dashboard",
    ],
    workflow: [
      "Inbound call hits Vapi assistant",
      "Deepgram handles speech-to-text in real time",
      "GPT-4o Mini processes intent and responds naturally",
      "Caller guided through date/time booking steps",
      "Appointment details captured for follow-up",
    ],
    outcomes: [
      "24/7 inbound call coverage",
      "~$0.09/min operational cost visibility",
      "Natural, human-like conversations",
      "Automated appointment intake",
    ],
    idealFor: "Clinics, agencies, and service businesses that live and die by phone conversions.",
  },
  "monday-lead-tracker": {
    slug: "monday-lead-tracker",
    headline: "Raw leads imported. Pipeline mapped. Team aligned.",
    overview:
      "A customized operational workspace engineered within monday.com to clean up and track incoming raw customer traffic — configured for processing graphic design and student cohort intake lists. The board automatically maps names, ownership roles, dates, and communication progression stages from imported CSV files or form fields.",
    challenge:
      "Lead lists from forms and CSV imports were scattered and unassigned — no single view of who owned which prospect or where they sat in the funnel.",
    solution: [
      "monday.com CRM board with structured lead columns",
      "CSV/form import mapping to Person, Status, and Date fields",
      "Visual group organization for cohort intake batches",
      "Sidekick AI and automation-ready board structure",
      "One-click New Lead workflow for manual additions",
    ],
    workflow: [
      "Leads imported from CSV or form responses",
      "Names mapped to lead column with owner assignment",
      "Status and date fields populated automatically",
      "Team tracks progression through visual pipeline stages",
      "AI suggestions assist with next-step actions",
    ],
    outcomes: [
      "Single source of truth for leads",
      "Visual pipeline at a glance",
      "Owner accountability per record",
      "Scalable cohort intake tracking",
    ],
    idealFor: "Sales teams, education cohorts, and creative agencies managing high-volume inbound lists.",
  },
  "lead-capture-onboarding": {
    slug: "lead-capture-onboarding",
    headline: "Form submitted. Sheet updated. Welcome email sent — instantly.",
    overview:
      "A complete end-to-end data ingestion pipeline built to route incoming marketing traffic into operational storage. When a prospect submits an online entry via Jotform, the multi-step system instantly parses and populates Google Sheets for real-time tracking while simultaneously executing a personalized email confirmation via Gmail.",
    challenge:
      "Marketing form submissions sat idle until someone manually checked the inbox and copied data into a spreadsheet — slow follow-up killed conversion.",
    solution: [
      "Jotform trigger on every new submission",
      "Automatic Google Sheets row creation",
      "Personalized Gmail confirmation to the prospect",
      "Three-step Zapier Zap with zero manual intervention",
      "Clean linear flow for easy maintenance",
    ],
    workflow: [
      "Prospect submits Jotform",
      "Zapier fires on new submission",
      "Row created in Google Sheets",
      "Personalized email sent via Gmail",
    ],
    outcomes: [
      "Instant lead logging",
      "Automated welcome email",
      "Real-time tracking sheet",
      "Zero manual data entry",
    ],
    idealFor: "Marketers, course creators, and SMBs running lead-gen forms without a full CRM yet.",
  },
  "board-launch-notify": {
    slug: "board-launch-notify",
    headline: "New board created. Team briefed. No one left out of the loop.",
    overview:
      "An internal operations workflow built to optimize communication speeds across remote or multi-department teams. The workflow monitors the master project layout on monday.com, and the precise moment a new board or campaign tracking environment is spun up, it triggers an instant email brief to notify the team.",
    challenge:
      "New project boards were created silently — team members discovered campaigns late because no one was automatically notified when environments went live.",
    solution: [
      "monday.com New Board trigger in Zapier",
      "Instant Gmail notification on board creation",
      "Two-step Zap for maximum reliability",
      "Internal ops focus — no client-facing complexity",
    ],
    workflow: [
      "New board created in monday.com",
      "Zapier detects the event (2-min poll)",
      "Gmail sends team notification email",
    ],
    outcomes: [
      "Instant team awareness",
      "Faster campaign kickoffs",
      "Reduced communication gaps",
      "Simple 2-step maintenance",
    ],
    idealFor: "Remote teams and agencies spinning up multiple client boards per week.",
  },
  "crm-sync-capsule": {
    slug: "crm-sync-capsule",
    headline: "CRM updated. Follow-up email deployed. Before the lead goes cold.",
    overview:
      "A zero-latency event trigger workflow designed to instantly bridge sales database updates with marketing communication. The second a lead's profile is created or updated inside Capsule CRM, this automation instantly extracts the record and deploys a contextually targeted follow-up email via Gmail.",
    challenge:
      "Sales reps updated Capsule CRM but follow-up emails lagged hours or days — hot leads cooled off while waiting for manual outreach.",
    solution: [
      "Capsule CRM New or Updated Contact trigger",
      "Instant record extraction on every change",
      "Contextual Gmail follow-up deployment",
      "Two-step Zapier architecture for speed and clarity",
    ],
    workflow: [
      "Lead created or updated in Capsule CRM",
      "Zapier extracts contact record",
      "Targeted follow-up email sent via Gmail",
    ],
    outcomes: [
      "Zero-latency sales follow-up",
      "Context-aware email outreach",
      "No leads left waiting",
      "CRM-to-inbox bridge automated",
    ],
    idealFor: "B2B sales teams and consultants using Capsule CRM who need instant engagement.",
  },
};

export const categoryLabels: Record<PortfolioCategory, string> = {
  n8n: "n8n Workflows",
  ai: "AI Automation",
  voice: "Voice AI",
  crm: "CRM & Pipeline",
  zapier: "Zapier Automations",
};

export function getProjectDetail(slug: string): ProjectDetailContent | undefined {
  return projectDetails[slug];
}

export function getAllProjectSlugs(): string[] {
  return Object.keys(projectDetails);
}
