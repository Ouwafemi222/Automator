import { notFound } from "next/navigation";
import ServicePageView from "@/components/ServicePageView";
import { getAllServiceSlugs, getServiceBySlug } from "@/lib/services";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const data = getServiceBySlug(slug);
  if (!data) return { title: "Service Not Found" };

  return {
    title: `${data.title} | ESU Automation`,
    description: data.detail.overview,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const data = getServiceBySlug(slug);

  if (!data) notFound();

  return <ServicePageView data={data} />;
}
