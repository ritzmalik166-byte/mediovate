"use client";

import { imgLabel } from "@/lib/imgLabel";
import Image from "next/image";
import { useMemo, useState } from "react";
import { PORTFOLIO_DATA, type PortfolioCategory } from "@/data/v2/homepage";
import Reveal from "./Reveal";
import { OutlineArrowButton, SectionEyebrow } from "./shared";

export default function PortfolioSection() {
  const [activeTab, setActiveTab] = useState<PortfolioCategory>(
    PORTFOLIO_DATA.tabs[0],
  );

  const visibleProjects = useMemo(() => {
    if (activeTab === "All projects") return PORTFOLIO_DATA.projects;
    return PORTFOLIO_DATA.projects.filter(
      (project) => project.category === activeTab,
    );
  }, [activeTab]);

  const { midPageBanner } = PORTFOLIO_DATA;

  return (
    <section
      id="portfolio"
      className="w-full bg-[#f5f8fd] py-[72px] lg:py-[120px]"
    >
      <div className="mv-container flex flex-col gap-[48px] lg:gap-[64px]">
        {/* Header Row */}
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-[28px] lg:flex-row lg:items-end">
            <div className="flex max-w-[600px] flex-col items-start gap-[20px]">
              <SectionEyebrow label={PORTFOLIO_DATA.eyebrow} />
              <h2 className="font-display text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-[#0b1220] sm:text-[44px] lg:text-[52px] lg:tracking-[-1.3px]">
                <span>{PORTFOLIO_DATA.headingPrefix}</span>
                <span className="text-[#1a69fd]">
                  {PORTFOLIO_DATA.headingAccent}
                </span>
                <span>{PORTFOLIO_DATA.headingSuffix}</span>
              </h2>
              <p className="max-w-[520px] font-sans text-[16px] font-normal leading-[1.6] text-[#4a5568] sm:text-[17px]">
                {PORTFOLIO_DATA.description}
              </p>
            </div>

            {/* Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-[6px] rounded-[999px] border border-[#e3e8f2] bg-white p-[6px]"
            >
              {PORTFOLIO_DATA.tabs.map((tab) => {
                const isSelected = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-[999px] px-[16px] py-[10px] font-sans text-[13px] font-medium leading-[1.5] whitespace-nowrap transition-all duration-200 sm:px-[18px] sm:py-[11px] sm:text-[14px] ${
                      isSelected
                        ? "bg-[#050b1a] text-white shadow-xs"
                        : "text-[#4a5568] hover:bg-[#f5f8fd] hover:text-[#0b1220]"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-[24px] md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <Reveal key={project.id} delayMs={index * 70}>
              <article className="mv-card-lift group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#e3e8f2] bg-white">
                <div className="relative aspect-[16/10] w-full overflow-hidden p-[20px]">
                  <Image
                    src={project.image}
                    alt={project.title} title={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 384px"
                    className="object-cover object-[center_20%] transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />
                  <span className="relative z-10 inline-flex rounded-[999px] bg-white px-[12px] py-[6px] font-sans text-[12px] font-semibold leading-[1.5] text-[#0b1220]">
                    {project.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-[16px] p-[24px] lg:p-[28px]">
                  <h3 className="font-display text-[22px] font-bold leading-[1.4] tracking-[-0.33px] text-[#0b1220]">
                    {project.title}
                  </h3>

                  <p className="font-sans text-[15px] font-normal leading-[1.58] text-[#4a5568]">
                    {project.description}
                  </p>

                  <div className="grid grid-cols-2 gap-[10px]">
                    {project.results.map((res, rIdx) => (
                      <div
                        key={rIdx}
                        className="flex flex-col gap-[2px] rounded-[14px] bg-[#e8f0ff] px-[14px] py-[12px]"
                      >
                        <p className="font-display text-[22px] font-bold leading-[1.4] tracking-[-0.22px] text-[#1556d6]">
                          {res.value}
                        </p>
                        <p className="font-sans text-[12px] font-normal leading-[1.5] text-[#4a5568]">
                          {res.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-[6px]">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-[999px] border border-[#e3e8f2] px-[10px] py-[5px] font-sans text-[12px] font-medium leading-[1.5] text-[#4a5568]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto h-px w-full bg-[#e3e8f2]" />

                  <a
                    href={project.href}
                    className="inline-flex items-center gap-[8px] font-display text-[15px] font-semibold leading-[1.5] text-[#1556d6] transition-colors hover:text-[#0b1220]"
                  >
                    <span>{PORTFOLIO_DATA.cardCtaLabel}</span>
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

        {/* Section CTA */}
        <Reveal>
          <div className="flex justify-center">
            <OutlineArrowButton href={PORTFOLIO_DATA.sectionCta.href}>
              {PORTFOLIO_DATA.sectionCta.label}
            </OutlineArrowButton>
          </div>
        </Reveal>

        {/* Mid-page CTA Banner */}
        <Reveal delayMs={80}>
          <div className="mv-card-lift-dark relative flex flex-col items-start justify-between gap-[28px] overflow-hidden rounded-[32px] bg-gradient-to-r from-[#1556d6] to-[#3d8bff] px-[28px] py-[36px] sm:px-[44px] sm:py-[44px] lg:flex-row lg:items-center lg:gap-[40px] lg:px-[64px] lg:py-[56px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[-110px] top-[-154.85px] flex size-[360px] items-center justify-center sm:size-[426.981px] xl:left-[860px] xl:right-auto"
            >
              <div className="size-[300px] -rotate-12 sm:size-[360px]">
                <img
                  src={midPageBanner.largeStarMotif}
                  alt={imgLabel(midPageBanner.largeStarMotif)} title={imgLabel(midPageBanner.largeStarMotif)}
                  className="block size-full object-contain"
                />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[210px] top-[150px] hidden size-[120px] md:block xl:left-[740px] xl:right-auto"
            >
              <img
                src={midPageBanner.smallStarMotif}
                alt={imgLabel(midPageBanner.smallStarMotif)} title={imgLabel(midPageBanner.smallStarMotif)}
                className="block size-full object-contain"
              />
            </div>

            <div className="relative z-10 flex flex-1 flex-col gap-[12px]">
              <h3 className="font-display text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[38px] lg:text-[44px] lg:tracking-[-1.1px]">
                {midPageBanner.heading}
              </h3>
              <p className="max-w-[560px] font-sans text-[16px] font-normal leading-[1.58] text-[#eaf1ff] sm:text-[18px]">
                {midPageBanner.description}
              </p>
            </div>

            <a
              href={midPageBanner.ctaHref}
              className="mv-btn group relative z-10 inline-flex shrink-0 items-center gap-[10px] rounded-[999px] bg-[#050b1a] px-[28px] py-[17px] font-display text-[16px] font-semibold leading-[1.5] text-white whitespace-nowrap hover:bg-[#0b1530]"
            >
              <span>{midPageBanner.ctaLabel}</span>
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
