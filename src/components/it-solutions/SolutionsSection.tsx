import Image from "next/image";

const ASSETS = "/assets/it-solutions/solutions";

type IconSpec = {
  src: string;
  /** Intrinsic size of the exported SVG. */
  width: number;
  height: number;
  /** Offset of the SVG inside its 24px icon box (from the Figma insets). */
  left: number;
  top: number;
};

type Solution = {
  title: string;
  text: string;
  linkLabel: string;
  href: string;
  icon: IconSpec;
  dark?: boolean;
};

const SOLUTIONS: Solution[] = [
  {
    title: "Startup IT solutions",
    text: "Validate your idea with an MVP, launch quickly and grow the product as real users arrive.",
    linkLabel: "See startup solutions",
    href: "#services",
    icon: { src: `${ASSETS}/icon-rocket.svg`, width: 21.5, height: 21.5, left: 1.5, top: 1 },
    dark: true,
  },
  {
    title: "Enterprise IT solutions",
    text: "Modernize legacy systems, connect scattered tools and give large teams secure software that handles heavy workloads.",
    linkLabel: "See enterprise solutions",
    href: "#services",
    icon: { src: `${ASSETS}/icon-building.svg`, width: 22, height: 20, left: 1, top: 2 },
  },
  {
    title: "Digital transformation",
    text: "Move paper-based and spreadsheet-driven work into connected digital systems that your whole organization can use.",
    linkLabel: "Start your transformation",
    href: "#contact",
    icon: { src: `${ASSETS}/icon-refresh-ccw-dot.svg`, width: 20, height: 20, left: 2, top: 2 },
  },
  {
    title: "Business process automation",
    text: "Cut repetitive manual work with workflows, integrations and AI that take care of routine tasks for your team.",
    linkLabel: "Automate your processes",
    href: "#contact",
    icon: { src: `${ASSETS}/icon-workflow.svg`, width: 20, height: 20, left: 2, top: 2 },
  },
  {
    title: "Custom software solutions",
    text: "Get software designed around your exact process when off-the-shelf products force too many compromises.",
    linkLabel: "Discuss custom software",
    href: "#contact",
    icon: { src: `${ASSETS}/icon-puzzle.svg`, width: 24, height: 24, left: 0, top: 0 },
  },
  {
    title: "SaaS solutions",
    text: "Plan, build and scale a subscription product with multi-tenant architecture, billing and analytics in place from the start.",
    linkLabel: "Build your SaaS product",
    href: "#contact",
    icon: { src: `${ASSETS}/icon-layers.svg`, width: 22.0165, height: 21.9984, left: 1, top: 1 },
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-[10px]">
      <span className="relative block size-3 shrink-0" aria-hidden>
        <Image
          src={`${ASSETS}/eyebrow-star.svg`}
          alt=""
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

function SolutionCard({ solution }: { solution: Solution }) {
  const { title, text, linkLabel, href, icon, dark } = solution;

  return (
    <li
      className={`group relative flex flex-col items-start gap-4 rounded-[22px] p-6 transition-colors sm:p-8 xl:min-h-[316px] ${
        dark
          ? "bg-[#15110d] hover:bg-[#1c1714]"
          : "border border-[#e9e0d5] bg-white hover:border-[#c49a6c]"
      }`}
    >
      <div className="flex w-full items-center justify-between">
        <span
          className={`flex shrink-0 items-start rounded-[14px] p-3 ${
            dark ? "bg-[#c49a6c]" : "bg-[#f3e9dd]"
          }`}
          aria-hidden
        >
          <span className="relative block size-6 overflow-hidden">
            <Image
              src={icon.src}
              alt=""
              width={icon.width}
              height={icon.height}
              className="absolute max-w-none"
              style={{ left: icon.left, top: icon.top, width: icon.width, height: icon.height }}
            />
          </span>
        </span>
        <span
          className={`flex shrink-0 items-start rounded-full border p-[10px] transition-colors ${
            dark
              ? "border-[#ffffff33] group-hover:border-[#d9b88e]"
              : "border-[#e9e0d5] group-hover:border-[#8e6339]"
          }`}
          aria-hidden
        >
          <Image
            src={`${ASSETS}/${dark ? "icon-arrow-up-right-light" : "icon-arrow-up-right-dark"}.svg`}
            alt=""
            width={18}
            height={18}
            className="block max-w-none"
          />
        </span>
      </div>

      <h3
        className={`font-jakarta text-[20px] font-bold leading-[1.5] tracking-[-0.33px] sm:text-[22px] ${
          dark ? "text-white" : "text-[#1c1714]"
        }`}
      >
        {title}
      </h3>
      <p
        className={`font-inter text-[15px] font-normal leading-[1.58] ${
          dark ? "text-[#a8998b]" : "text-[#5e544c]"
        }`}
      >
        {text}
      </p>

      <div className="min-h-px w-full flex-1" aria-hidden />

      <a
        href={href}
        className={`inline-flex min-h-11 items-center gap-2 rounded-[6px] font-jakarta text-[14px] font-semibold leading-[1.5] outline-none transition-colors after:absolute after:inset-0 after:rounded-[22px] after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 xl:min-h-0 ${
          dark
            ? "text-[#d9b88e] hover:text-white focus-visible:after:outline-[#d9b88e]"
            : "text-[#8e6339] hover:text-[#1c1714] focus-visible:after:outline-[#8e6339]"
        }`}
      >
        <span>{linkLabel}</span>
        <span aria-hidden>→</span>
      </a>
    </li>
  );
}

export default function SolutionsSection() {
  return (
    <section id="solutions" className="bg-[#faf6f0]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[120px]">
        <div className="flex flex-col gap-12 py-16 md:py-20 lg:flex-row lg:items-start lg:gap-12 xl:gap-20 xl:py-[120px]">
          {/* Left column */}
          <div className="flex w-full flex-col items-start gap-6 lg:sticky lg:top-28 lg:w-[320px] lg:shrink-0 xl:w-[380px] xl:gap-7">
            <Eyebrow>Solutions</Eyebrow>

            <h2 className="font-jakarta text-[32px] font-bold leading-[1.1] tracking-[-0.8px] text-[#1c1714] md:text-[40px] md:tracking-[-1px] xl:text-[46px] xl:tracking-[-1.15px]">
              Solutions for the{" "}
              <span className="font-instrument text-[40px] font-normal italic leading-[1.1] text-[#8e6339] md:text-[50px] xl:text-[58px]">
                challenges
              </span>{" "}
              your business faces
            </h2>

            <p className="max-w-[560px] font-inter text-[16px] font-normal leading-[1.6] text-[#5e544c] lg:max-w-none xl:text-[17px]">
              Start here if you know what needs to change in your business but
              haven&apos;t picked the technology yet. We&apos;ll recommend the
              right approach.
            </p>

            <a
              href="#services"
              className="inline-flex items-center gap-[10px] rounded-full bg-[#8e6339] px-7 py-[17px] font-jakarta text-[16px] font-semibold leading-[1.5] text-white outline-none transition-colors hover:bg-[#1c1714] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e6339]"
            >
              <span>Explore all solutions</span>
              <span aria-hidden>→</span>
            </a>

            <div className="flex w-full max-w-[380px] items-center gap-3 rounded-[16px] border border-[#e9e0d5] bg-white px-[18px] py-4">
              <span
                className="relative block size-[22px] shrink-0 overflow-hidden"
                aria-hidden
              >
                <Image
                  src={`${ASSETS}/icon-message-circle-question.svg`}
                  alt=""
                  width={20.1667}
                  height={20.1668}
                  className="absolute left-[0.92px] top-[0.92px] size-[20.1667px] max-w-none"
                />
              </span>
              <p className="min-w-0 flex-1 font-inter text-[14px] font-normal leading-[1.5] text-[#5e544c]">
                Not sure which service you need? Our experts can help you
                decide.
              </p>
            </div>
          </div>

          {/* Solution cards */}
          <ul className="grid min-w-0 flex-1 grid-cols-1 gap-5 sm:grid-cols-2 min-[90rem]:grid-cols-[350px_350px]">
            {SOLUTIONS.map((solution) => (
              <SolutionCard key={solution.title} solution={solution} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
