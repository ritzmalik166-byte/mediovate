import type { MetadataRoute } from "next";
import {
  IT_SERVICE_CATEGORIES,
  SERVICES_BASE,
  categoryHref,
  serviceHref,
} from "@/data/itServices";

const SITE_URL = "https://www.mediovate.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const page = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly",
  ) => ({ url: SITE_URL + path, lastModified, changeFrequency, priority });

  return [
    page("/", 1, "weekly"),
    page("/influencer-marketing", 0.8),
    page(SERVICES_BASE, 0.9, "weekly"),
    ...IT_SERVICE_CATEGORIES.map((category) =>
      page(categoryHref(category), 0.8),
    ),
    ...IT_SERVICE_CATEGORIES.flatMap((category) =>
      category.services.map((service) =>
        page(serviceHref(category, service), 0.7),
      ),
    ),
  ];
}
