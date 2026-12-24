"use client";

import { imgLabel } from "@/lib/imgLabel";
import { useState } from "react";
import { TESTIMONIALS_DATA } from "@/data/v2/homepage";
import Reveal from "./Reveal";
import { FigmaIconBox, SectionEyebrow } from "./shared";

export default function TestimonialsSection() {
  const [activeDot, setActiveDot] = useState(0);
  const { slides, totalDots, ratingBadge } = TESTIMONIALS_DATA;
  const slide = slides[activeDot % slides.length] ?? slides[0];

  const handlePrev = () => {
    setActiveDot((prev) => (prev - 1 + totalDots) % totalDots);
  };

  const handleNext = () => {
    setActiveDot((prev) => (prev + 1) % totalDots);
  };

  return (
    <section
      id="testimonials"
      className="w-full bg-[#f5f8fd] py-[72px] lg:py-[120px]"
    >
      <div className="mv-container flex flex-col gap-[48px] lg:gap-[64px]">
        {/* Header Row */}
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-[24px] lg:flex-row lg:items-end">
            <div className="flex max-w-[620px] flex-col items-start gap-[20px]">
              <SectionEyebrow label={TESTIMONIALS_DATA.eyebrow} />
              <h2 className="font-display text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-[#0b1220] sm:text-[44px] lg:text-[52px] lg:tracking-[-1.3px]">
                <span>{TESTIMONIALS_DATA.headingPrefix}</span>
                <span className="text-[#1a69fd]">
                  {TESTIMONIALS_DATA.headingAccent}
                </span>
                <span>{TESTIMONIALS_DATA.headingSuffix}</span>
              </h2>
              <p className="max-w-[520px] font-sans text-[16px] font-normal leading-[1.6] text-[#4a5568] sm:text-[17px]">
                {TESTIMONIALS_DATA.description}
              </p>
            </div>

            {/* Rating Badge */}
            <div className="flex shrink-0 items-center gap-[14px] rounded-[18px] border border-[#e3e8f2] bg-white px-[20px] py-[14px]">
              <img
                src={ratingBadge.starsIcon}
                alt="5 out of 5 stars" title="5 out of 5 stars"
                width={92}
                height={16}
                className="h-[16px] w-[92px] shrink-0 object-contain"
              />
              <div className="flex flex-col gap-[2px] leading-[1.5]">
                <p className="font-display text-[20px] font-bold tracking-[-0.2px] text-[#0b1220]">
                  {ratingBadge.rating}
                </p>
                <p className="font-sans text-[12px] font-normal text-[#6b7689]">
                  {ratingBadge.source}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Slider Grid */}
        <Reveal delayMs={80}>
          <div className="flex flex-col gap-[24px] lg:flex-row lg:items-stretch">
            {/* Featured Quote Card */}
            <article className="mv-card-lift-dark relative flex w-full flex-col gap-[28px] overflow-hidden rounded-[28px] bg-[#050b1a] p-[28px] sm:p-[36px] lg:w-[56%] lg:shrink-0 lg:p-[40px] xl:w-[720px] xl:p-[48px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[480px] top-[-80px] size-[300px]"
              >
                <img
                  src={TESTIMONIALS_DATA.featuredStarMotif}
                  alt={imgLabel(TESTIMONIALS_DATA.featuredStarMotif)} title={imgLabel(TESTIMONIALS_DATA.featuredStarMotif)}
                  className="block size-full object-contain"
                />
              </div>

              <p
                aria-hidden="true"
                className="relative z-10 font-display text-[72px] font-bold leading-[0.7] text-[#1a69fd] lg:text-[96px]"
              >
                “
              </p>

              <p className="relative z-10 max-w-[620px] font-display text-[20px] font-medium leading-[1.45] tracking-[-0.26px] text-white sm:text-[23px] lg:text-[26px]">
                {slide.featured.quote}
              </p>

              <div className="relative z-10 mt-auto flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                <div className="flex items-center gap-[16px]">
                  <div className="flex size-[56px] shrink-0 items-center justify-center rounded-[999px] bg-[#1a69fd]">
                    <FigmaIconBox
                      src={TESTIMONIALS_DATA.userIcon}
                      boxSizeClass="size-[24px]"
                      insetClass="inset-[12.5%_20.83%]"
                    />
                  </div>
                  <div className="flex flex-col gap-[3px] leading-[1.5]">
                    <p className="font-display text-[17px] font-bold text-white">
                      {slide.featured.name}
                    </p>
                    <p className="font-sans text-[14px] font-normal text-[#9aa6bd]">
                      {slide.featured.meta}
                    </p>
                  </div>
                </div>

                <a
                  href={TESTIMONIALS_DATA.watchVideoHref}
                  className="mv-btn inline-flex shrink-0 items-center gap-[10px] rounded-[999px] border border-[#ffffff40] py-[10px] pl-[10px] pr-[16px] text-white hover:border-white hover:bg-white/10"
                >
                  <span className="flex size-[30px] items-center justify-center rounded-[999px] bg-[#1a69fd]">
                    <img
                      src={TESTIMONIALS_DATA.playIcon}
                      alt={imgLabel(TESTIMONIALS_DATA.playIcon)} title={imgLabel(TESTIMONIALS_DATA.playIcon)}
                      width={14}
                      height={14}
                      className="size-[14px] object-contain"
                    />
                  </span>
                  <span className="font-sans text-[13px] font-semibold leading-[1.5] whitespace-nowrap">
                    {TESTIMONIALS_DATA.watchVideoLabel}
                  </span>
                </a>
              </div>
            </article>

            {/* Right Side Quotes */}
            <div className="flex flex-1 flex-col gap-[24px]">
              {slide.side.map((quoteItem, idx) => (
                <article
                  key={idx}
                  className="mv-card-lift flex flex-1 flex-col justify-between gap-[18px] rounded-[24px] border border-[#e3e8f2] bg-white p-[28px] lg:p-[32px]"
                >
                  <img
                    src={TESTIMONIALS_DATA.sideStarsIcon}
                    alt="5 out of 5 stars" title="5 out of 5 stars"
                    width={82}
                    height={14}
                    className="h-[14px] w-[82px] shrink-0 object-contain"
                  />

                  <p className="font-display text-[16px] font-medium leading-[1.5] tracking-[-0.085px] text-[#0b1220] sm:text-[17px]">
                    {quoteItem.quote}
                  </p>

                  <div className="flex items-center gap-[12px]">
                    <span className="size-[40px] shrink-0 rounded-[999px] bg-[#e8f0ff]" />
                    <div className="flex flex-col gap-[2px] leading-[1.5]">
                      <p className="font-sans text-[14px] font-semibold text-[#0b1220]">
                        {quoteItem.name}
                      </p>
                      <p className="font-sans text-[12px] font-normal text-[#6b7689]">
                        {quoteItem.meta}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Slider Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex items-center gap-[8px]"
            role="tablist"
            aria-label="Testimonial slides"
          >
            {Array.from({ length: totalDots }, (_, idx) => {
              const isActive = activeDot === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show testimonial group ${idx + 1}`}
                  onClick={() => setActiveDot(idx)}
                  className={`h-[8px] rounded-[99px] transition-all duration-300 ${
                    isActive
                      ? "w-[28px] bg-[#1a69fd]"
                      : "w-[8px] bg-[#cbd5e6] hover:bg-[#9aa6bd]"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-[12px]">
            <a
              href={TESTIMONIALS_DATA.readMoreHref}
              className="group mr-1 inline-flex items-center gap-[8px] font-display text-[15px] font-semibold leading-[1.5] text-[#1556d6] whitespace-nowrap hover:text-[#0b1220]"
            >
              <span>{TESTIMONIALS_DATA.readMoreLabel}</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonials"
              className="mv-btn flex size-[46px] items-center justify-center rounded-[999px] border border-[#e3e8f2] bg-white hover:border-[#1a69fd]"
            >
              <img
                src={TESTIMONIALS_DATA.prevIcon}
                alt={imgLabel(TESTIMONIALS_DATA.prevIcon)} title={imgLabel(TESTIMONIALS_DATA.prevIcon)}
                width={18}
                height={18}
                className="size-[18px] object-contain"
              />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonials"
              className="mv-btn flex size-[46px] items-center justify-center rounded-[999px] bg-[#050b1a] hover:bg-[#1a69fd]"
            >
              <img
                src={TESTIMONIALS_DATA.nextIcon}
                alt={imgLabel(TESTIMONIALS_DATA.nextIcon)} title={imgLabel(TESTIMONIALS_DATA.nextIcon)}
                width={18}
                height={18}
                className="size-[18px] object-contain"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
