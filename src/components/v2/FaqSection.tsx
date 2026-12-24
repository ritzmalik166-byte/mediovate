"use client";

import { imgLabel } from "@/lib/imgLabel";
import { useState } from "react";
import { FAQ_DATA } from "@/data/v2/homepage";
import Reveal from "./Reveal";
import { SectionEyebrow } from "./shared";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full bg-white py-[72px] lg:py-[120px]">
      <div className="mv-container flex flex-col items-start gap-[48px] lg:flex-row lg:gap-[48px] xl:gap-[80px]">
        {/* Left Column */}
        <Reveal className="w-full lg:sticky lg:top-28 lg:w-[340px] lg:shrink-0 xl:w-[400px]">
          <div className="flex flex-col items-start gap-[24px]">
            <SectionEyebrow label={FAQ_DATA.eyebrow} />

            <h2 className="font-display text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-[#0b1220] sm:text-[44px] lg:text-[52px] lg:tracking-[-1.3px]">
              <span>{FAQ_DATA.headingPrefix}</span>
              <span className="text-[#1a69fd]">{FAQ_DATA.headingAccent}</span>
            </h2>

            <p className="max-w-[380px] font-sans text-[16px] font-normal leading-[1.6] text-[#4a5568] sm:text-[17px]">
              {FAQ_DATA.description}
            </p>

            <a
              href={FAQ_DATA.cta.href}
              className="mv-btn group inline-flex items-center gap-[10px] rounded-[999px] bg-[#1a69fd] px-[28px] py-[17px] font-display text-[16px] font-semibold leading-[1.5] text-white whitespace-nowrap hover:bg-[#1556d6]"
            >
              <span>{FAQ_DATA.cta.label}</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </Reveal>

        {/* Accordion */}
        <div className="flex w-full flex-1 flex-col gap-[12px]">
          {FAQ_DATA.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Reveal key={item.question} delayMs={Math.min(idx * 35, 240)}>
                <div
                  className={`rounded-[18px] border px-[22px] py-[20px] transition-colors duration-250 sm:px-[28px] sm:py-[24px] ${
                    isOpen
                      ? "border-[#c9dcff] bg-[#f5f8fd]"
                      : "border-[#e3e8f2] bg-white hover:border-[#c9dcff]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-[17px] font-bold leading-[1.45] tracking-[-0.09px] text-[#0b1220] sm:text-[18px]">
                      {item.question}
                    </span>

                    <span
                      className={`flex size-[32px] shrink-0 items-center justify-center rounded-[999px] transition-colors duration-250 ${
                        isOpen
                          ? "bg-[#1a69fd]"
                          : "border border-[#e3e8f2] bg-white"
                      }`}
                    >
                      <img
                        src={isOpen ? FAQ_DATA.minusIcon : FAQ_DATA.plusIcon}
                        alt={imgLabel(isOpen ? FAQ_DATA.minusIcon : FAQ_DATA.plusIcon)} title={imgLabel(isOpen ? FAQ_DATA.minusIcon : FAQ_DATA.plusIcon)}
                        width={16}
                        height={16}
                        className="size-[16px] object-contain"
                      />
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[620px] pt-[14px] font-sans text-[15px] font-normal leading-[1.65] text-[#4a5568]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
