import { imgLabel } from "@/lib/imgLabel";
import { SOLUTIONS_DATA } from "@/data/v2/homepage";
import Reveal from "./Reveal";
import { FigmaIconBox, SectionEyebrow } from "./shared";

export default function SolutionsSection() {
  return (
    <section
      id="solutions"
      className="w-full bg-[#f5f8fd] py-[72px] lg:py-[120px]"
    >
      <div className="mv-container flex flex-col items-start gap-[48px] lg:flex-row lg:gap-[48px] xl:gap-[80px]">
        {/* Left Column */}
        <Reveal className="w-full lg:sticky lg:top-28 lg:w-[320px] lg:shrink-0 xl:w-[380px]">
          <div className="flex flex-col items-start gap-[24px] lg:gap-[28px]">
            <SectionEyebrow label={SOLUTIONS_DATA.eyebrow} />

            <h2 className="font-display text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-[#0b1220] sm:text-[42px] lg:text-[46px] lg:tracking-[-1.15px]">
              <span>{SOLUTIONS_DATA.headingPrefix}</span>
              <span className="text-[#1a69fd]">
                {SOLUTIONS_DATA.headingAccent}
              </span>
              <span>{SOLUTIONS_DATA.headingSuffix}</span>
            </h2>

            <p className="font-sans text-[16px] font-normal leading-[1.6] text-[#4a5568] sm:text-[17px]">
              {SOLUTIONS_DATA.description}
            </p>

            <a
              href={SOLUTIONS_DATA.cta.href}
              className="mv-btn group inline-flex items-center gap-[10px] rounded-[999px] bg-[#1a69fd] px-[28px] py-[17px] font-display text-[16px] font-semibold leading-[1.5] text-white whitespace-nowrap hover:bg-[#1556d6]"
            >
              <span>{SOLUTIONS_DATA.cta.label}</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>

            <div className="flex w-full max-w-[380px] items-center gap-[12px] rounded-[16px] border border-[#e3e8f2] bg-white px-[18px] py-[16px]">
              <FigmaIconBox
                src={SOLUTIONS_DATA.helpNote.icon}
                boxSizeClass="size-[22px]"
                insetClass="inset-[8.33%]"
              />
              <p className="font-sans text-[14px] font-normal leading-[1.5] text-[#4a5568]">
                {SOLUTIONS_DATA.helpNote.text}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Right 6-Card Grid */}
        <div className="grid w-full flex-1 grid-cols-1 gap-[20px] sm:grid-cols-2">
          {SOLUTIONS_DATA.cards.map((card, index) => {
            const isDark = Boolean(card.featured);
            return (
              <Reveal key={card.title} delayMs={index * 60}>
                <article
                  className={`group flex h-full min-h-[296px] flex-col gap-[16px] rounded-[22px] p-[28px] lg:min-h-[316px] lg:p-[32px] ${
                    isDark
                      ? "mv-card-lift-dark bg-[#050b1a]"
                      : "mv-card-lift border border-[#e3e8f2] bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`rounded-[14px] p-[12px] ${
                        isDark ? "bg-[#1a69fd]" : "bg-[#e8f0ff]"
                      }`}
                    >
                      <FigmaIconBox
                        src={card.icon}
                        boxSizeClass="size-[24px]"
                        insetClass={
                          card.title === "Custom software solutions"
                            ? undefined
                            : "inset-[10%]"
                        }
                      />
                    </div>

                    <a
                      href={card.href}
                      aria-label={card.linkLabel}
                      className={`flex size-[40px] items-center justify-center rounded-[999px] border transition-transform duration-300 group-hover:rotate-12 ${
                        isDark
                          ? "border-[#ffffff33] hover:border-white"
                          : "border-[#e3e8f2] hover:border-[#1a69fd]"
                      }`}
                    >
                      <img
                        src={
                          isDark
                            ? "/assets/figma/icons/arrow-up-right-light.svg"
                            : "/assets/figma/icons/arrow-up-right-dark.svg"
                        }
                        alt={imgLabel(
                          isDark
                            ? "/assets/figma/icons/arrow-up-right-light.svg"
                            : "/assets/figma/icons/arrow-up-right-dark.svg"
                        )} title={imgLabel(
                          isDark
                            ? "/assets/figma/icons/arrow-up-right-light.svg"
                            : "/assets/figma/icons/arrow-up-right-dark.svg"
                        )}
                        width={18}
                        height={18}
                        className="size-[18px] object-contain"
                      />
                    </a>
                  </div>

                  <h3
                    className={`font-display text-[22px] font-bold leading-[1.35] tracking-[-0.33px] lg:leading-[1.5] ${
                      isDark ? "text-white" : "text-[#0b1220]"
                    }`}
                  >
                    {card.title}
                  </h3>

                  <p
                    className={`font-sans text-[15px] font-normal leading-[1.58] ${
                      isDark ? "text-[#9aa6bd]" : "text-[#4a5568]"
                    }`}
                  >
                    {card.description}
                  </p>

                  <div className="mt-auto pt-2">
                    <a
                      href={card.href}
                      className={`inline-flex items-center gap-[8px] font-display text-[14px] font-semibold leading-[1.5] transition-colors ${
                        isDark
                          ? "text-[#7fb0ff] hover:text-white"
                          : "text-[#1556d6] hover:text-[#0b1220]"
                      }`}
                    >
                      <span>{card.linkLabel}</span>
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
