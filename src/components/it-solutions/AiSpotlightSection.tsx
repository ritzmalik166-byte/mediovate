import { imgLabel } from "@/lib/imgLabel";
import Image from "next/image";
import type { CSSProperties } from "react";

const ASSETS = "/assets/it-solutions/ai";

type Pillar = {
  title: string;
  text: string;
  icon: {
    src: string;
    /** Intrinsic size of the exported SVG. */
    width: number;
    height: number;
    /** Offset of the SVG inside its 24px icon box (from the Figma insets). */
    left: number;
    top: number;
  };
};

const PILLARS: Pillar[] = [
  {
    title: "AI chatbot development",
    text: "Chatbots trained on your own content answer customer questions on your website, WhatsApp and support channels at any hour of the day.",
    icon: { src: `${ASSETS}/icon-message-square-text.svg`, width: 24, height: 24, left: 0, top: 0 },
  },
  {
    title: "AI voice agents",
    text: "Voice agents answer and place calls, qualify leads and book appointments, then log every conversation in your CRM.",
    icon: { src: `${ASSETS}/icon-audio-lines.svg`, width: 24, height: 24, left: 0, top: 0 },
  },
  {
    title: "AI integration",
    text: "We add features such as recommendations, document reading and demand forecasting to the products and tools you already run.",
    icon: { src: `${ASSETS}/icon-brain-circuit.svg`, width: 20.5016, height: 21.9959, left: 1, top: 1 },
  },
  {
    title: "Cloud and automation",
    text: "AWS cloud setups and Selenium automated testing keep your releases fast, stable and ready to scale.",
    icon: { src: `${ASSETS}/icon-cloud-cog.svg`, width: 21.9377, height: 19.6898, left: 1, top: 2.01 },
  },
];

const WAVE_HEIGHTS = [8, 14, 20, 12, 18, 10, 16, 6];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-[10px]">
      <span className="relative block size-3 shrink-0" aria-hidden>
        <Image
          src={`${ASSETS}/eyebrow-star.svg`}
          alt={imgLabel(`${ASSETS}/eyebrow-star.svg`)} title={imgLabel(`${ASSETS}/eyebrow-star.svg`)}
          width={11.4127}
          height={10.8541}
          className="absolute left-[0.29px] top-0 h-[10.8541px] w-[11.4127px] max-w-none"
        />
      </span>
      <p className="font-inter text-[13px] font-semibold uppercase leading-[1.5] tracking-[1.56px] text-[#d9b88e]">
        {children}
      </p>
    </div>
  );
}

/**
 * Composite illustration. Built at its 576x440 design size and scaled as a
 * whole through the --s custom property so it never overflows small screens.
 */
