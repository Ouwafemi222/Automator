import type { LucideIcon } from "lucide-react";
import {
  Building2,
  ClipboardList,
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

export const serviceIconMap: Record<string, LucideIcon> = {
  pm: ClipboardList,
  construction: Building2,
  crm: Users,
  forms: FileInput,
  email: Mail,
  chatbot: MessageSquare,
  voice: Mic,
  browser: Monitor,
  "make-arch": Workflow,
  "n8n-arch": GitBranch,
  "zapier-arch": Zap,
};

export function getServiceIcon(id: string): LucideIcon {
  return serviceIconMap[id] ?? ClipboardList;
}
