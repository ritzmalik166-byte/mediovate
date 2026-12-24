import type { Metadata } from "next";
import {
  OtherCategoriesSection,
  ServiceHero,
  ServicePageShell,
} from "@/components/it-solutions/service/ServicePage";
import { IT_BASE, IT_SERVICE_CATEGORIES } from "@/data/itServices";

export const metadata: Metadata = {
  title: "IT Services | Mediovate",
  description:
    "Mobile apps, web development, e-commerce, custom software, AI and influencer marketing services from Mediovate.",
  alternates: { canonical: "/it-solutions/services" },
};

export default function ServicesIndexPage() {
  return (
    <ServicePageShell>
      <ServiceHero
        crumbs={[{ label: "IT Solutions", href: IT_BASE }, { label: "Services" }]}
        eyebrow="What we build"
        title="Development services"
        accent="built around your goals"
        description="Design, development, testing and launch under one roof, for startups and established businesses alike."
        chips={IT_SERVICE_CATEGORIES.map((c) => c.title)}
      />
      <OtherCategoriesSection categories={IT_SERVICE_CATEGORIES} />
    </ServicePageShell>
  );
}
