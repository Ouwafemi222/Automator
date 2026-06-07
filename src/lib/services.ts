import { services, type ServiceCategory } from "./data";
import {
  getAllServiceSlugs,
  getServiceDetail,
  type ServiceDetailContent,
} from "./service-content";
import { getServiceImage } from "./service-images";

export { getAllServiceSlugs };

/** Serializable props safe to pass from Server → Client Components */
export interface ServicePageData {
  slug: string;
  title: string;
  description: string;
  category: ServiceCategory;
  image: string;
  detail: ServiceDetailContent;
}

export function getServiceBySlug(slug: string): ServicePageData | undefined {
  const service = services.find((s) => s.id === slug);
  const detail = getServiceDetail(slug);
  if (!service || !detail) return undefined;
  return {
    slug: service.id,
    title: service.title,
    description: service.description,
    category: service.category,
    image: getServiceImage(service.id),
    detail,
  };
}

export function getServicesByCategory() {
  return {
    operations: services.filter((s) => s.category === "operations"),
    communications: services.filter((s) => s.category === "communications"),
    advanced: services.filter((s) => s.category === "advanced"),
  };
}
