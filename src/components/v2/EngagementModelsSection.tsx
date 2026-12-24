import { imgLabel } from "@/lib/imgLabel";
import { ENGAGEMENT_DATA } from "@/data/v2/homepage";
import Reveal from "./Reveal";
import { FigmaIconBox, SectionEyebrow } from "./shared";

export default function EngagementModelsSection() {
  return (
    <section
      id="engagement"
      className="w-full bg-white py-[72px] lg:py-[120px]"
    >
      <div className="mv-container flex flex-col gap-[48px] lg:gap-[64px]">
        {/* Section Heading */}
        <Reveal>
          <div className="flex flex-col items-center gap-[20px] text-center">
            <SectionEyebrow label={ENGAGEMENT_DATA.eyebrow} centered />
            <h2 className="font-display text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-[#0b1220] sm:text-[44px] lg:text-[52px] lg:tracking-[-1.3px]">
              <span>{ENGAGEMENT_DATA.headingPrefix}</span>
              <span className="text-[#1a69fd]">
                {ENGAGEMENT_DATA.headingAccent}
              </span>
            </h2>
            <p className="max-w-[560px] font-sans text-[16px] font-normal leading-[1.6] text-[#4a5568] sm:text-[17px]">
              {ENGAGEMENT_DATA.description}
            </p>
          </div>
        </Reveal>

        {/* Model Cards */}
        <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-3">
          {ENGAGEMENT_DATA.models.map((model, idx) => {
            const isDark = model.featured;
            return (
              <Reveal key={model.title} delayMs={idx * 75}>
                <article
                  className={`relative flex h-full min-h-[420px] flex-col gap-[20px] overflow-hidden rounded-[26px] p-[28px] lg:min-h-[492px] lg:p-[36px] ${
                    isDark
                      ? "mv-card-lift-dark bg-[#050b1a]"
                      : "mv-card-lift border border-[#e3e8f2] bg-[#f5f8fd]"
                  }`}
                >
                  {isDark && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-[200px] top-[-90px] size-[260px]"
                    >
                      <img
                        src={ENGAGEMENT_DATA.starMotif}
                        alt={imgLabel(ENGAGEMENT_DATA.starMotif)} title={imgLabel(ENGAGEMENT_DATA.starMotif)}
                        className="block size-full object-contain"
                      />
                    </div>
                  )}

                  <div
                    className={`relative z-10 w-fit rounded-[16px] p-[14px] ${
                      isDark
                        ? "bg-[#1a69fd]"
                        : "border border-[#e3e8f2] bg-white"
                    }`}
                  >
                    <FigmaIconBox
                      src={model.icon}
                      boxSizeClass="size-[26px]"
                      insetClass="inset-[10%]"
                    />
                  </div>

                  <h3
                    className={`relative z-10 font-display text-[22px] font-bold leading-[1.35] tracking-[-0.36px] lg:text-[24px] lg:leading-[1.5] ${
                      isDark ? "text-white" : "text-[#0b1220]"
                    }`}
                  >
                    {model.title}
                  </h3>

                  <p
                    className={`relative z-10 font-sans text-[15px] font-normal leading-[1.6] ${
                      isDark ? "text-[#9aa6bd]" : "text-[#4a5568]"
                    }`}
                  >
                    {model.description}
                  </p>

                  <div
                    className={`relative z-10 mt-auto flex w-full flex-col gap-[4px] rounded-[14px] border px-[16px] py-[14px] font-sans font-semibold leading-[1.5] ${
                      isDark
                        ? "border-[#ffffff1a] bg-[#ffffff0f]"
                        : "border-[#e3e8f2] bg-white"
                    }`}
                  >
                    <p
                      className={`text-[11px] uppercase tracking-[1.1px] ${
                        isDark ? "text-[#7fb0ff]" : "text-[#1556d6]"
                      }`}
                    >
                      {ENGAGEMENT_DATA.bestForLabel}
                    </p>
                    <p
                      className={`text-[15px] ${
                        isDark ? "text-white" : "text-[#0b1220]"
                      }`}
                    >
                      {model.bestFor}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Section CTA */}
        <Reveal delayMs={100}>
          <div className="flex justify-center">
            <a
              href={ENGAGEMENT_DATA.bottomCta.href}
              className="mv-btn group inline-flex items-center gap-[10px] rounded-[999px] bg-[#1a69fd] px-[28px] py-[17px] font-display text-[16px] font-semibold leading-[1.5] text-white whitespace-nowrap hover:bg-[#1556d6]"
            >
              <span>{ENGAGEMENT_DATA.bottomCta.label}</span>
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
