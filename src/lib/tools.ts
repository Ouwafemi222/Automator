import { automationTools, type AutomationTool, type ToolCategory } from "./automation-tools";
import { getToolDetail, type ToolDetailContent } from "./tool-content";
import { getToolImage } from "./tool-images";

export { getAllToolSlugs } from "./tool-content";

export interface ToolPageData {
  slug: string;
  name: string;
  description: string;
  category: ToolCategory;
  accent: AutomationTool["accent"];
  image: string;
  detail: ToolDetailContent;
}

export function getToolBySlug(slug: string): ToolPageData | undefined {
  const tool = automationTools.find((t) => t.id === slug);
  const detail = getToolDetail(slug);
  if (!tool || !detail) return undefined;
  return {
    slug: tool.id,
    name: tool.name,
    description: tool.description,
    category: tool.category,
    accent: tool.accent,
    image: getToolImage(tool.id),
    detail,
  };
}
