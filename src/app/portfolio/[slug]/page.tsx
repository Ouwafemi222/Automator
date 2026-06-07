import { notFound } from "next/navigation";
import ProjectPageView from "@/components/ProjectPageView";
import { getAllProjectSlugs, getProjectBySlug } from "@/lib/projects";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const data = getProjectBySlug(slug);
  if (!data) return { title: "Project Not Found" };

  return {
    title: `${data.title} | ESU Automation`,
    description: data.detail.overview,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const data = getProjectBySlug(slug);

  if (!data) notFound();

  return <ProjectPageView data={data} />;
}
