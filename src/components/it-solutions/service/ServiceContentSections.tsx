import Link from "next/link";
import type { ReactNode } from "react";
import AccentTitle from "@/components/it-solutions/AccentTitle";
import FaqSection from "@/components/it-solutions/FaqSection";
import { serviceHref, type ItServiceCategory } from "@/data/itServices";
import type { ServicePageSection } from "@/data/servicePageContent";
import { Eyebrow } from "./ServicePage";

type SectionOf<K extends ServicePageSection["kind"]> = Extract<
  ServicePageSection,
  { kind: K }
>;
type CardSection = Extract<ServicePageSection, { kind: "types" | "process" | "why" | "engagement" }>;

const WRAP = "its-container flex flex-col gap-10 py-16 md:gap-12 md:py-20 xl:py-[110px]";
const BODY = "font-inter text-[15px] leading-[1.6] text-[#5e544c]";
const CARD_TITLE = "font-jakarta text-[19px] font-bold leading-[1.35] text-[#1c1714]";

function Heading({
  eyebrow,
  section,
  dark = false,
}: {
  eyebrow: string;
  section: { title: string; accent: string; intro: string[] };
  dark?: boolean;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-14">
      <div className="flex flex-col items-start gap-5">
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <h2
          className={`font-jakarta text-[32px] font-bold leading-[1.1] tracking-[-1.2px] md:text-[42px] xl:text-[50px] ${
            dark ? "text-white" : "text-[#1c1714]"
          }`}
        >
          <AccentTitle
            title={section.title}
            accent={section.accent}
            className={`font-instrument font-normal italic ${dark ? "text-[#d9b88e]" : "text-[#8e6339]"}`}
          />
        </h2>
      </div>
      <div className="flex flex-col gap-4">
        {section.intro.map((text) => (
          <p
            key={text}
            className={`font-inter text-[16px] leading-[1.6] md:text-[17px] ${
              dark ? "text-[#a8998b]" : "text-[#5e544c]"
            }`}
          >
            {text}
          </p>
        ))}
      </div>
    </div>
  );
}

function Note({ lines }: { lines?: string[] }) {
  return lines?.map((text) => (
    <p key={text} className="max-w-[760px] font-inter text-[16px] leading-[1.6] text-[#5e544c]">
      {text}
    </p>
  ));
}

function Number({ index }: { index: number }) {
  return (
    <span className="font-instrument text-[40px] italic leading-none text-[#c49a6c]">
      {String(index + 1).padStart(2, "0")}
    </span>
  );
}

