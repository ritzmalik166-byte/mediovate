import { imgLabel } from "@/lib/imgLabel";
import { hero, about, services, solutions, industries, process } from "@/data/itLanding";
import Image from "next/image";

const ASSETS = "/assets/it-solutions/trust";

const STATS = [
  {value: services.items.length, label: "Service areas"},
  {value: solutions.items.length, label: "Business solutions"},
  {value: industries.items.length, label: "Industries served"},
  {value: process.items.length, label: "Development stages"},
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-[10px]">
      <span className="relative block size-[12px] shrink-0" aria-hidden>
        <Image
          src={`${ASSETS}/eyebrow-star.svg`}
          alt={imgLabel(`${ASSETS}/eyebrow-star.svg`)} title={imgLabel(`${ASSETS}/eyebrow-star.svg`)}
          width={11.4127}
          height={10.8541}
          className="absolute left-[0.29px] top-0 h-[10.8541px] w-[11.4127px] max-w-none"
        />
      </span>
      <p className="font-inter text-[13px] font-semibold uppercase leading-[1.5] tracking-[1.56px] text-[#8e6339]">
        {children}
      </p>
    </div>
  );
}

export default function TrustStatsSection() {
  return (
    <section id="about-mediovate" className="w-full bg-[#faf6f0]">
      <div className="its-container">
        <div className="flex flex-col gap-12 pb-16 md:gap-14 md:pb-20 xl:gap-[72px] xl:pb-[100px]">
          {/* Stats band */}
          <div className="flex flex-col gap-8 border-b border-[#e9e0d5] py-[36px] xl:flex-row xl:items-start xl:gap-0">
            <div className="flex shrink-0 flex-col items-start gap-[8px] xl:w-[220px]">
              <Eyebrow>{about.label}</Eyebrow>
              <h2 className="font-jakarta text-[22px] font-bold leading-[1.5] tracking-[-0.48px] text-[#1c1714] md:text-[24px] xl:w-[200px]">
                Mediovate in numbers
              </h2>
            </div>
            <ul className="grid grid-cols-2 gap-y-8 md:grid-cols-4 xl:flex xl:min-w-0 xl:flex-1 xl:items-stretch">
              {STATS.map(({value,label}) => (
                <li
                  key={label}
                  className="flex min-w-0 flex-col items-start gap-[6px] border-l border-[#e9e0d5] px-4 sm:px-5 xl:flex-1 xl:px-[28px]"
                >
                  <p className="font-jakarta text-[40px] font-bold leading-[1.12] tracking-[-1.56px] text-[#1c1714] md:text-[46px] xl:text-[52px]">
                    {value}
                  </p>
                  <p className="max-w-[180px] font-inter text-[15px] font-normal leading-[1.5] text-[#5e544c]">
                    {label}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* About Mediovate */}
          <div className="flex w-full flex-col items-center gap-7 md:gap-[36px]">
            <div className="flex flex-col items-center gap-[10px] text-center leading-[1.5]">
              <h3 className="font-jakarta text-[22px] font-bold tracking-[-0.56px] text-[#1c1714] md:text-[26px] xl:text-[28px]">
                {about.title}
              </h3>
              {[hero.intro[1], ...about.intro].map(paragraph => (
                <p key={paragraph} className="max-w-[920px] font-inter text-[15px] text-[#5e544c] md:text-[16px]">{paragraph}</p>
              ))}
            </div>
            <a href="#why-mediovate" title={about.cta} className="rounded-full border border-[#1c1714] px-6 py-4 text-center font-jakarta font-semibold hover:bg-[#1c1714] hover:text-white">{about.cta} →</a>
          </div>
        </div>
      </div>
    </section>
  );
}
