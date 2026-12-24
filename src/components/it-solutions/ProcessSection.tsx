import { imgLabel } from "@/lib/imgLabel";
import { process } from "@/data/itLanding";
import AccentTitle from "./AccentTitle";
import Image from "next/image";

const ASSETS = "/assets/it-solutions/process";

type Step = {
  number: string;
  title: string;
  description: string;
};

const STEPS: Step[] = [
  {
    number: "01",
    title: process.items[0].title,
    description: process.items[0].body,
  },
  {
    number: "02",
    title: process.items[1].title,
    description: process.items[1].body,
  },
  {
    number: "03",
    title: process.items[2].title,
    description: process.items[2].body,
  },
  {
    number: "04",
    title: process.items[3].title,
    description: process.items[3].body,
  },
  {
    number: "05",
    title: process.items[4].title,
    description: process.items[4].body,
  },
  {
    number: "06",
    title: process.items[5].title,
    description: process.items[5].body,
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-[10px]">
      <span className="relative block size-3 shrink-0" aria-hidden>
        <Image
          src={`${ASSETS}/eyebrow-star.svg`}
          alt={imgLabel(`${ASSETS}/eyebrow-star.svg`)} title={imgLabel(`${ASSETS}/eyebrow-star.svg`)}
          width={11.4127}
          height={10.8541}
          className="absolute left-[0.29px] top-0 block h-[10.85px] w-[11.41px] max-w-none"
        />
      </span>
      <p className="font-inter text-[13px] font-semibold uppercase leading-[1.5] tracking-[1.56px] text-[#d9b88e]">
        {children}
      </p>
    </div>
  );
}

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="relative w-full overflow-hidden bg-[#15110d]"
    >
      <div className="relative its-container">
        {/* Glow ellipse */}
        <Image
          src={`${ASSETS}/glow-ellipse.svg`}
          alt={imgLabel(`${ASSETS}/glow-ellipse.svg`)} title={imgLabel(`${ASSETS}/glow-ellipse.svg`)}
          aria-hidden
          width={1000}
          height={700}
          className="pointer-events-none absolute left-[30%] top-[-200px] block h-[700px] w-[1000px] max-w-none xl:left-[700px]"
        />

        <div className="relative flex flex-col gap-10 py-16 md:gap-12 md:py-20 xl:gap-16 xl:py-[120px]">
          {/* Header row */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="flex w-full flex-col gap-5 lg:max-w-[640px]">
              <Eyebrow>{process.label}</Eyebrow>
              <h2 className="font-jakarta text-[34px] font-bold leading-[1.08] tracking-[-0.85px] text-white md:text-[44px] md:tracking-[-1.1px] xl:text-[52px] xl:tracking-[-1.3px]">
                <AccentTitle title={process.title} accent="Idea to Launch" className="font-instrument text-[40px] font-normal italic text-[#d9b88e] md:text-[52px] xl:text-[62px]" />
              </h2>
            </div>
            <div className="flex w-full flex-col items-start gap-6 lg:w-[340px] lg:shrink-0 xl:w-[420px]">
              <p className="font-inter text-[16px] font-normal leading-[1.6] text-[#a8998b] xl:text-[17px]">
                {process.intro.join(" ")}
              </p>
              <a title="See our development process"
                href="#process-steps"
                className="inline-flex items-center gap-[10px] rounded-full border border-[#ffffff59] px-7 py-[17px] font-jakarta text-[16px] font-semibold leading-[1.5] text-white transition-colors hover:border-[#c49a6c] hover:bg-[#c49a6c] hover:text-[#15110d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9b88e]"
              >
                <span>See our development process</span>
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Horizontal connecting line (desktop) */}
            <div
              data-reveal="line"
              className="absolute left-0 top-[31px] hidden h-[2px] w-full bg-gradient-to-r from-[#c49a6ce6] to-[#c49a6c26] lg:block"
              aria-hidden
            />
            <ol id="process-steps" className="relative flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-4 xl:gap-5">
              {STEPS.map((step, index) => {
                const isFirst = index === 0;
                const isLast = index === STEPS.length - 1;
                return (
                  <li
                    key={step.number}
                    className="relative flex min-w-0 flex-row items-start gap-5 lg:flex-1 lg:flex-col lg:gap-4"
                  >
                    {/* Vertical connecting line (mobile / tablet) */}
                    {!isLast && (
                      <span
                        className="absolute bottom-[-32px] left-[31px] top-16 w-[2px] bg-[#c49a6c80] lg:hidden"
                        aria-hidden
                      />
                    )}
                    <span
                      className={`relative flex size-16 shrink-0 items-center justify-center rounded-full font-jakarta text-[18px] font-bold leading-[1.5] ${
                        isFirst
                          ? "bg-[#c49a6c] text-[#15110d]"
                          : "border-[1.5px] border-[#c49a6c] bg-[#15110d] text-[#d9b88e]"
                      }`}
                    >
                      {step.number}
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col gap-2 pt-1 lg:w-full lg:flex-none lg:gap-4 lg:pt-0 xl:max-w-[180px]">
                      <h3 className="font-jakarta text-[18px] font-bold leading-[1.5] tracking-[-0.19px] text-white lg:text-[17px] xl:text-[19px]">
                        {step.title}
                      </h3>
                      <p className="font-inter text-[14px] font-normal leading-[1.6] text-[#a8998b]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
