import { imgLabel } from "@/lib/imgLabel";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

const HOME = "/assets/Home";
const EYEBROW_STAR = "/assets/it-solutions/ai/eyebrow-star.svg";

const STATS = [
  { value: "Right-fit creators", label: "Matched to your brand" },
  { value: "Instagram · YouTube", label: "LinkedIn & more" },
  { value: "End to end", label: "Brief to report" },
];

const CHIPS = ["Creator matching", "UGC content", "Campaign reporting"];

/**
 * Second hero slide on the IT Solutions page. Reuses the
 * mediovate.in hero artwork, reframed in the IT page's dark, gold palette.
 */
export default function InfluencerBannerSection() {
  return (
    <section
      id="influencer"
      aria-labelledby="influencer-banner-title"
      className="relative isolate flex min-h-full overflow-hidden bg-[#15110d]"
    >
      <div className="its-container-full relative flex flex-1 pt-[124px] pb-20 md:pt-[140px] xl:pt-[150px] xl:pb-24">
        {/* Hero artwork from mediovate.in */}
        <Image
          src={`${HOME}/mediovate hero banner.jpg`}
          alt="Creators producing content for a Mediovate influencer marketing campaign"
          title="Influencer marketing campaign"
          fill
          sizes="100vw"
          className="-z-20 object-cover object-right-bottom opacity-90 [filter:sepia(0.35)_saturate(0.9)]"
        />

        {/* Warm tint: solid on the copy side, opening up over the people */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#15110d_35%,rgba(21,17,13,0.55)_70%,rgba(21,17,13,0.2)_100%)] lg:bg-[linear-gradient(90deg,#15110d_30%,rgba(21,17,13,0.82)_48%,rgba(21,17,13,0.15)_75%,rgba(21,17,13,0)_100%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-40 -top-40 -z-10 size-[520px] rounded-full bg-[#c49a6c] opacity-25 blur-[120px]"
        />

        
        <div className="relative flex w-full flex-col justify-end gap-7 lg:w-[55%] lg:justify-center">
          <div className="flex items-center gap-[10px]">
            <Image
              src={EYEBROW_STAR}
              alt={imgLabel(EYEBROW_STAR)} title={imgLabel(EYEBROW_STAR)}
              aria-hidden
              width={11.4127}
              height={10.8541}
              className="h-[10.8541px] w-[11.4127px] max-w-none"
            />
            <p className="font-inter text-[13px] font-semibold uppercase leading-[1.5] tracking-[1.56px] text-[#d9b88e]">
              Also from Mediovate · Influencer marketing
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2
              id="influencer-banner-title"
              className="font-jakarta text-[34px] font-bold leading-[1.06] tracking-[-0.85px] text-white md:text-[44px] xl:text-[56px] xl:tracking-[-1.4px]"
            >
              India&apos;s{" "}
              <span className="font-instrument text-[43px] font-normal italic text-[#d9b88e] md:text-[55px] xl:text-[70px]">
                best
              </span>{" "}
              influencer marketing agency
            </h2>

            {/* Original hero headline graphic, recoloured to gold */}
            <Image
              src={`${HOME}/influencer_marketing_2.png`}
              alt={imgLabel(`${HOME}/influencer_marketing_2.png`)} title={imgLabel(`${HOME}/influencer_marketing_2.png`)}
              aria-hidden
              width={535}
              height={167}
              className="w-[200px] opacity-80 [filter:sepia(1)_saturate(1.4)_hue-rotate(-10deg)_brightness(1.05)] md:w-[260px]"
            />
          </div>

          <p className="max-w-[500px] font-inter text-[16px] leading-[1.6] text-[#cbbcad] md:text-[18px]">
            The same team that builds your software can put your product in
            front of the right audience. We match you with creators, manage
            briefs and approvals, and report on every rupee spent.
          </p>

          <ul className="flex flex-wrap gap-2">
            {CHIPS.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-[#ffffff24] bg-[#ffffff0f] px-4 py-[7px] font-inter text-[13px] font-medium text-white backdrop-blur-sm"
              >
                {chip}
              </li>
            ))}
          </ul>

          <div className="flex w-full flex-col gap-[14px] sm:w-auto sm:flex-row">
            <Link title="Explore influencer marketing"
              href="/influencer-marketing"
              className="inline-flex items-center justify-center gap-[10px] rounded-full bg-[#c49a6c] px-7 py-[17px] font-jakarta text-[16px] font-semibold leading-[1.5] text-[#15110d] outline-none transition-colors hover:bg-[#d9b88e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9b88e]"
            >
              <span>Explore influencer marketing</span>
              <span aria-hidden>→</span>
            </Link>
            <a title="Plan a creator campaign"
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-[#ffffff59] px-7 py-[17px] font-jakarta text-[16px] font-semibold leading-[1.5] text-white outline-none transition-colors hover:border-white hover:bg-[#ffffff1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9b88e]"
            >
              Plan a creator campaign
            </a>
          </div>
        </div>

        {/* Floating stat cards over the artwork (desktop) */}
        <ul className="absolute right-5 top-[150px] hidden flex-col gap-3 lg:flex lg:right-12 xl:right-[120px] xl:top-[176px]">
          {STATS.map((stat, index) => (
            <li
              key={stat.label}
              style={{ "--d": `${600 + index * 400}ms` } as CSSProperties}
              className="flex flex-col rounded-[16px] border border-[#ffffff24] bg-[#15110dcc] px-5 py-3 backdrop-blur-md [filter:drop-shadow(0px_16px_15px_#00000066)]"
            >
              <span className="font-jakarta text-[18px] font-bold leading-[1.3] text-white">
                {stat.value}
              </span>
              <span className="font-inter text-[12px] uppercase tracking-[1.2px] text-[#d9b88e]">
                {stat.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