function AiVisual() {
  return (
    <div
      role="img"
      data-reveal="visual"
      aria-label="Mediovate AI assistant rescheduling a customer appointment in a chat, alongside an AI voice agent on a call"
      className="relative mx-auto h-[calc(440px*var(--s))] w-[calc(576px*var(--s))] shrink-0 [--s:0.47] min-[22.5rem]:[--s:0.55] min-[27.5rem]:[--s:0.68] sm:[--s:1] lg:mx-0 lg:[--s:0.75] xl:[--s:0.85] min-[90rem]:[--s:1]"
    >
      <div
        className="absolute left-0 top-0 h-[440px] w-[576px] origin-top-left [transform:scale(var(--s))]"
        aria-hidden
      >
        {/* Image (stock placeholder) */}
        <div className="absolute left-[76px] top-[10px] h-[420px] w-[500px] overflow-hidden rounded-[28px]">
          <Image
            src={`${ASSETS}/ai-visual.png`}
            alt={imgLabel(`${ASSETS}/ai-visual.png`)} title={imgLabel(`${ASSETS}/ai-visual.png`)}
            fill
            sizes="500px"
            className="pointer-events-none object-cover"
          />
        </div>
        {/* Tint */}
        <div
          className="absolute left-[76px] top-[10px] h-[420px] w-[500px] rounded-[28px]"
          style={{
            backgroundImage:
              "linear-gradient(139.9697407281103deg, rgba(169, 124, 80, 0.25) 14.286%, rgba(21, 17, 13, 0.6) 85.714%)",
          }}
        />

        {/* Chat widget */}
        <div className="absolute left-0 top-[150px] flex w-[330px] flex-col items-start gap-3 rounded-[20px] bg-white p-[18px] [filter:drop-shadow(0px_30px_30px_#00000080)]">
          <div className="flex items-center gap-[10px]">
            <span className="flex shrink-0 items-start rounded-full bg-[#15110d] p-2">
              <span className="relative block size-4 overflow-hidden">
                <Image
                  src={`${ASSETS}/icon-bot.svg`}
                  alt={imgLabel(`${ASSETS}/icon-bot.svg`)} title={imgLabel(`${ASSETS}/icon-bot.svg`)}
                  width={14.6667}
                  height={12}
                  className="absolute left-[0.67px] top-[2px] h-3 w-[14.6667px] max-w-none"
                />
              </span>
            </span>
            <div className="flex flex-col items-start gap-px">
              <p className="whitespace-nowrap font-inter text-[13px] font-semibold leading-[1.5] text-[#1c1714]">
                Mediovate assistant
              </p>
              <div className="flex items-center gap-[5px]">
                <Image
                  src={`${ASSETS}/status-dot.svg`}
                  alt={imgLabel(`${ASSETS}/status-dot.svg`)} title={imgLabel(`${ASSETS}/status-dot.svg`)}
                  width={7}
                  height={7}
                  className="its-blink block size-[7px] max-w-none shrink-0"
                />
                <p className="whitespace-nowrap font-inter text-[11px] font-normal leading-[1.5] text-[#8a7e73]">
                  Online · replies instantly
                </p>
              </div>
            </div>
          </div>
          <div
            className="its-seq flex items-start rounded-[14px] bg-[#f3e9dd] px-[14px] py-[10px]"
            style={{ "--d": "700ms" } as CSSProperties}
          >
            <p className="w-[200px] font-inter text-[12px] font-normal leading-[1.5] text-[#1c1714]">
              Can I reschedule my appointment to Friday?
            </p>
          </div>
          <div
            className="its-seq flex items-start rounded-[14px] bg-[#15110d] px-[14px] py-[10px]"
            style={{ "--d": "1500ms" } as CSSProperties}
          >
            <p className="w-[230px] font-inter text-[12px] font-normal leading-[1.5] text-white">
              Done. You are booked for Friday at 11:30 am, and I have updated
              your record in the CRM.
            </p>
          </div>
        </div>

        {/* Voice chip */}
        <div
          style={{ "--d": "2100ms" } as CSSProperties}
          className="its-seq absolute left-[300px] top-[370px] flex items-center gap-[10px] rounded-full border border-[#ffffff24] bg-[#2b221a] py-[10px] pl-[10px] pr-4 [filter:drop-shadow(0px_16px_15px_#00000066)]">
          <span className="flex shrink-0 items-start rounded-full bg-[#c49a6c] p-[7px]">
            <Image
              src={`${ASSETS}/icon-phone-call.svg`}
              alt={imgLabel(`${ASSETS}/icon-phone-call.svg`)} title={imgLabel(`${ASSETS}/icon-phone-call.svg`)}
              width={16}
              height={16}
              className="block size-4 max-w-none"
            />
          </span>
          <span className="flex shrink-0 items-center gap-[3px]">
            {WAVE_HEIGHTS.map((height, index) => (
              <span
                key={index}
                className="its-wave block w-[3px] shrink-0 rounded-[2px] bg-[#d9b88e]"
                style={{ height, "--i": index } as CSSProperties}
              />
            ))}
          </span>
          <p className="whitespace-nowrap font-inter text-[13px] font-semibold leading-[1.5] text-white">
            AI voice agent on a call
          </p>
        </div>
      </div>
    </div>
  );
}

