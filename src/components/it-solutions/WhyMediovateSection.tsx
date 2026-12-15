import Image from "next/image";

const ASSETS = "/assets/it-solutions/why";

type Reason = {
  title: string;
  description: string;
  icon: { src: string; width: number; height: number };
};

const REASONS: Reason[] = [
  {
    title: "Built around your business",
    description:
      "We start with your goals, users and processes before we suggest any technology.",
    icon: { src: `${ASSETS}/icon-target.svg`, width: 20.1667, height: 20.1667 },
  },
  {
    title: "Transparent pricing and timelines",
    description:
      "You get a detailed estimate up front and regular progress updates, with no surprise invoices along the way.",
    icon: { src: `${ASSETS}/icon-receipt-text.svg`, width: 22, height: 22 },
  },
  {
    title: "One complete team",
    description:
      "Designers, developers, testers and project managers work on your product together as a single team.",
    icon: {
      src: `${ASSETS}/icon-users-round.svg`,
      width: 20.1667,
      height: 18.3333,
    },
  },
  {
    title: "Agile delivery",
    description:
      "We ship work in short sprints, so you can review progress and adjust priorities every two weeks.",
    icon: {
      src: `${ASSETS}/icon-iteration-cw.svg`,
      width: 16.5,
      height: 20.1667,
    },
  },
  {
    title: "Quality and security as standard",
    description:
      "Code reviews, automated testing and secure coding practices are part of every project we deliver.",
    icon: {
      src: `${ASSETS}/icon-shield-check.svg`,
      width: 16.5,
      height: 20.1697,
    },
  },
  {
    title: "Support after launch",
    description:
      "Our team stays with you for maintenance, updates and new features once your product is live.",
    icon: {
      src: `${ASSETS}/icon-life-buoy.svg`,
      width: 20.1667,
      height: 20.1667,
    },
  },
];

const AVATAR_COLORS = ["bg-[#c49a6c]", "bg-[#8e6339]", "bg-[#d9b88e]", "bg-[#5e544c]"];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-[10px]">
      <span className="relative block size-3 shrink-0" aria-hidden>
        <Image
          src={`${ASSETS}/eyebrow-star.svg`}
          alt=""
          width={11.4127}
          height={10.8541}
          className="absolute left-[0.29px] top-0 block h-[10.85px] w-[11.41px] max-w-none"
        />
      </span>
      <p className="font-inter text-[13px] font-semibold uppercase leading-[1.5] tracking-[1.56px] text-[#8e6339]">
        {children}
      </p>
    </div>
  );
}

function ReasonCard({ reason }: { reason: Reason }) {
  return (
    <li className="flex items-start gap-[18px] rounded-[20px] border border-[#e9e0d5] bg-[#faf6f0] p-5 sm:p-[26px] xl:min-h-[172px]">
      <span
        className="flex shrink-0 rounded-[14px] border border-[#e9e0d5] bg-white p-3"
        aria-hidden
      >
        <span className="flex size-[22px] items-center justify-center overflow-hidden">
          <Image
            src={reason.icon.src}
            alt=""
            width={reason.icon.width}
            height={reason.icon.height}
            className="block max-w-none shrink-0"
            style={{ width: reason.icon.width, height: reason.icon.height }}
          />
        </span>
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-2 xl:max-w-[270px]">
        <h3 className="font-jakarta text-[17px] font-bold leading-[1.5] tracking-[-0.18px] text-[#1c1714] sm:text-[18px]">
          {reason.title}
        </h3>
        <p className="font-inter text-[14px] font-normal leading-[1.55] text-[#5e544c]">
          {reason.description}
        </p>
      </div>
    </li>
  );
}

export default function WhyMediovateSection() {
  return (
    <section id="why-mediovate" className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[120px]">
        <div className="flex flex-col gap-10 py-16 md:gap-12 md:py-20 xl:gap-16 xl:py-[120px]">
          {/* Header row */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="flex w-full flex-col gap-5 lg:max-w-[600px]">
              <Eyebrow>Why Mediovate</Eyebrow>
              <h2 className="font-jakarta text-[34px] font-bold leading-[1.08] tracking-[-0.85px] text-[#1c1714] md:text-[44px] md:tracking-[-1.1px] xl:text-[52px] xl:tracking-[-1.3px]">
                Why businesses{" "}
                <span className="font-instrument text-[40px] font-normal italic text-[#8e6339] md:text-[52px] xl:text-[62px]">
                  choose
                </span>{" "}
                Mediovate
              </h2>
            </div>
            <div className="flex w-full flex-col items-start gap-6 lg:w-[360px] lg:shrink-0 xl:w-[440px]">
              <p className="font-inter text-[16px] font-normal leading-[1.6] text-[#5e544c] xl:text-[17px]">
                We pair technical depth with clear communication, so you always
                know what is being built, when it will be ready and what it will
                cost.
              </p>
              <a
                href="#why-mediovate"
                className="inline-flex items-center gap-[10px] rounded-full border border-[#1c1714] px-7 py-[17px] font-jakarta text-[16px] font-semibold leading-[1.5] text-[#1c1714] transition-colors hover:bg-[#1c1714] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e6339]"
              >
                <span>Learn more about us</span>
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>

          {/* Body */}
          <div className="flex flex-col gap-5 xl:flex-row xl:items-stretch">
            <div className="relative flex h-[420px] w-full shrink-0 flex-col justify-end overflow-hidden rounded-[24px] p-4 sm:h-[480px] sm:p-6 xl:h-auto xl:min-h-[556px] xl:w-[380px]">
              <Image
                src={`${ASSETS}/team-image.png`}
                alt="Two colleagues celebrating with a high five in the office"
                fill
                sizes="(min-width: 1280px) 380px, 100vw"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#15110d00] from-50% to-[#15110dd9]"
                aria-hidden
              />
              <div className="relative flex w-full flex-col gap-[10px] rounded-[18px] bg-[#fffffff5] p-5 sm:max-w-[332px] xl:max-w-none">
                <div className="flex items-start" aria-hidden>
                  {AVATAR_COLORS.map((color, index) => (
                    <span
                      key={color}
                      className={`size-[34px] shrink-0 rounded-full border-2 border-white ${color} ${
                        index < AVATAR_COLORS.length - 1 ? "-mr-2" : ""
                      }`}
                    />
                  ))}
                </div>
                <p className="font-inter text-[14px] font-semibold leading-[1.45] text-[#1c1714]">
                  Designers, developers, testers and project managers on one
                  team.
                </p>
              </div>
            </div>

            <ul className="grid min-w-0 flex-1 grid-cols-1 gap-5 md:grid-cols-2">
              {REASONS.map((reason) => (
                <ReasonCard key={reason.title} reason={reason} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
