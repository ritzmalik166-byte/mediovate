import { imgLabel } from "@/lib/imgLabel";
import Image from "next/image";

const ASSETS = "/assets/it-solutions/engagement";

type Model = {
  title: string;
  description: string;
  bestFor: string;
  dark?: boolean;
  icon: {
    src: string;
    width: number;
    height: number;
    /** Offset of the exported vector inside the 26px icon box. */
    position: string;
  };
};

const MODELS: Model[] = [
  {
    title: "Fixed-price project",
    description:
      "We agree on the features, cost and delivery date before work begins, and you pay the price we quoted.",
    bestFor: "Projects with a clear, stable scope",
    icon: {
      src: `${ASSETS}/icon-file-check.svg`,
      width: 20.5833,
      height: 23.8333,
      position: "left-[2.17px] top-[1.08px]",
    },
  },
  {
    title: "Dedicated development team",
    description:
      "A full team works only on your product and reports directly to you, month after month.",
    bestFor: "Long-term products and evolving requirements",
    dark: true,
    icon: {
      src: `${ASSETS}/icon-users.svg`,
      width: 23.8333,
      height: 21.6667,
      position: "left-[1.08px] top-[2.17px]",
    },
  },
  {
    title: "Hire developers",
    description:
      "Add individual developers to your in-house team by the hour or month when you need a specific skill.",
    bestFor: "Extra capacity or niche expertise",
    icon: {
      src: `${ASSETS}/icon-user-plus.svg`,
      width: 23.8333,
      height: 21.6667,
      position: "left-[1.08px] top-[2.17px]",
    },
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
          className="absolute left-[0.29px] top-0 max-w-none"
        />
      </span>
      <p className="font-inter text-[13px] font-semibold uppercase leading-[1.5] tracking-[1.56px] text-[#8e6339]">
        {children}
      </p>
    </div>
  );
}

function ModelCard({ model }: { model: Model }) {
  const dark = Boolean(model.dark);

  return (
    <li
      className={`relative flex flex-col items-start gap-5 overflow-hidden rounded-[26px] p-7 sm:p-9 md:last:col-span-2 lg:min-h-[492px] lg:last:col-span-1 ${
        dark ? "bg-[#15110d]" : "border border-[#e9e0d5] bg-[#faf6f0]"
      }`}
    >
      {dark ? (
        <Image
          src={`${ASSETS}/star-motif.svg`}
          alt={imgLabel(`${ASSETS}/star-motif.svg`)} title={imgLabel(`${ASSETS}/star-motif.svg`)}
          aria-hidden
          width={216.593}
          height={207.014}
          className="pointer-events-none absolute right-[-54px] top-[-73px] max-w-none"
        />
      ) : null}

      <div
        className={`relative flex size-[54px] shrink-0 items-center justify-center rounded-[16px] ${
          dark ? "bg-[#c49a6c]" : "border border-[#e9e0d5] bg-white"
        }`}
        aria-hidden
      >
        <span className="relative block size-[26px] overflow-hidden">
          <Image
            src={model.icon.src}
            alt={imgLabel(model.icon.src)} title={imgLabel(model.icon.src)}
            width={model.icon.width}
            height={model.icon.height}
            className={`absolute max-w-none ${model.icon.position}`}
          />
        </span>
      </div>

      <h3
        className={`relative font-jakarta text-[22px] font-bold leading-[1.5] tracking-[-0.36px] sm:text-[24px] min-[90rem]:whitespace-nowrap ${
          dark ? "text-white" : "text-[#1c1714]"
        }`}
      >
        {model.title}
      </h3>

      <p
        className={`relative max-w-[310px] font-inter text-[15px] leading-[1.6] ${
          dark ? "text-[#a8998b]" : "text-[#5e544c]"
        }`}
      >
        {model.description}
      </p>

      <div
        className={`relative mt-auto flex w-full flex-col items-start gap-1 rounded-[14px] border px-4 py-[14px] font-inter font-semibold leading-[1.5] ${
          dark
            ? "border-[#ffffff1a] bg-[#ffffff0f]"
            : "border-[#e9e0d5] bg-white"
        }`}
      >
        <p
          className={`text-[11px] uppercase tracking-[1.1px] ${
            dark ? "text-[#d9b88e]" : "text-[#8e6339]"
          }`}
        >
          Best for
        </p>
        <p
          className={`max-w-[270px] text-[15px] ${
            dark ? "text-white" : "text-[#1c1714]"
          }`}
        >
          {model.bestFor}
        </p>
      </div>
    </li>
  );
}

export default function EngagementModelsSection() {
  return (
    <section id="engagement" className="bg-white">
      <div className="its-container">
        <div className="flex flex-col gap-10 py-16 md:gap-12 md:py-20 xl:gap-16 xl:py-[120px]">
          <div className="flex flex-col items-center gap-5 text-center">
            <Eyebrow>Engagement models</Eyebrow>
            <h2 className="font-jakarta text-[34px] font-bold leading-[1.08] tracking-[-1.3px] text-[#1c1714] md:text-[44px] xl:text-[52px]">
              Flexible ways to{" "}
              <span className="font-instrument text-[40px] font-normal italic text-[#8e6339] md:text-[52px] xl:text-[62px]">
                work with us
              </span>
            </h2>
            <p className="max-w-[560px] font-inter text-[16px] leading-[1.6] text-[#5e544c] xl:text-[17px]">
              Choose the model that fits your budget, your timeline and how
              involved you want to be.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:gap-6">
            {MODELS.map((model) => (
              <ModelCard key={model.title} model={model} />
            ))}
          </ul>

          <div className="flex justify-center">
            <a title="Discuss your requirements"
              href="#contact"
              className="inline-flex min-h-11 items-center gap-[10px] rounded-full bg-[#8e6339] px-7 py-[17px] font-jakarta text-[16px] font-semibold leading-[1.5] text-white transition-colors hover:bg-[#15110d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e6339]"
            >
              <span>Discuss your requirements</span>
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