function PillarCard({ pillar }: { pillar: Pillar }) {
  const { title, text, icon } = pillar;

  return (
    <li className="flex min-w-0 flex-col items-start gap-4 rounded-[22px] border border-[#ffffff1a] bg-[#ffffff0a] p-6 sm:p-7">
      <span
        className="flex shrink-0 items-start rounded-[14px] bg-[#c49a6c29] p-3"
        aria-hidden
      >
        <span className="relative block size-6 overflow-hidden">
          <Image
            src={icon.src}
            alt={imgLabel(icon.src)} title={imgLabel(icon.src)}
            width={icon.width}
            height={icon.height}
            className="absolute max-w-none"
            style={{ left: icon.left, top: icon.top, width: icon.width, height: icon.height }}
          />
        </span>
      </span>
      <h3 className="font-jakarta text-[20px] font-bold leading-[1.5] tracking-[-0.2px] text-white">
        {title}
      </h3>
      <p className="font-inter text-[14px] font-normal leading-[1.6] text-[#a8998b]">
        {text}
      </p>
    </li>
  );
}

export default function AiSpotlightSection() {
  return (
    <section id="ai" className="relative overflow-hidden bg-[#15110d]">
      {/* Glow */}
      <Image
        src={`${ASSETS}/glow.svg`}
        alt={imgLabel(`${ASSETS}/glow.svg`)} title={imgLabel(`${ASSETS}/glow.svg`)}
        aria-hidden
        width={900}
        height={900}
        className="pointer-events-none absolute -left-[300px] -top-[300px] size-[900px] max-w-none"
      />

      <div className="relative its-container">
        <div className="flex flex-col gap-10 py-16 md:gap-12 md:py-20 xl:gap-14 xl:py-[120px]">
          {/* Top */}
          <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-12 xl:gap-16">
            {/* Copy */}
            <div className="flex min-w-0 flex-col items-start gap-6 lg:flex-1 xl:gap-[26px]">
              <Eyebrow>AI development</Eyebrow>

              <h2 className="font-jakarta text-[34px] font-bold leading-[1.06] tracking-[-0.85px] text-white md:text-[44px] md:tracking-[-1.1px] xl:text-[56px] xl:tracking-[-1.4px]">
                Put{" "}
                <span className="font-instrument text-[43px] font-normal italic leading-[1.06] text-[#d9b88e] md:text-[55px] xl:text-[70px]">
                  AI to work
                </span>{" "}
                inside your business
              </h2>

              <p className="max-w-[520px] font-inter text-[16px] font-normal leading-[1.6] text-[#a8998b] md:text-[18px]">
                Our AI team builds practical tools that answer customers,
                handle calls and speed up internal work, and we connect them to
                the systems you already use.
              </p>

              <div className="flex w-full flex-col items-stretch gap-[14px] sm:w-auto sm:flex-row sm:flex-wrap sm:items-start">
                <a title="Book an AI consultation"
                  href="#contact"
                  className="inline-flex items-center justify-center gap-[10px] rounded-full bg-[#c49a6c] px-7 py-[17px] font-jakarta text-[16px] font-semibold leading-[1.5] text-[#15110d] outline-none transition-colors hover:bg-[#d9b88e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9b88e]"
                >
                  <span>Book an AI consultation</span>
                  <span aria-hidden>→</span>
                </a>
                <a title="Explore AI services"
                  href="#services"
                  className="inline-flex items-center justify-center rounded-full border border-[#ffffff59] px-7 py-[17px] font-jakarta text-[16px] font-semibold leading-[1.5] text-white outline-none transition-colors hover:border-white hover:bg-[#ffffff1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9b88e]"
                >
                  Explore AI services
                </a>
              </div>
            </div>

            <AiVisual />
          </div>

          {/* Pillars */}
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {PILLARS.map((pillar) => (
              <PillarCard key={pillar.title} pillar={pillar} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