function ServicesList({
  section,
  category,
}: {
  section: SectionOf<"services">;
  category: ItServiceCategory;
}) {
  return (
    <section id="services" className="bg-[#faf6f0]">
      <div className={WRAP}>
        <Heading eyebrow="Our services" section={section} />
        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:gap-5">
          {section.items.map((item, i) => {
            const service = category.services.find((s) => s.slug === item.slug);
            return (
              <li
                key={item.slug}
                className="flex flex-col gap-4 rounded-[22px] border border-[#e9e0d5] bg-white p-6 sm:p-8 lg:last:odd:col-span-2"
              >
                <Number index={i} />
                <h3 className="font-jakarta text-[22px] font-bold leading-[1.35] tracking-[-0.4px] text-[#1c1714]">
                  {item.name}
                </h3>
                {item.paragraphs.map((text) => (
                  <p key={text} className={BODY}>
                    {text}
                  </p>
                ))}
                <p className="font-jakarta text-[15px] font-semibold text-[#1c1714]">
                  {item.listTitle}
                </p>
                <ul className="grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2">
                  {item.list.map((text) => (
                    <li key={text} className={`flex items-start gap-3 ${BODY}`}>
                      <span aria-hidden className="mt-[8px] size-2 shrink-0 rounded-full bg-[#c49a6c]" />
                      {text}
                    </li>
                  ))}
                </ul>
                {service && (
                  <Link
                    href={serviceHref(category, service)}
                    title={item.name}
                    aria-label={`Learn more about ${item.name}`}
                    className="mt-auto inline-flex items-center gap-2 self-start pt-2 font-jakarta text-[15px] font-semibold text-[#8e6339] transition-colors hover:text-[#15110d]"
                  >
                    Learn more <span aria-hidden>→</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function CardGrid({
  id,
  eyebrow,
  section,
  background,
  numbered = false,
}: {
  id: string;
  eyebrow: string;
  section: CardSection;
  background: string;
  numbered?: boolean;
}) {
  return (
    <section id={id} className={background}>
      <div className={WRAP}>
        <Heading eyebrow={eyebrow} section={section} />
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:gap-5">
          {section.items.map((item, i) => (
            <li
              key={item.title}
              className="flex flex-col gap-3 rounded-[22px] border border-[#e9e0d5] bg-white p-6 sm:p-7"
            >
              {numbered && <Number index={i} />}
              <h3 className={CARD_TITLE}>{item.title}</h3>
              <p className={BODY}>{item.text}</p>
              {item.suitableFor && (
                <div className="mt-auto rounded-[14px] border border-[#e9e0d5] bg-[#faf6f0] px-4 py-[14px]">
                  <p className="font-inter text-[13px] font-semibold text-[#8e6339]">Suitable for:</p>
                  <p className="font-inter text-[15px] leading-[1.5] text-[#1c1714]">{item.suitableFor}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
        <Note lines={section.note} />
      </div>
    </section>
  );
}

function ProcessSteps({ section }: { section: CardSection }) {
  return (
    <section id="process" className="bg-[#15110d]">
      <div className={WRAP}>
        <Heading eyebrow="Our process" section={section} dark />
        <ol className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {section.items.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-3 border-t border-[#c49a6c80] pt-6">
              <Number index={i} />
              <h3 className="font-jakarta text-[19px] font-bold leading-[1.35] text-white">{step.title}</h3>
              <p className="font-inter text-[15px] leading-[1.6] text-[#a8998b]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function TechSection({ section }: { section: SectionOf<"tech"> }) {
  return (
    <section id="technology" className="bg-white">
      <div className={WRAP}>
        <Heading eyebrow="Technology stack" section={section} />
        {section.table && (
          <div className="overflow-hidden rounded-[22px] border border-[#e9e0d5]">
            <table className="w-full border-collapse text-left font-inter text-[15px] leading-[1.5] sm:text-[16px]">
              <thead className="bg-[#f3e9dd] font-jakarta text-[#1c1714]">
                <tr>
                  <th scope="col" className="px-5 py-4 font-bold sm:px-7">Technology</th>
                  <th scope="col" className="px-5 py-4 font-bold sm:px-7">Typical Use</th>
                </tr>
              </thead>
              <tbody>
                {section.table.map((row) => (
                  <tr key={row.name} className="border-t border-[#e9e0d5]">
                    <th scope="row" className="px-5 py-4 font-semibold text-[#1c1714] sm:px-7">{row.name}</th>
                    <td className="px-5 py-4 text-[#5e544c] sm:px-7">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {section.groups && (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-5">
            {section.groups.map((group) => (
              <li key={group.title} className="flex flex-col gap-4 rounded-[22px] border border-[#e6d3bd] bg-[#f3e9dd] p-6 sm:p-7">
                <h3 className={CARD_TITLE}>{group.title}</h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-full border border-[#e9e0d5] bg-white px-4 py-2 font-inter text-[14px] font-medium text-[#3d342e]">
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
        <Note lines={section.note} />
      </div>
    </section>
  );
}

function FinalCta({ section }: { section: SectionOf<"cta"> }) {
  const [primary, secondary] = section.ctas;
  return (
    <section className="bg-[#f3e9dd]">
      <div className={WRAP}>
        <Heading eyebrow="Get started" section={section} />
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="#contact"
            title={primary}
            className="inline-flex min-h-12 items-center justify-center gap-[10px] rounded-full bg-[#8e6339] px-7 py-[15px] font-jakarta text-[16px] font-semibold text-white transition-colors hover:bg-[#15110d]"
          >
            {primary} <span aria-hidden>→</span>
          </a>
          <a
            href="#contact"
            title={secondary}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#1c1714] px-7 py-[15px] font-jakarta text-[16px] font-semibold text-[#1c1714] transition-colors hover:bg-[#15110d] hover:text-white"
          >
            {secondary}
          </a>
        </div>
      </div>
    </section>
  );
}

function renderSection(section: ServicePageSection, category: ItServiceCategory): ReactNode {
  switch (section.kind) {
    case "intro":
      return (
        <section key="intro" className="bg-white">
          <div className={WRAP}>
            <Heading eyebrow={category.title} section={section} />
          </div>
        </section>
      );
    case "services":
      return <ServicesList key="services" section={section} category={category} />;
    case "types":
      return <CardGrid key="types" id="app-types" eyebrow="App types" section={section} background="bg-white" />;
    case "why":
      return <CardGrid key="why" id="why-mediovate" eyebrow="Why Mediovate" section={section} background="bg-[#faf6f0]" numbered />;
    case "engagement":
      return <CardGrid key="engagement" id="engagement" eyebrow="Engagement models" section={section} background="bg-[#f3e9dd]" />;
    case "process":
      return <ProcessSteps key="process" section={section} />;
    case "tech":
      return <TechSection key="tech" section={section} />;
    case "faq":
      return <FaqSection key="faq" faqs={section.items} heading={section} />;
    case "cta":
      return <FinalCta key="cta" section={section} />;
  }
}

/** Renders a category's document copy, section by section, in source order. */
export default function ServiceContentSections({
  sections,
  category,
}: {
  sections: ServicePageSection[];
  category: ItServiceCategory;
}) {
  return sections.map((section) => renderSection(section, category));
}
