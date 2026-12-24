"use client";

import { imgLabel } from "@/lib/imgLabel";
import Image from "next/image";
import { useState } from "react";
import AccentTitle from "@/components/it-solutions/AccentTitle";
import { approvedReviews, testimonials } from "@/data/itLanding";

const ASSETS = "/assets/it-solutions/testimonials";

type Testimonial = {
  id: string;
  /** Quote text shown when this testimonial is in the featured position. */
  featuredQuote: string;
  /** Quote text shown when this testimonial is in the side column. */
  sideQuote: string;
  name: string;
  featuredMeta: string;
  sideMeta: string;
};

/* Only genuine, approved client reviews are shown (see approvedReviews in
   src/data/itLanding.ts). With none yet, the section shows its intro only. */
const TESTIMONIALS: Testimonial[] = approvedReviews.map((review, index) => ({
  id: String(index),
  featuredQuote: review.quote,
  sideQuote: review.quote,
  name: review.name,
  featuredMeta: review.company,
  sideMeta: review.company,
}));

const SIDE_COUNT = 2;

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-[10px]">
      <span className="relative block size-3 shrink-0" aria-hidden>
        <Image
          src={`${ASSETS}/eyebrow-star.svg`}
          alt={imgLabel(`${ASSETS}/eyebrow-star.svg`)} title={imgLabel(`${ASSETS}/eyebrow-star.svg`)}
          width={11.4127}
          height={10.8541}
          className="absolute left-[0.29px] top-0 max-w-none"
        />
      </span>
      <p className="font-inter text-[13px] font-semibold uppercase leading-[1.5] tracking-[1.56px] text-[#8e6339]">
        {children}
      </p>
    </div>
  );
}

function FeaturedQuote({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="relative flex flex-col items-start gap-6 overflow-hidden rounded-[28px] bg-[#15110d] p-7 sm:p-10 xl:gap-7 xl:p-12">
      <Image
        src={`${ASSETS}/star-motif.svg`}
        alt={imgLabel(`${ASSETS}/star-motif.svg`)} title={imgLabel(`${ASSETS}/star-motif.svg`)}
        aria-hidden
        width={249.915}
        height={238.863}
        className="pointer-events-none absolute right-[-35px] top-[-61px] max-w-none"
      />
      <p
        className="relative font-instrument text-[88px] italic leading-[0.6] text-[#c49a6c] xl:text-[120px]"
        aria-hidden
      >
        “
      </p>
      <blockquote className="relative max-w-[620px] font-jakarta text-[19px] font-medium leading-[1.45] tracking-[-0.26px] text-white sm:text-[22px] xl:text-[26px]">
        <p>{testimonial.featuredQuote}</p>
      </blockquote>
      <figcaption className="relative flex w-full flex-wrap items-center gap-4">
        <div className="flex min-w-0 flex-1 basis-[240px] items-center gap-4">
          <span
            className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#c49a6c]"
            aria-hidden
          >
            <span className="relative block size-6 overflow-hidden">
              <Image
                src={`${ASSETS}/icon-user.svg`}
                alt={imgLabel(`${ASSETS}/icon-user.svg`)} title={imgLabel(`${ASSETS}/icon-user.svg`)}
                width={16}
                height={20}
                className="absolute left-1 top-0.5 max-w-none"
              />
            </span>
          </span>
          <div className="flex min-w-0 flex-col gap-[3px] leading-[1.5]">
            <p className="font-jakarta text-[17px] font-bold text-white">
              {testimonial.name}
            </p>
            <p className="font-inter text-[14px] text-[#a8998b]">
              {testimonial.featuredMeta}
            </p>
          </div>
        </div>
        <a
          href="#testimonials"
          title="Watch client testimonials"
          className="inline-flex min-h-11 shrink-0 items-center gap-[10px] rounded-full border border-[#ffffff40] py-[10px] pl-[10px] pr-4 transition-colors hover:border-[#c49a6c] hover:bg-[#ffffff0f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c49a6c]"
        >
          <span
            className="flex size-[30px] items-center justify-center rounded-full bg-[#c49a6c]"
            aria-hidden
          >
            <Image
              src={`${ASSETS}/icon-play.svg`}
              alt={imgLabel(`${ASSETS}/icon-play.svg`)} title={imgLabel(`${ASSETS}/icon-play.svg`)}
              width={14}
              height={14}
            />
          </span>
          <span className="font-inter text-[13px] font-semibold leading-[1.5] text-white">
            Watch video review
          </span>
        </a>
      </figcaption>
    </figure>
  );
}

