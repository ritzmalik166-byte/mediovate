import { imgLabel } from "@/lib/imgLabel";
import Image from "next/image";
import { SERVICES_DATA } from "@/data/v2/homepage";
import Reveal from "./Reveal";
import { FigmaIconBox, OutlineArrowButton, SectionEyebrow } from "./shared";

export default function ServicesOverviewSection() {
  const { featured, standard, specialistCallout } = SERVICES_DATA;

  return (
    <section
      id="services"
      className="w-full bg-white py-[72px] lg:py-[120px]"
    >
      <div className="mv-container flex flex-col gap-[48px] lg:gap-[64px]">
        {/* Header Row */}
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-[28px] lg:flex-row lg:items-end">
            <div className="flex max-w-[620px] flex-col items-start gap-[20px]">
              <SectionEyebrow label={SERVICES_DATA.eyebrow} />
              <h2 className="font-display text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-[#0b1220] sm:text-[44px] lg:text-[52px] lg:tracking-[-1.3px]">
                <span>{SERVICES_DATA.headingPrefix}</span>
                <span className="text-[#1a69fd]">
                  {SERVICES_DATA.headingAccent}
                </span>
                <span>{SERVICES_DATA.headingSuffix}</span>
              </h2>
            </div>

            <div className="flex max-w-[440px] flex-col items-start gap-[24px]">
              <p className="font-sans text-[16px] font-normal leading-[1.6] text-[#4a5568] sm:text-[17px]">
                {SERVICES_DATA.description}
              </p>
              <OutlineArrowButton href={SERVICES_DATA.headerCta.href}>
                {SERVICES_DATA.headerCta.label}
              </OutlineArrowButton>
            </div>
          </div>
        </Reveal>

        {/* Service Cards */}
        <div className="flex flex-col gap-[20px]">
          {/* Row 1: 2 Large Split Cards */}
          <div className="grid grid-cols-1 gap-[20px] lg:grid-cols-2">
            {featured.map((service, index) => {
              const isDark = service.variant === "dark";
              return (
                <Reveal key={service.number} delayMs={index * 80}>
                  <article
                    className={`group flex h-full flex-col overflow-hidden rounded-[24px] sm:flex-row lg:min-h-[490px] ${
                      isDark
                        ? "mv-card-lift-dark bg-[#050b1a]"
                        : "mv-card-lift border border-[#c9dcff] bg-[#e8f0ff]"
                    }`}
                  >
                    <div className="flex flex-1 flex-col gap-[18px] p-[28px] lg:p-[36px]">
                      <div className="flex items-center justify-between">
                        <div
                          className={`rounded-[16px] p-[14px] ${
                            isDark
                              ? "bg-[#1a69fd]"
                              : "border border-[#c9dcff] bg-white"
                          }`}
                        >
                          <FigmaIconBox
                            src={service.icon}
                            boxSizeClass="size-[26px]"
                            insetClass={
                              isDark ? "inset-[8.33%_25%]" : undefined
                            }
                          />
                        </div>
                        <span
                          className={`font-display text-[15px] font-semibold leading-[1.5] ${
                            isDark ? "text-[#7fb0ff]" : "text-[#1a69fd]"
                          }`}
                        >
                          {service.number}
                        </span>
                      </div>

                      <h3
                        className={`font-display text-[26px] font-bold leading-[1.25] tracking-[-0.6px] lg:text-[30px] lg:leading-[1.5] ${
                          isDark ? "text-white" : "text-[#0b1220]"
                        }`}
                      >
                        {service.title}
                      </h3>

                      <p
                        className={`font-sans text-[15px] font-normal leading-[1.6] ${
                          isDark ? "text-[#9aa6bd]" : "text-[#4a5568]"
                        }`}
                      >
                        {service.description}
                      </p>

                      <div className="flex flex-wrap gap-[8px]">
                        {service.chips.map((chip) => (
                          <span
                            key={chip}
                            className={`rounded-[999px] border px-[14px] py-[7px] font-sans text-[13px] font-medium leading-[1.5] whitespace-nowrap ${
                              isDark
                                ? "border-[#ffffff1f] bg-[#ffffff0f] text-[#dce3ef]"
                                : "border-[#e3e8f2] bg-white text-[#4a5568]"
                            }`}
                          >
                            {chip}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto pt-2">
                        <a
                          href={service.href}
                          className={`inline-flex items-center gap-[8px] font-display text-[15px] font-semibold leading-[1.5] transition-colors ${
                            isDark
                              ? "text-[#7fb0ff] hover:text-white"
                              : "text-[#1556d6] hover:text-[#0b1220]"
                          }`}
                        >
                          <span>{service.linkLabel}</span>
                          <span
                            aria-hidden="true"
                            className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                          >
                            →
                          </span>
                        </a>
                      </div>
                    </div>

                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden sm:aspect-auto sm:h-auto sm:w-[210px] lg:w-[200px] xl:w-[250px]">
                      <Image
                        src={service.image}
                        alt={service.title} title={service.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 250px"
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Row 2: 3 Standard Cards */}
          <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
            {standard.map((service, index) => (
              <Reveal key={service.number} delayMs={index * 70}>
                <article className="mv-card-lift group flex h-full flex-col gap-[18px] rounded-[24px] border border-[#e3e8f2] bg-[#f5f8fd] p-[28px] lg:min-h-[493px] lg:p-[32px]">
                  <div className="flex items-center justify-between">
                    <div className="rounded-[16px] border border-[#e3e8f2] bg-white p-[14px]">
                      <FigmaIconBox
                        src={service.icon}
                        boxSizeClass="size-[26px]"
                        insetClass="inset-[8.33%]"
                      />
                    </div>
                    <span className="font-display text-[15px] font-semibold leading-[1.5] text-[#1a69fd]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-display text-[22px] font-bold leading-[1.35] tracking-[-0.48px] text-[#0b1220] lg:text-[24px] lg:leading-[1.5]">
                    {service.title}
                  </h3>

                  <p className="font-sans text-[15px] font-normal leading-[1.6] text-[#4a5568]">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-[8px]">
                    {service.chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-[999px] border border-[#e3e8f2] bg-white px-[14px] py-[7px] font-sans text-[13px] font-medium leading-[1.5] text-[#4a5568] whitespace-nowrap"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-2">
                    <a
                      href={service.href}
                      className="inline-flex items-center gap-[8px] font-display text-[15px] font-semibold leading-[1.5] text-[#1556d6] transition-colors hover:text-[#0b1220]"
                    >
                      <span>{service.linkLabel}</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Specialist Callout */}
        <Reveal delayMs={100}>
          <div className="mv-card-lift-dark relative flex flex-col items-start gap-[24px] overflow-hidden rounded-[24px] bg-[#050b1a] px-[28px] py-[28px] lg:flex-row lg:items-center lg:gap-[28px] lg:px-[32px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[860px] top-[-60px] size-[220px]"
            >
              <img
                src={specialistCallout.starMotif}
                alt={imgLabel(specialistCallout.starMotif)} title={imgLabel(specialistCallout.starMotif)}
                className="block size-full object-contain"
              />
            </div>

            <div className="relative z-10 shrink-0 rounded-[16px] bg-[#1a69fd] p-[16px]">
              <FigmaIconBox
                src={specialistCallout.icon}
                boxSizeClass="size-[28px]"
                insetClass="inset-[8.33%_16.67%]"
              />
            </div>

            <div className="relative z-10 flex flex-1 flex-col gap-[6px]">
              <h3 className="font-display text-[22px] font-bold leading-[1.35] tracking-[-0.48px] text-white lg:text-[24px] lg:leading-[1.5]">
                {specialistCallout.title}
              </h3>
              <p className="max-w-[640px] font-sans text-[15px] font-normal leading-[1.55] text-[#9aa6bd]">
                {specialistCallout.description}
              </p>
            </div>

            <a
              href={specialistCallout.ctaHref}
              className="mv-btn group relative z-10 inline-flex shrink-0 items-center gap-[10px] rounded-[999px] bg-[#1a69fd] px-[26px] py-[16px] font-display text-[15px] font-semibold leading-[1.5] text-[#050b1a] whitespace-nowrap hover:bg-[#3d8bff] lg:px-[28px] lg:py-[17px] lg:text-[16px]"
            >
              <span>{specialistCallout.ctaLabel}</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
