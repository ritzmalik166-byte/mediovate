"use client";

import { imgLabel } from "@/lib/imgLabel";
import { useState } from "react";
import { TECH_STACK_DATA } from "@/data/v2/homepage";
import Reveal from "./Reveal";
import { OutlineArrowButton, SectionEyebrow } from "./shared";

export default function TechStackSection() {
  const [activeId, setActiveId] = useState(TECH_STACK_DATA.tabs[0].id);
  const currentTab =
    TECH_STACK_DATA.tabs.find((t) => t.id === activeId) ??
    TECH_STACK_DATA.tabs[0];

  return (
    <section
      id="tech-stack"
      className="w-full bg-[#f5f8fd] py-[72px] lg:py-[120px]"
    >
      <div className="mv-container flex flex-col gap-[48px] lg:gap-[64px]">
        {/* Header Row */}
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-[28px] lg:flex-row lg:items-end">
            <div className="flex max-w-[700px] flex-col items-start gap-[20px]">
              <SectionEyebrow label={TECH_STACK_DATA.eyebrow} />
              <h2 className="font-display text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-[#0b1220] sm:text-[44px] lg:text-[52px] lg:tracking-[-1.3px]">
                <span>{TECH_STACK_DATA.headingPrefix}</span>
                <span className="text-[#1a69fd]">
                  {TECH_STACK_DATA.headingAccent}
                </span>
              </h2>
            </div>

            <div className="flex max-w-[440px] flex-col items-start gap-[24px]">
              <p className="font-sans text-[16px] font-normal leading-[1.6] text-[#4a5568] sm:text-[17px]">
                {TECH_STACK_DATA.description}
              </p>
              <OutlineArrowButton href={TECH_STACK_DATA.headerCta.href}>
                {TECH_STACK_DATA.headerCta.label}
              </OutlineArrowButton>
            </div>
          </div>
        </Reveal>

        {/* Tabs and Panel */}
        <Reveal delayMs={80}>
          <div className="flex flex-col items-start gap-[24px] lg:flex-row lg:items-stretch">
            {/* Left Category Tabs */}
            <div
              role="tablist"
              aria-label="Technology categories"
              className="flex w-full shrink-0 flex-row gap-[6px] overflow-x-auto rounded-[22px] border border-[#e3e8f2] bg-white p-[10px] lg:w-[300px] lg:flex-col"
            >
              {TECH_STACK_DATA.tabs.map((tab) => {
                const isActive = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(tab.id)}
                    className={`flex shrink-0 items-center justify-between gap-3 rounded-[14px] px-[16px] py-[12px] text-left transition-colors duration-200 lg:w-full lg:py-[14px] ${
                      isActive
                        ? "bg-[#050b1a] text-white"
                        : "text-[#4a5568] hover:bg-[#f5f8fd] hover:text-[#0b1220]"
                    }`}
                  >
                    <span
                      className={`font-sans text-[15px] leading-[1.5] whitespace-nowrap ${
                        isActive ? "font-semibold" : "font-medium"
                      }`}
                    >
                      {tab.label}
                    </span>
                    <span
                      className={`rounded-[999px] px-[9px] py-[2px] font-sans text-[12px] font-semibold leading-[1.5] ${
                        isActive
                          ? "bg-[#1a69fd] text-[#050b1a]"
                          : "bg-[#e8f0ff] text-[#1556d6]"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Panel */}
            <div
              role="tabpanel"
              className="flex flex-1 flex-col gap-[24px] rounded-[22px] border border-[#e3e8f2] bg-white p-[24px] sm:p-[32px] lg:p-[36px]"
            >
              <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
                <h3 className="font-display text-[22px] font-bold leading-[1.4] tracking-[-0.36px] text-[#0b1220] sm:text-[24px]">
                  {currentTab.label}
                </h3>
                <p className="font-sans text-[14px] font-normal leading-[1.5] text-[#6b7689]">
                  {currentTab.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-start gap-[16px]">
                {currentTab.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="mv-card-lift flex w-[calc(50%-8px)] flex-col items-center gap-[14px] rounded-[18px] border border-[#e3e8f2] bg-[#f5f8fd] px-[16px] py-[24px] sm:w-[148px]"
                  >
                    <div className="size-[44px] shrink-0">
                      <img
                        src={tech.icon}
                        alt={tech.name} title={tech.name}
                        width={44}
                        height={44}
                        className="block size-full object-contain"
                      />
                    </div>
                    <p className="font-sans text-[14px] font-semibold leading-[1.5] text-[#0b1220] text-center whitespace-nowrap">
                      {tech.name}
                    </p>
                  </div>
                ))}
              </div>

              {/* Also in our stack */}
              <div className="mt-auto flex flex-wrap items-center gap-[10px] border-t border-[#e3e8f2] pt-[20px]">
                <span className="font-sans text-[13px] font-medium leading-[1.5] text-[#6b7689] whitespace-nowrap">
                  {TECH_STACK_DATA.alsoInStackLabel}
                </span>
                {TECH_STACK_DATA.alsoInStack.map((chip) => (
                  <span
                    key={chip.name}
                    className="inline-flex items-center gap-[8px] rounded-[999px] border border-[#e3e8f2] bg-[#f5f8fd] py-[7px] pl-[9px] pr-[12px] font-sans text-[13px] font-medium leading-[1.5] text-[#0b1220] whitespace-nowrap transition-colors hover:border-[#c9dcff] hover:bg-[#e8f0ff]"
                  >
                    <img
                      src={chip.icon}
                      alt={imgLabel(chip.icon)} title={imgLabel(chip.icon)}
                      width={16}
                      height={16}
                      className="size-[16px] shrink-0 object-contain"
                    />
                    <span>{chip.name}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
