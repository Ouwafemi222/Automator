import { notFound } from "next/navigation";
import ToolPageView from "@/components/ToolPageView";
import { getAllToolSlugs, getToolBySlug } from "@/lib/tools";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllToolSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const data = getToolBySlug(slug);
  if (!data) return { title: "Tool Not Found" };

  return {
    title: `${data.name} | ESU Automation Tools`,
    description: data.detail.overview,
  };
}

export default async function ToolDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const data = getToolBySlug(slug);

  if (!data) notFound();

  return <ToolPageView data={data} />;
}
