import { imgLabel } from "@/lib/imgLabel";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import AccentTitle from "@/components/it-solutions/AccentTitle";
import ContactSection from "@/components/it-solutions/ContactSection";
import EngagementModelsSection from "@/components/it-solutions/EngagementModelsSection";
import FaqSection from "@/components/it-solutions/FaqSection";
import ItsMotion from "@/components/it-solutions/ItsMotion";
import ProcessSection from "@/components/it-solutions/ProcessSection";
import SiteFooter from "@/components/it-solutions/SiteFooter";
import SiteHeader from "@/components/it-solutions/SiteHeader";
import {
  IT_BASE,
  SERVICES_BASE,
  categoryHref,
  serviceHref,
  type ItServiceCategory,
} from "@/data/itServices";

const STAR = "/assets/it-solutions/services/eyebrow-star.svg";
const MENU_ICONS = "/assets/it-solutions/menu";

export function Eyebrow({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="flex items-center gap-[10px]">
      <Image src={STAR} alt={imgLabel(STAR)} title={imgLabel(STAR)} aria-hidden width={11.4} height={10.85} />
      <p
        className={`font-inter text-[13px] font-semibold uppercase leading-[1.5] tracking-[1.56px] ${
          dark ? "text-[#d9b88e]" : "text-[#8e6339]"
        }`}
      >
        {children}
      </p>
    </div>
  );
}

export type Crumb = { label: string; href?: string };

