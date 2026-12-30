import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  BenefitsSection,
  DeliverablesSection,
  ServiceHero,
  ServicePageShell,
  SubServicesGrid,
  servicesCrumbs,
} from "@/components/it-solutions/service/ServicePage";
import {
  IT_SERVICE_CATEGORIES,
  categoryHref,
  getService,
  serviceHref,
} from "@/data/itServices";

type Props = { params: Promise<{ category: string; service: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return IT_SERVICE_CATEGORIES.flatMap((c) =>
    c.services.map((s) => ({ category: c.slug, service: s.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: c, service: s } = await params;
  const found = getService(c, s);
  if (!found) return {};
  return {
    title: `${found.service.name} Company | Mediovate`,
    description: `${found.service.summary} ${found.category.description}`,
    alternates: { canonical: serviceHref(found.category, found.service) },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { category: c, service: s } = await params;
  const found = getService(c, s);
  if (!found) notFound();
  const { category, service } = found;

  return (
    <ServicePageShell faqs={category.faqs}>
      <ServiceHero
        crumbs={[
          ...servicesCrumbs,
          { label: category.title, href: categoryHref(category) },
          { label: service.name },
        ]}
        eyebrow={category.title}
        title={service.name}
        accent="services"
        description={`${service.summary} ${category.description}`}
        image={category.image}
        chips={category.tech.slice(0, 5)}
      />
      <BenefitsSection category={category} subject={service.name} />
      <DeliverablesSection category={category} />
      <SubServicesGrid
        category={category}
        excludeSlug={service.slug}
        title="Related services"
      />
    </ServicePageShell>
  );
}
