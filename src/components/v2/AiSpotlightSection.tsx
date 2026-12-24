import { imgLabel } from "@/lib/imgLabel";
import Image from "next/image";
import { AI_SPOTLIGHT_DATA } from "@/data/v2/homepage";
import Reveal from "./Reveal";
import { FigmaIconBox, OutlineArrowButton, SectionEyebrow } from "./shared";

export default function AiSpotlightSection() {
  const { chatWidget, voiceChip, pillars } = AI_SPOTLIGHT_DATA;

  return (
    <section
      id="ai-spotlight"
      className="relative w-full overflow-hidden bg-[#050b1a] py-[72px] lg:py-[120px]"
    >
      {/* Background Glow */}
      <img
        src={AI_SPOTLIGHT_DATA.glowMotif}
        alt={imgLabel(AI_SPOTLIGHT_DATA.glowMotif)} title={imgLabel(AI_SPOTLIGHT_DATA.glowMotif)}
        aria-hidden="true"
        className="pointer-events-none absolute left-[-300px] top-[-300px] size-[900px] max-w-none"
      />

      <div className="mv-container relative z-10 flex flex-col gap-[48px] lg:gap-[56px]">
        {/* Top Split */}
        <div className="flex flex-col items-center gap-[48px] lg:flex-row lg:gap-[40px] xl:gap-[64px]">
          <Reveal className="w-full lg:w-[46%] lg:shrink-0 xl:w-[540px] 2xl:w-[560px]">
            <div className="flex flex-col items-start gap-[24px] lg:gap-[26px]">
              <SectionEyebrow label={AI_SPOTLIGHT_DATA.eyebrow} dark />

              <h2 className="font-display text-[38px] font-bold leading-[1.06] tracking-[-0.025em] text-white sm:text-[48px] lg:text-[56px] lg:tracking-[-1.4px]">
                <span>{AI_SPOTLIGHT_DATA.headingPrefix}</span>
                <span className="text-[#5c9bff]">
                  {AI_SPOTLIGHT_DATA.headingAccent}
                </span>
                <span>{AI_SPOTLIGHT_DATA.headingSuffix}</span>
              </h2>

              <p className="max-w-[520px] font-sans text-[16px] font-normal leading-[1.6] text-[#9aa6bd] sm:text-[18px]">
                {AI_SPOTLIGHT_DATA.description}
              </p>

              <div className="flex flex-wrap items-center gap-[14px]">
                <a
                  href={AI_SPOTLIGHT_DATA.primaryCta.href}
                  className="mv-btn group inline-flex items-center gap-[10px] rounded-[999px] bg-[#1a69fd] px-[26px] py-[16px] font-display text-[15px] font-semibold leading-[1.5] text-[#050b1a] whitespace-nowrap hover:bg-[#3d8bff] lg:px-[28px] lg:py-[17px] lg:text-[16px]"
                >
                  <span>{AI_SPOTLIGHT_DATA.primaryCta.label}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>
                <OutlineArrowButton
                  href={AI_SPOTLIGHT_DATA.secondaryCta.href}
                  dark
                  className="[&>span:last-child]:hidden"
                >
                  {AI_SPOTLIGHT_DATA.secondaryCta.label}
                </OutlineArrowButton>
              </div>
            </div>
          </Reveal>

          {/* AI Visual Composition */}
          <Reveal delayMs={120} className="w-full flex-1">
            <div className="relative mx-auto w-full max-w-[576px] lg:h-[440px]">
              {/* Main Backdrop Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[28px] sm:h-[380px] sm:aspect-auto lg:ml-[48px] lg:mt-[10px] lg:h-[400px] lg:w-[calc(100%-48px)] xl:ml-[76px] xl:h-[420px] xl:w-[500px]">
                <Image
                  src={AI_SPOTLIGHT_DATA.visualImage}
                  alt={AI_SPOTLIGHT_DATA.visualImageAlt} title={AI_SPOTLIGHT_DATA.visualImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-[28px]"
                  style={{
                    backgroundImage:
                      "linear-gradient(139.97deg, rgba(26, 105, 253, 0.25) 14.29%, rgba(5, 11, 26, 0.6) 85.71%)",
                  }}
                />
              </div>

              {/* Floating Chat Widget */}
              <div className="mv-card-lift relative z-20 -mt-20 ml-2 flex w-[calc(100%-1rem)] max-w-[330px] flex-col gap-[12px] rounded-[20px] bg-white p-[18px] shadow-[0_30px_30px_rgba(10,26,64,0.35)] sm:ml-4 lg:absolute lg:left-0 lg:top-[150px] lg:mt-0 lg:ml-0">
                <div className="flex items-center gap-[10px]">
                  <div className="rounded-[999px] bg-[#050b1a] p-[8px]">
                    <FigmaIconBox
                      src={chatWidget.avatarIcon}
                      boxSizeClass="size-[16px]"
                      insetClass="inset-[16.67%_8.33%]"
                    />
                  </div>
                  <div className="flex flex-col gap-px">
                    <p className="font-sans text-[13px] font-semibold leading-[1.5] text-[#0b1220]">
                      {chatWidget.assistantName}
                    </p>
                    <div className="flex items-center gap-[5px]">
                      <span className="mv-online-dot relative block size-[7px] shrink-0">
                        <img
                          src={chatWidget.onlineDotIcon}
                          alt={imgLabel(chatWidget.onlineDotIcon)} title={imgLabel(chatWidget.onlineDotIcon)}
                          width={7}
                          height={7}
                          className="block size-full object-contain"
                        />
                      </span>
                      <p className="font-sans text-[11px] font-normal leading-[1.5] text-[#6b7689]">
                        {chatWidget.statusText}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-[14px] bg-[#e8f0ff] px-[14px] py-[10px]">
                  <p className="max-w-[200px] font-sans text-[12px] font-normal leading-[1.5] text-[#0b1220]">
                    {chatWidget.userMessage}
                  </p>
                </div>

                <div className="rounded-[14px] bg-[#050b1a] px-[14px] py-[10px]">
                  <p className="max-w-[230px] font-sans text-[12px] font-normal leading-[1.5] text-white">
                    {chatWidget.botMessage}
                  </p>
                </div>
              </div>

              {/* Floating Voice Chip */}
              <div className="relative z-20 ml-auto mt-3 flex w-fit items-center gap-[10px] rounded-[999px] border border-[#ffffff24] bg-[#111c3a] py-[10px] pl-[10px] pr-[16px] shadow-[0_16px_15px_rgba(10,26,64,0.35)] lg:absolute lg:right-0 lg:top-[350px] lg:mt-0 xl:left-[300px] xl:right-auto xl:top-[370px]">
                <div className="rounded-[999px] bg-[#1a69fd] p-[7px]">
                  <img
                    src={voiceChip.icon}
                    alt={imgLabel(voiceChip.icon)} title={imgLabel(voiceChip.icon)}
                    width={16}
                    height={16}
                    className="size-[16px] object-contain"
                  />
                </div>
                <div className="flex items-center gap-[3px]" aria-hidden="true">
                  {voiceChip.waveHeights.map((height, idx) => (
                    <span
                      key={idx}
                      style={{
                        height: `${height}px`,
                        animationDelay: `${idx * 120}ms`,
                      }}
                      className="mv-wave-bar w-[3px] rounded-[2px] bg-[#7fb0ff]"
                    />
                  ))}
                </div>
                <p className="font-sans text-[13px] font-semibold leading-[1.5] text-white whitespace-nowrap">
                  {voiceChip.label}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 4 Pillars */}
        <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delayMs={index * 70}>
              <article className="mv-card-lift-dark flex h-full flex-col gap-[16px] rounded-[22px] border border-[#ffffff1a] bg-[#ffffff0a] p-[28px] lg:min-h-[308px]">
                <div className="w-fit rounded-[14px] bg-[#1a69fd29] p-[12px]">
                  <FigmaIconBox
                    src={pillar.icon}
                    boxSizeClass="size-[24px]"
                    insetClass={index >= 2 ? "inset-[10%]" : undefined}
                  />
                </div>
                <h3 className="font-display text-[20px] font-bold leading-[1.35] tracking-[-0.2px] text-white lg:leading-[1.5]">
                  {pillar.title}
                </h3>
                <p className="font-sans text-[14px] font-normal leading-[1.6] text-[#9aa6bd]">
                  {pillar.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