export function ServiceHero({
  crumbs,
  eyebrow,
  title,
  accent,
  description,
  image,
  chips,
  ctas,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  /** Appended to the title, or highlighted in place if the title contains it. */
  accent?: string;
  description: string | string[];
  image?: string;
  chips?: string[];
  /** Two button labels, both leading to the contact form. */
  ctas?: string[];
}) {
  const accentClass = "font-instrument font-normal italic text-[#d9b88e]";
  const primaryLabel = ctas?.[0] ?? "Get a free consultation";
  return (
    <section id="top" className="relative overflow-hidden bg-[#15110d]">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] size-[620px] rounded-full bg-[#c49a6c]/15 blur-[120px]"
      />
      <div className="its-container-full relative grid gap-10 pt-[120px] pb-16 md:pt-[140px] md:pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:items-center xl:gap-16 xl:pt-[170px] xl:pb-[100px]">
        <div className="its-hero-in flex min-w-0 flex-col items-start gap-6">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-inter text-[13px] text-[#a8998b]">
              {crumbs.map((crumb, i) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden>/</span>}
                  {crumb.href ? (
                    <Link title={crumb.label} href={crumb.href} className="transition-colors hover:text-white">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-[#d9b88e]">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <Eyebrow dark>{eyebrow}</Eyebrow>
          <h1 className="max-w-[760px] font-jakarta text-[36px] font-bold leading-[1.08] tracking-[-1.4px] text-white sm:text-[46px] xl:text-[60px]">
            {accent && title.includes(accent) ? (
              <AccentTitle title={title} accent={accent} className={accentClass} />
            ) : (
              <>
                {title}
                {accent && (
                  <>
                    {" "}
                    <span className={accentClass}>{accent}</span>
                  </>
                )}
              </>
            )}
          </h1>
          {[description].flat().map((text) => (
            <p key={text} className="max-w-[600px] font-inter text-[16px] leading-[1.6] text-[#a8998b] sm:text-[18px]">
              {text}
            </p>
          ))}
          {chips && chips.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {chips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-[#ffffff1f] bg-[#ffffff0f] px-[14px] py-[7px] font-inter text-[13px] font-medium text-[#e9dfd4]"
                >
                  {chip}
                </li>
              ))}
            </ul>
          )}
          <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row">
            <a title={primaryLabel}
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-[10px] rounded-full bg-[#c49a6c] px-7 py-[15px] font-jakarta text-[16px] font-semibold text-[#15110d] transition-colors hover:bg-[#d9b88e]"
            >
              {primaryLabel} <span aria-hidden>→</span>
            </a>
            <Link title={ctas?.[1] ?? "See our work"}
              href={ctas?.[1] ? "#contact" : `${IT_BASE}#portfolio`}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#ffffff33] px-7 py-[15px] font-jakarta text-[16px] font-semibold text-white transition-colors hover:bg-white hover:text-[#15110d]"
            >
              {ctas?.[1] ?? "See our work"}
            </Link>
          </div>
        </div>
        {image && (
          <div className="its-hero-pop relative hidden aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-[#ffffff1f] sm:block sm:aspect-[16/9] lg:aspect-[4/5]">
            <Image
              src={image}
              alt={imgLabel(image)} title={imgLabel(image)}
              aria-hidden
              fill
              priority
              sizes="(min-width: 1024px) 420px, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  intro,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  intro?: string;
}) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
      <div className="flex max-w-[640px] flex-col items-start gap-5">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="font-jakarta text-[32px] font-bold leading-[1.1] tracking-[-1.2px] text-[#1c1714] md:text-[42px] xl:text-[50px]">
          {title}
          {accent && (
            <>
              {" "}
              <span className="font-instrument font-normal italic text-[#8e6339]">
                {accent}
              </span>
            </>
          )}
        </h2>
      </div>
      {intro && (
        <p className="max-w-[440px] font-inter text-[16px] leading-[1.6] text-[#5e544c] md:text-[17px]">
          {intro}
        </p>
      )}
    </div>
  );
}

export function SubServicesGrid({
  category,
  excludeSlug,
  title = "Services we offer",
}: {
  category: ItServiceCategory;
  excludeSlug?: string;
  title?: string;
}) {
  const items = category.services.filter((s) => s.slug !== excludeSlug);
  return (
    <section id="services" className="bg-white">
      <div className="its-container flex flex-col gap-10 py-16 md:gap-12 md:py-20 xl:py-[110px]">
        <SectionHeading
          eyebrow={category.title}
          title={title}
          intro={category.description}
        />
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
          {items.map((service, i) => (
            <li
              key={service.slug}
              className="group rounded-[22px] border border-[#e9e0d5] bg-[#faf6f0] transition-colors hover:border-[#c49a6c] hover:bg-white"
            >
              <Link
                href={serviceHref(category, service)}
                title={service.name}
                className="flex h-full flex-col gap-4 p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex rounded-[12px] border border-[#e9e0d5] bg-white p-[10px]">
                    <Image
                      src={`${MENU_ICONS}/${category.menuIcon.name}.svg`}
                      alt={imgLabel(`${MENU_ICONS}/${category.menuIcon.name}.svg`)} title={imgLabel(`${MENU_ICONS}/${category.menuIcon.name}.svg`)}
                      aria-hidden
                      width={category.menuIcon.w}
                      height={category.menuIcon.h}
                      className="size-[18px] object-contain"
                    />
                  </span>
                  <span className="font-jakarta text-[14px] font-semibold text-[#a97c50]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-jakarta text-[20px] font-bold leading-[1.35] tracking-[-0.4px] text-[#1c1714]">
                  {service.name}
                </h3>
                <p className="flex-1 font-inter text-[15px] leading-[1.6] text-[#5e544c]">
                  {service.summary}
                </p>
                <span className="inline-flex items-center gap-2 font-jakarta text-[15px] font-semibold text-[#8e6339]">
                  Learn more
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function BenefitsSection({
  category,
  subject,
}: {
  category: ItServiceCategory;
  subject: string;
}) {
  return (
    <section id="why-mediovate" className="bg-[#faf6f0]">
      <div className="its-container flex flex-col gap-10 py-16 md:gap-12 md:py-20 xl:py-[110px]">
        <SectionHeading
          eyebrow="Why Mediovate"
          title={`Why choose us for`}
          accent={subject.toLowerCase()}
        />
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-5">
          {category.benefits.map((benefit, i) => (
            <li
              key={benefit.title}
              className="flex flex-col gap-3 rounded-[22px] border border-[#e9e0d5] bg-white p-6 sm:p-7"
            >
              <span className="font-instrument text-[40px] italic leading-none text-[#c49a6c]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-jakarta text-[19px] font-bold leading-[1.35] text-[#1c1714]">
                {benefit.title}
              </h3>
              <p className="font-inter text-[15px] leading-[1.6] text-[#5e544c]">
                {benefit.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function DeliverablesSection({ category }: { category: ItServiceCategory }) {
  return (
    <section id="technology" className="bg-white">
      <div className="its-container grid gap-6 py-16 md:py-20 lg:grid-cols-2 xl:gap-8 xl:py-[110px]">
        <div className="flex flex-col gap-6 rounded-[26px] bg-[#15110d] p-7 sm:p-10">
          <Eyebrow dark>What you get</Eyebrow>
          <h2 className="font-jakarta text-[28px] font-bold leading-[1.15] tracking-[-0.8px] text-white md:text-[36px]">
            End-to-end delivery
          </h2>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {category.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-3 font-inter text-[15px] leading-[1.5] text-[#e9dfd4]">
                <span aria-hidden className="mt-[7px] size-2 shrink-0 rounded-full bg-[#c49a6c]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-6 rounded-[26px] border border-[#e6d3bd] bg-[#f3e9dd] p-7 sm:p-10">
          <Eyebrow>Technology</Eyebrow>
          <h2 className="font-jakarta text-[28px] font-bold leading-[1.15] tracking-[-0.8px] text-[#1c1714] md:text-[36px]">
            Tools we work with
          </h2>
          <ul className="flex flex-wrap gap-2">
            {category.tech.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-[#e9e0d5] bg-white px-4 py-2 font-inter text-[14px] font-medium text-[#3d342e]"
              >
                {tech}
              </li>
            ))}
          </ul>
          <p className="mt-auto font-inter text-[15px] leading-[1.6] text-[#5e544c]">
            We recommend the final stack once we understand your requirements,
            budget and long-term plans.
          </p>
        </div>
      </div>
    </section>
  );
}

export function OtherCategoriesSection({
  categories,
}: {
  categories: ItServiceCategory[];
}) {
  return (
    <section className="bg-[#faf6f0]">
      <div className="its-container flex flex-col gap-10 py-16 md:py-20 xl:py-[110px]">
        <SectionHeading eyebrow="Explore more" title="Other services" accent="we offer" />
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <li key={category.slug} className="group rounded-[22px] border border-[#e9e0d5] bg-white transition-colors hover:border-[#c49a6c]">
              <Link href={categoryHref(category)} title={category.title} className="flex h-full flex-col gap-3 p-6 sm:p-7">
                <h3 className="font-jakarta text-[19px] font-bold text-[#1c1714]">
                  {category.title}
                </h3>
                <p className="flex-1 font-inter text-[15px] leading-[1.6] text-[#5e544c]">
                  {category.tagline}
                </p>
                <span className="font-jakarta text-[15px] font-semibold text-[#8e6339]">
                  {category.services.length} services <span aria-hidden>→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Shared page frame: header, motion layer, shared closing sections, footer. */
export function ServicePageShell({
  children,
  faqs,
  ownSections = false,
}: {
  children: ReactNode;
  /** Set when children already include process, engagement and FAQ sections. */
  ownSections?: boolean;
  faqs?: { question: string; answer: string }[];
}) {
  return (
    <>
      <ItsMotion />
      <SiteHeader />
      <main className="w-full overflow-x-clip">
        {children}
        {!ownSections && (
          <>
            <ProcessSection />
            <EngagementModelsSection />
            <FaqSection faqs={faqs} />
          </>
        )}
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}

export const servicesCrumbs: Crumb[] = [
  { label: "IT Solutions", href: IT_BASE },
  { label: "Services", href: SERVICES_BASE },
];