function SideQuote({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex flex-1 flex-col items-start gap-[18px] rounded-[24px] border border-[#e9e0d5] bg-white p-6 sm:p-8">
      <Image
        src={`${ASSETS}/quote-stars.svg`}
        alt="5 out of 5 stars" title="5 out of 5 stars"
        width={82}
        height={14}
        className="shrink-0"
      />
      <blockquote className="max-w-[390px] font-jakarta text-[16px] font-medium leading-[1.5] tracking-[-0.085px] text-[#1c1714] xl:text-[17px]">
        <p>{testimonial.sideQuote}</p>
      </blockquote>
      <figcaption className="flex items-center gap-3">
        <span
          className="block size-10 shrink-0 rounded-full bg-[#f3e9dd]"
          aria-hidden
        />
        <div className="flex flex-col gap-0.5 font-inter leading-[1.5]">
          <p className="text-[14px] font-semibold text-[#1c1714]">
            {testimonial.name}
          </p>
          <p className="text-[12px] text-[#8a7e73]">{testimonial.sideMeta}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const total = TESTIMONIALS.length;

  const goTo = (index: number) => setActive((index + total) % total);

  const featured = TESTIMONIALS[active];
  const side = Array.from(
    { length: SIDE_COUNT },
    (_, offset) => TESTIMONIALS[(active + offset + 1) % total],
  );

  return (
    <section id="testimonials" className="bg-[#faf6f0]">
      <div className="its-container">
        <div className="flex flex-col gap-10 py-16 md:gap-12 md:py-20 xl:gap-16 xl:py-[120px]">
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
            <div className="flex max-w-[620px] flex-col items-start gap-5">
              <Eyebrow>{testimonials.label}</Eyebrow>
              <h2 className="font-jakarta text-[34px] font-bold leading-[1.08] tracking-[-1.3px] text-[#1c1714] md:text-[44px] xl:text-[52px]">
                <AccentTitle title={testimonials.title} accent="Working With Mediovate" className="font-instrument text-[40px] font-normal italic text-[#8e6339] md:text-[52px] xl:text-[62px]" />
              </h2>
              {testimonials.intro.map((paragraph) => (
                <p key={paragraph} className="max-w-[620px] font-inter text-[16px] leading-[1.6] text-[#5e544c] xl:text-[17px]">
                  {paragraph}
                </p>
              ))}
            </div>

            {total > 0 && (
            <div className="flex shrink-0 items-center gap-[14px] rounded-[18px] border border-[#e9e0d5] bg-white px-5 py-[14px]">
              <Image
                src={`${ASSETS}/rating-stars.svg`}
                alt="5 out of 5 stars" title="5 out of 5 stars"
                width={92}
                height={16}
                className="shrink-0"
              />
              <div className="flex flex-col gap-0.5 leading-[1.5]">
                <p className="font-jakarta text-[20px] font-bold tracking-[-0.2px] text-[#1c1714]">
                  [Rating]
                </p>
                <p className="font-inter text-[12px] text-[#8a7e73]">
                  [Clutch or GoodFirms rating]
                </p>
              </div>
            </div>
            )}
          </div>

          {total > 0 && (
          <>
          <div
            id="testimonials-slider"
            role="group"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
          >
            <div
              role="group"
              aria-roledescription="slide"
              aria-label={`Slide ${active + 1} of ${total}`}
              aria-live="polite"
              className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,720fr)_minmax(0,456fr)] xl:gap-6"
            >
              <FeaturedQuote key={featured.id} testimonial={featured} />
              <div className="flex flex-col gap-5 md:flex-row lg:flex-col xl:gap-6">
                {side.map((testimonial) => (
                  <SideQuote key={testimonial.id} testimonial={testimonial} />
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="-ml-1 flex items-center">
              {TESTIMONIALS.map((testimonial, index) => {
                const isActive = index === active;
                return (
                  <button
                    key={testimonial.id}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Go to testimonial ${index + 1} of ${total}`}
                    aria-current={isActive ? "true" : undefined}
                    aria-controls="testimonials-slider"
                    className="group flex h-11 items-center px-1 focus-visible:outline-2 focus-visible:outline-offset-[-8px] focus-visible:outline-[#8e6339]"
                  >
                    <span
                      className={`block h-2 rounded-[99px] transition-[width,background-color] duration-300 ${
                        isActive
                          ? "w-7 bg-[#8e6339]"
                          : "w-2 bg-[#d9ccbe] group-hover:bg-[#c49a6c]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a title="Read more client stories"
                href="#portfolio"
                className="mr-auto inline-flex min-h-11 items-center gap-2 font-jakarta text-[15px] font-semibold leading-[1.5] text-[#8e6339] transition-colors hover:text-[#15110d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8e6339] sm:mr-0"
              >
                <span>Read more client stories</span>
                <span aria-hidden>→</span>
              </a>
              <button
                type="button"
                onClick={() => goTo(active - 1)}
                aria-label="Previous testimonial"
                aria-controls="testimonials-slider"
                className="flex size-[46px] shrink-0 items-center justify-center rounded-full border border-[#e9e0d5] bg-white transition-colors hover:border-[#c49a6c] hover:bg-[#f3e9dd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e6339]"
              >
                <Image
                  src={`${ASSETS}/arrow-left.svg`}
                  alt={imgLabel(`${ASSETS}/arrow-left.svg`)} title={imgLabel(`${ASSETS}/arrow-left.svg`)}
                  aria-hidden
                  width={18}
                  height={18}
                />
              </button>
              <button
                type="button"
                onClick={() => goTo(active + 1)}
                aria-label="Next testimonial"
                aria-controls="testimonials-slider"
                className="flex size-[46px] shrink-0 items-center justify-center rounded-full bg-[#15110d] transition-colors hover:bg-[#8e6339] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e6339]"
              >
                <Image
                  src={`${ASSETS}/arrow-right.svg`}
                  alt={imgLabel(`${ASSETS}/arrow-right.svg`)} title={imgLabel(`${ASSETS}/arrow-right.svg`)}
                  aria-hidden
                  width={18}
                  height={18}
                />
              </button>
            </div>
          </div>
          </>
          )}
        </div>
      </div>
    </section>
  );
}
