import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  BenefitsSection,
  DeliverablesSection,
  OtherCategoriesSection,
  ServiceHero,
  ServicePageShell,
  SubServicesGrid,
  servicesCrumbs,
} from "@/components/it-solutions/service/ServicePage";
import ServiceContentSections from "@/components/it-solutions/service/ServiceContentSections";
import {
  IT_SERVICE_CATEGORIES,
  categoryHref,
  getCategory,
} from "@/data/itServices";
import { SERVICE_PAGE_CONTENT } from "@/data/servicePageContent";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return IT_SERVICE_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).category);
  if (!category) return {};
  const meta = SERVICE_PAGE_CONTENT[category.slug]?.meta;
  return {
    title: meta?.title ?? `${category.title} Services | Mediovate`,
    description: meta?.description ?? category.description,
    alternates: { canonical: categoryHref(category) },
  };
}

export default async function CategoryPage({ params }: Props) {
  const category = getCategory((await params).category);
  if (!category) notFound();

  const content = SERVICE_PAGE_CONTENT[category.slug];
  if (content) {
    return (
      <ServicePageShell ownSections>
        <ServiceHero
          crumbs={[...servicesCrumbs, { label: category.title }]}
          eyebrow="Our services"
          title={content.hero.title}
          accent={content.hero.accent}
          description={content.hero.paragraphs}
          image={category.image}
          ctas={content.hero.ctas}
        />
        <ServiceContentSections sections={content.sections} category={category} />
      </ServicePageShell>
    );
  }

  return (
    <ServicePageShell faqs={category.faqs}>
      <ServiceHero
        crumbs={[...servicesCrumbs, { label: category.title }]}
        eyebrow="Our services"
        title={category.title}
        accent="that delivers"
        description={category.description}
        image={category.image}
        chips={category.tech.slice(0, 5)}
      />
      <SubServicesGrid category={category} />
      <BenefitsSection category={category} subject={category.title} />
      <DeliverablesSection category={category} />
      <OtherCategoriesSection
        categories={IT_SERVICE_CATEGORIES.filter((c) => c.slug !== category.slug)}
      />
    </ServicePageShell>
  );
}
