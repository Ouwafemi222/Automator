import { portfolioProjects, type PortfolioProject } from "./data";
import {
  getProjectDetail,
  type ProjectDetailContent,
  type PortfolioCategory,
} from "./portfolio-content";

export { getAllProjectSlugs } from "./portfolio-content";

export interface ProjectPageData {
  slug: string;
  title: string;
  summary: string;
  tools: string[];
  roiMetric: string;
  image: string;
  category: PortfolioCategory;
  detail: ProjectDetailContent;
}

export function getProjectBySlug(slug: string): ProjectPageData | undefined {
  const project = portfolioProjects.find((p) => p.id === slug);
  const detail = getProjectDetail(slug);
  if (!project || !detail) return undefined;
  return {
    slug: project.id,
    title: project.title,
    summary: project.summary,
    tools: project.tools,
    roiMetric: project.roiMetric,
    image: project.image,
    category: project.category as PortfolioCategory,
    detail,
  };
}

export type { PortfolioProject };
