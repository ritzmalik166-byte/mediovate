import Image from "next/image";
import { WHY_MEDIOVATE_DATA } from "@/data/v2/homepage";
import Reveal from "./Reveal";
import { FigmaIconBox, OutlineArrowButton, SectionEyebrow } from "./shared";

export default function WhyMediovateSection() {
  return (
    <section
      id="why-mediovate"
      className="w-full bg-white py-[72px] lg:py-[120px]"
    >
      <div className="mv-container flex flex-col gap-[48px] lg:gap-[64px]">
        {/* Header Row */}
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-[28px] lg:flex-row lg:items-end">
            <div className="flex max-w-[600px] flex-col items-start gap-[20px]">
              <SectionEyebrow label={WHY_MEDIOVATE_DATA.eyebrow} />
              <h2 className="font-display text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-[#0b1220] sm:text-[44px] lg:text-[52px] lg:tracking-[-1.3px]">
                <span>{WHY_MEDIOVATE_DATA.headingPrefix}</span>
                <span className="text-[#1a69fd]">
                  {WHY_MEDIOVATE_DATA.headingAccent}
                </span>
                <span>{WHY_MEDIOVATE_DATA.headingSuffix}</span>
              </h2>
            </div>

            <div className="flex max-w-[440px] flex-col items-start gap-[24px]">
              <p className="font-sans text-[16px] font-normal leading-[1.6] text-[#4a5568] sm:text-[17px]">
                {WHY_MEDIOVATE_DATA.description}
              </p>
              <OutlineArrowButton href={WHY_MEDIOVATE_DATA.headerCta.href}>
                {WHY_MEDIOVATE_DATA.headerCta.label}
              </OutlineArrowButton>
            </div>
          </div>
        </Reveal>

        {/* Body */}
        <div className="flex flex-col gap-[20px] lg:flex-row lg:items-stretch">
          {/* Left Team Image Card */}
          <Reveal className="w-full lg:w-[330px] lg:shrink-0 xl:w-[380px]">
            <div className="group relative flex h-[380px] flex-col justify-end overflow-hidden rounded-[24px] p-[24px] sm:h-[460px] lg:h-full lg:min-h-[556px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              >
                <Image
                  src={WHY_MEDIOVATE_DATA.teamImage}
                  alt={WHY_MEDIOVATE_DATA.teamImageAlt} title={WHY_MEDIOVATE_DATA.teamImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover object-[center_22%] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#050b1a00] from-50% to-[#050b1ad9]" />
              </div>

              <div className="relative z-10 flex flex-col gap-[10px] rounded-[18px] bg-[#fffffff5] p-[20px]">
                <div className="flex items-center">
                  {WHY_MEDIOVATE_DATA.teamAvatarColors.map((color, idx) => (
                    <span
                      key={idx}
                      style={{ backgroundColor: color }}
                      className={`size-[34px] rounded-[999px] border-2 border-white ${
                        idx < WHY_MEDIOVATE_DATA.teamAvatarColors.length - 1
                          ? "-mr-[8px]"
                          : ""
                      }`}
                    />
                  ))}
                </div>
                <p className="max-w-[300px] font-sans text-[14px] font-semibold leading-[1.45] text-[#0b1220]">
                  {WHY_MEDIOVATE_DATA.teamOverlayText}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right 6 Reason Cards */}
          <div className="grid flex-1 grid-cols-1 gap-[20px] sm:grid-cols-2">
            {WHY_MEDIOVATE_DATA.reasons.map((reason, index) => (
              <Reveal key={reason.title} delayMs={index * 60}>
                <article className="mv-card-lift flex h-full min-h-[164px] items-start gap-[18px] rounded-[20px] border border-[#e3e8f2] bg-[#f5f8fd] p-[24px] lg:min-h-[172px] lg:p-[26px]">
                  <div className="shrink-0 rounded-[14px] border border-[#e3e8f2] bg-white p-[12px]">
                    <FigmaIconBox
                      src={reason.icon}
                      boxSizeClass="size-[22px]"
                      insetClass={
                        reason.title === "Transparent pricing and timelines"
                          ? undefined
                          : "inset-[10%]"
                      }
                    />
                  </div>
                  <div className="flex flex-col gap-[8px]">
                    <h3 className="font-display text-[18px] font-bold leading-[1.4] tracking-[-0.18px] text-[#0b1220] lg:leading-[1.5]">
                      {reason.title}
                    </h3>
                    <p className="font-sans text-[14px] font-normal leading-[1.55] text-[#4a5568]">
                      {reason.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
