import { imgLabel } from "@/lib/imgLabel";
import Image from "next/image";
import { INDUSTRIES_DATA, type IndustryTile } from "@/data/v2/homepage";
import Reveal from "./Reveal";
import { FigmaIconBox, OutlineArrowButton, SectionEyebrow } from "./shared";

function IndustryCard({
  tile,
  className = "",
}: {
  tile: IndustryTile;
  className?: string;
}) {
  return (
    <article
      className={`mv-card-lift-dark group relative flex flex-col justify-end gap-[10px] overflow-hidden rounded-[24px] p-[28px] ${className}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={tile.image}
          alt={imgLabel(tile.image)} title={imgLabel(tile.image)}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-[center_25%] transition-transform duration-500 ease-out group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050b1a26] via-[#050b1a99] via-[40%] to-[#050b1af5]" />
      </div>

      <div className="absolute left-[28px] top-[28px] z-10 rounded-[12px] border border-[#ffffff33] bg-[#ffffff24] p-[10px] backdrop-blur-xs">
        <FigmaIconBox
          src={tile.icon}
          boxSizeClass="size-[20px]"
          insetClass={
            tile.title === "Finance and banking" ||
            tile.title === "Travel and hospitality" ||
            tile.title === "Manufacturing"
              ? undefined
              : "inset-[12%]"
          }
        />
      </div>

      <h3
        className={`relative z-10 font-display font-bold leading-[1.3] text-white ${
          tile.large
            ? "text-[26px] tracking-[-0.45px] lg:text-[30px] lg:leading-[1.5]"
            : "text-[22px] tracking-[-0.33px] lg:leading-[1.5]"
        }`}
      >
        {tile.title}
      </h3>

      <p className="relative z-10 font-sans text-[14px] font-normal leading-[1.55] text-[#dce3ef]">
        {tile.description}
      </p>

      <p className="relative z-10 font-sans text-[12px] font-medium leading-[1.5] text-[#7fb0ff]">
        {tile.capabilities}
      </p>

      <a
        href={tile.href}
        className="relative z-10 inline-flex w-fit items-center gap-[8px] pt-[6px] font-display text-[14px] font-semibold leading-[1.5] text-white transition-colors hover:text-[#7fb0ff]"
      >
        <span>{INDUSTRIES_DATA.cardLinkLabel}</span>
        <span
          aria-hidden="true"
          className="inline-block transition-transform duration-300 group-hover:translate-x-1"
        >
          →
        </span>
      </a>
    </article>
  );
}

export default function IndustriesSection() {
  return (
    <section
      id="industries"
      className="w-full bg-white py-[72px] lg:py-[120px]"
    >
      <div className="mv-container flex flex-col gap-[48px] lg:gap-[64px]">
        {/* Header Row */}
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-[28px] lg:flex-row lg:items-end">
            <div className="flex max-w-[640px] flex-col items-start gap-[20px]">
              <SectionEyebrow label={INDUSTRIES_DATA.eyebrow} />
              <h2 className="font-display text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-[#0b1220] sm:text-[44px] lg:text-[52px] lg:tracking-[-1.3px]">
                <span>{INDUSTRIES_DATA.headingPrefix}</span>
                <span className="text-[#1a69fd]">
                  {INDUSTRIES_DATA.headingAccent}
                </span>
                <span>{INDUSTRIES_DATA.headingSuffix}</span>
              </h2>
            </div>

            <div className="flex max-w-[420px] flex-col items-start gap-[24px]">
              <p className="font-sans text-[16px] font-normal leading-[1.6] text-[#4a5568] sm:text-[17px]">
                {INDUSTRIES_DATA.description}
              </p>
              <OutlineArrowButton href={INDUSTRIES_DATA.headerCta.href}>
                {INDUSTRIES_DATA.headerCta.label}
              </OutlineArrowButton>
            </div>
          </div>
        </Reveal>

        {/* Industry Tiles */}
        <div className="flex flex-col gap-[20px]">
          <div className="flex flex-col gap-[20px] lg:flex-row">
            {INDUSTRIES_DATA.row1.map((tile, index) => (
              <Reveal
                key={tile.title}
                delayMs={index * 70}
                className={tile.desktopWidthClass ?? "lg:flex-1"}
              >
                <IndustryCard
                  tile={tile}
                  className="min-h-[360px] sm:min-h-[400px] lg:h-[420px]"
                />
              </Reveal>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES_DATA.row2.map((tile, index) => (
              <Reveal key={tile.title} delayMs={index * 60}>
                <IndustryCard
                  tile={tile}
                  className="min-h-[350px] lg:h-full lg:min-h-[380px]"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
