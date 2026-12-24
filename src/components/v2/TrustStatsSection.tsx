import { imgLabel } from "@/lib/imgLabel";
import { STATS_DATA } from "@/data/v2/homepage";
import Reveal from "./Reveal";
import StatCounter from "./StatCounter";
import { FigmaIconBox, SectionEyebrow } from "./shared";

export default function TrustStatsSection() {
  const { featuredStat, topStats, industriesStat, logoWall } = STATS_DATA;

  return (
    <section
      id="track-record"
      className="w-full bg-[#f5f8fd] pb-[72px] pt-[72px] lg:pb-[100px] lg:pt-[110px]"
    >
      <div className="mv-container flex flex-col gap-[64px] lg:gap-[88px]">
        {/* Stats Block */}
        <div className="flex flex-col gap-[36px] lg:gap-[48px]">
          <Reveal>
            <div className="flex flex-col items-start gap-[18px]">
              <SectionEyebrow label={STATS_DATA.eyebrow} />
              <h2 className="font-display text-[36px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0b1220] sm:text-[44px] lg:text-[52px] lg:tracking-[-1.56px]">
                <span>{STATS_DATA.headingPrefix}</span>
                <span className="text-[#1a69fd]">
                  {STATS_DATA.headingAccent}
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="flex flex-col gap-[20px] lg:flex-row lg:items-stretch">
            {/* Stat Feature */}
            <Reveal className="w-full lg:w-[42%] lg:shrink-0 xl:w-[500px]" delayMs={60}>
              <div className="mv-card-lift-dark relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-[32px] bg-[#050b1a] p-[32px] lg:min-h-[360px] lg:p-[40px]">
                <img
                  src={featuredStat.ellipseMotif}
                  alt={imgLabel(featuredStat.ellipseMotif)} title={imgLabel(featuredStat.ellipseMotif)}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[200px] top-[-180px] size-[520px] max-w-none"
                />
                <img
                  src={featuredStat.dotGridMotif}
                  alt={imgLabel(featuredStat.dotGridMotif)} title={imgLabel(featuredStat.dotGridMotif)}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[250px] top-[190px] h-[160px] w-[240px] max-w-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[245.94px] top-[60px] flex size-[308.375px] items-center justify-center"
                >
                  <div className="size-[260px] rotate-12">
                    <img
                      src={featuredStat.starMotif}
                      alt={imgLabel(featuredStat.starMotif)} title={imgLabel(featuredStat.starMotif)}
                      className="block size-full object-contain"
                    />
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between">
                  <div className="rounded-[14px] border border-[#5c9bff66] bg-[#1a69fd33] p-[12px]">
                    <FigmaIconBox
                      src={featuredStat.icon}
                      boxSizeClass="size-[24px]"
                      insetClass="inset-[8.33%_8.33%_10.42%_10.42%]"
                    />
                  </div>
                </div>

                <div className="relative z-10 flex flex-col gap-[10px]">
                  <p className="font-display text-[84px] font-extrabold leading-none tracking-[-3.5px] text-white sm:text-[104px] lg:text-[120px] lg:tracking-[-4.8px]">
                    <StatCounter value={featuredStat.value} />
                    <span className="bg-gradient-to-r from-[#5c9bff] to-[#1a69fd] bg-clip-text text-transparent">
                      {featuredStat.suffix}
                    </span>
                  </p>
                  <p className="font-display text-[20px] font-semibold leading-[1.5] tracking-[-0.22px] text-white lg:text-[22px]">
                    {featuredStat.title}
                  </p>
                  <p className="max-w-[340px] font-sans text-[15px] font-normal leading-[1.55] text-[#9aa6bd]">
                    {featuredStat.description}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Right Stat Tiles */}
            <div className="flex flex-1 flex-col gap-[20px] lg:min-h-[360px]">
              <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:flex-1">
                {topStats.map((stat, idx) => (
                  <Reveal
                    key={stat.label}
                    delayMs={110 + idx * 50}
                    className="h-full"
                  >
                    <div className="mv-card-lift relative flex h-full items-center justify-between overflow-hidden rounded-[28px] border border-[#e3e8f2] bg-white px-[28px] py-[26px] lg:px-[32px] lg:py-[28px]">
                      <div className="absolute left-[31px] top-[-1px] h-[4px] w-[48px] rounded-[4px] bg-gradient-to-r from-[#1a69fd] to-[#5c9bff]" />
                      <div className="flex flex-col gap-[8px]">
                        <p className="font-display text-[52px] font-extrabold leading-none tracking-[-2.2px] text-[#0b1220] lg:text-[64px] lg:tracking-[-2.56px]">
                          <StatCounter value={stat.value} />
                          <span className="bg-gradient-to-r from-[#5c9bff] to-[#1a69fd] bg-clip-text text-transparent">
                            {stat.suffix}
                          </span>
                        </p>
                        <p className="max-w-[200px] font-sans text-[16px] font-medium leading-[1.5] text-[#4a5568]">
                          {stat.label}
                        </p>
                      </div>
                      <div className="shrink-0 rounded-[999px] bg-[#e8f0ff] p-[14px]">
                        <FigmaIconBox
                          src={stat.icon}
                          boxSizeClass="size-[24px]"
                          insetClass={stat.insetClass}
                        />
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* Industries served */}
              <Reveal delayMs={210} className="lg:flex-1">
                <div className="mv-card-lift relative flex h-full flex-col items-start justify-between gap-5 overflow-hidden rounded-[28px] border border-[#e3e8f2] bg-white px-[28px] py-[26px] sm:flex-row sm:items-center lg:px-[32px] lg:py-[28px]">
                  <div className="absolute left-[31px] top-[-1px] h-[4px] w-[48px] rounded-[4px] bg-gradient-to-r from-[#1a69fd] to-[#5c9bff]" />
                  <div className="flex shrink-0 flex-col gap-[8px]">
                    <p className="font-display text-[52px] font-extrabold leading-none tracking-[-2.2px] text-[#0b1220] lg:text-[64px] lg:tracking-[-2.56px]">
                      <StatCounter value={industriesStat.value} />
                      <span className="bg-gradient-to-r from-[#5c9bff] to-[#1a69fd] bg-clip-text text-transparent">
                        {industriesStat.suffix}
                      </span>
                    </p>
                    <p className="font-sans text-[16px] font-medium leading-[1.5] text-[#4a5568] sm:w-[200px]">
                      {industriesStat.label}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-start gap-[8px] sm:max-w-[300px]">
                    {industriesStat.chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-[999px] border border-[#e3e8f2] bg-[#f5f8fd] px-[11px] py-[6px] font-sans text-[12px] font-medium leading-[1.5] text-[#4a5568] whitespace-nowrap transition-colors hover:border-[#c9dcff] hover:bg-[#e8f0ff] hover:text-[#1556d6]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  <div className="hidden shrink-0 rounded-[999px] bg-[#e8f0ff] p-[14px] md:block">
                    <FigmaIconBox
                      src={industriesStat.icon}
                      boxSizeClass="size-[24px]"
                      insetClass="inset-[12.5%]"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Logo Wall */}
        <Reveal delayMs={120}>
          <div className="flex flex-col items-center gap-[32px] lg:gap-[36px]">
            <div className="flex flex-col items-center gap-[10px] text-center">
              <h3 className="font-display text-[24px] font-bold leading-[1.35] tracking-[-0.56px] text-[#0b1220] sm:text-[28px]">
                {logoWall.heading}
              </h3>
              <p className="max-w-[640px] font-sans text-[15px] font-normal leading-[1.5] text-[#4a5568] sm:text-[16px]">
                {logoWall.description}
              </p>
            </div>

            <div className="grid w-full grid-cols-2 gap-[12px] sm:grid-cols-3 sm:gap-[16px] lg:grid-cols-6">
              {logoWall.logos.map((logo) => (
                <div
                  key={logo.id}
                  className="mv-card-lift flex h-[84px] items-center justify-center gap-[8px] rounded-[14px] border border-[#e3e8f2] bg-white px-3"
                >
                  <span className="relative block size-[14px] shrink-0">
                    <img
                      src={logo.icon}
                      alt={imgLabel(logo.icon)} title={imgLabel(logo.icon)}
                      width={14}
                      height={14}
                      className="block size-full object-contain"
                    />
                  </span>
                  <span className="font-display text-[15px] font-semibold leading-[1.5] text-[#a5afc2] whitespace-nowrap">
                    {logo.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
