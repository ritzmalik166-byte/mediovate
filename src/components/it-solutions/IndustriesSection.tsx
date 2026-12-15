import Image from "next/image";

const ASSETS = "/assets/it-solutions/industries";

type IndustryIcon = {
  src: string;
  width: number;
  height: number;
  /** Offset of the exported vector inside the 20px icon box (from the Figma insets). */
  left: number;
  top: number;
};

type Industry = {
  title: string;
  description: string;
  examples: string;
  image: string;
  icon: IndustryIcon;
};

const ROW_ONE: Industry[] = [
  {
    title: "Healthcare",
    description:
      "Patient-facing apps and clinic software that keep sensitive health data secure.",
    examples:
      "Telemedicine apps · Appointment booking · Patient portals · Clinic management",
    image: `${ASSETS}/healthcare.png`,
    icon: {
      src: `${ASSETS}/icon-heart-pulse.svg`,
      width: 18.3334,
      height: 15.8465,
      left: 0.83,
      top: 2.49,
    },
  },
  {
    title: "Education",
    description:
      "Learning platforms that keep students engaged and reduce admin work for teachers.",
    examples: "LMS · Online courses · Exam and assessment tools",
    image: `${ASSETS}/education.png`,
    icon: {
      src: `${ASSETS}/icon-graduation-cap.svg`,
      width: 18.346,
      height: 13.3336,
      left: 0.83,
      top: 3.33,
    },
  },
  {
    title: "Real estate",
    description:
      "Property platforms that turn online browsing into site visits and bookings.",
    examples: "Listing portals · Broker CRMs · Property management",
    image: `${ASSETS}/real-estate.png`,
    icon: {
      src: `${ASSETS}/icon-building.svg`,
      width: 15,
      height: 18.3333,
      left: 2.5,
      top: 0.83,
    },
  },
];

const ROW_TWO: Industry[] = [
  {
    title: "E-commerce and retail",
    description:
      "Online stores and retail systems that keep inventory, orders and customers in sync.",
    examples: "Storefronts · Marketplaces · POS and inventory",
    image: `${ASSETS}/ecommerce-retail.png`,
    icon: {
      src: `${ASSETS}/icon-store.svg`,
      width: 18.3371,
      height: 17.5,
      left: 0.83,
      top: 0.83,
    },
  },
  {
    title: "Finance and banking",
    description:
      "Financial apps with security, compliance and audit trails built in from the start.",
    examples: "Payment apps · Loan management · Fraud detection",
    image: `${ASSETS}/finance-banking.png`,
    icon: {
      src: `${ASSETS}/icon-landmark.svg`,
      width: 20,
      height: 20,
      left: 0,
      top: 0,
    },
  },
  {
    title: "Travel and hospitality",
    description:
      "Booking and guest experience software that works across devices and time zones.",
    examples: "Booking engines · Hotel management · Itinerary apps",
    image: `${ASSETS}/travel-hospitality.png`,
    icon: {
      src: `${ASSETS}/icon-plane.svg`,
      width: 20,
      height: 20,
      left: 0,
      top: 0,
    },
  },
  {
    title: "Manufacturing",
    description:
      "Systems that connect the shop floor, inventory and management reporting.",
    examples: "ERP · Inventory tracking · Production planning",
    image: `${ASSETS}/manufacturing.png`,
    icon: {
      src: `${ASSETS}/icon-factory.svg`,
      width: 20,
      height: 20,
      left: 0,
      top: 0,
    },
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

function IndustryTile({
  industry,
  featured = false,
  sizes,
  className = "",
}: {
  industry: Industry;
  featured?: boolean;
  sizes: string;
  className?: string;
}) {
  const { icon } = industry;
  return (
    <li
      className={`relative flex flex-col items-start justify-end gap-[10px] overflow-hidden rounded-[24px] p-6 pt-[88px] sm:p-7 sm:pt-[88px] ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[24px]"
        aria-hidden
      >
        <Image
          src={industry.image}
          alt=""
          fill
          sizes={sizes}
          className="rounded-[24px] object-cover"
        />
        <div className="absolute inset-0 rounded-[24px] bg-linear-to-b from-[#15110d26] via-[#15110d99] via-40% to-[#15110df5]" />
      </div>

      <div
        className="absolute left-6 top-6 flex items-start rounded-[12px] border border-[#ffffff33] bg-[#ffffff24] p-[10px] sm:left-7 sm:top-7"
        aria-hidden
      >
        <span className="relative block size-5 shrink-0 overflow-hidden">
          <Image
            src={icon.src}
            alt=""
            width={icon.width}
            height={icon.height}
            className="absolute max-w-none"
            style={{
              left: icon.left,
              top: icon.top,
              width: icon.width,
              height: icon.height,
            }}
          />
        </span>
      </div>

      <h3
        className={`relative w-full font-jakarta font-bold leading-[1.5] text-white ${
          featured
            ? "text-[24px] tracking-[-0.36px] md:text-[30px] md:tracking-[-0.45px]"
            : "text-[22px] tracking-[-0.33px]"
        }`}
      >
        {industry.title}
      </h3>
      <p className="relative w-full font-inter text-[14px] font-normal leading-[1.55] text-[#e4d9ce]">
        {industry.description}
      </p>
      <p className="relative w-full font-inter text-[12px] font-medium leading-[1.5] text-[#d9b88e]">
        {industry.examples}
      </p>
      <a
        href="#contact"
        aria-label={`Know more about ${industry.title}`}
        className="relative -mb-3 flex min-h-[44px] items-center gap-2 rounded-[6px] pt-[6px] font-jakarta text-[14px] font-semibold leading-[1.5] text-white transition-colors hover:text-[#d9b88e] focus-visible:text-[#d9b88e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9b88e] xl:mb-0 xl:min-h-0"
      >
        <span>Know more</span>
        <span aria-hidden>→</span>
      </a>
    </li>
  );
}

export default function IndustriesSection() {
  return (
    <section id="industries" className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[120px]">
        <div className="flex flex-col gap-10 py-16 md:gap-12 md:py-20 xl:gap-16 xl:py-[120px]">
          {/* Header row */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="flex w-full max-w-[640px] flex-col items-start gap-5">
              <Eyebrow>Industries</Eyebrow>
              <h2 className="font-jakarta text-[34px] font-bold leading-[1.08] tracking-[-0.85px] text-[#1c1714] md:text-[44px] md:tracking-[-1.1px] xl:text-[52px] xl:tracking-[-1.3px]">
                Software built for the way{" "}
                <span className="font-instrument text-[40px] font-normal italic leading-[1.08] text-[#8e6339] md:text-[52px] xl:text-[62px]">
                  your industry
                </span>{" "}
                works
              </h2>
            </div>
            <div className="flex w-full max-w-[560px] flex-col items-start gap-6 lg:w-[420px] lg:max-w-none lg:shrink-0">
              <p className="font-inter text-[16px] font-normal leading-[1.6] text-[#5e544c] xl:text-[17px]">
                Every industry has its own rules, users and data. We bring that
                understanding into the first planning call, so your product
                fits from day one.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-[10px] rounded-full border border-[#1c1714] px-7 py-[17px] font-jakarta text-[16px] font-semibold leading-[1.5] text-[#1c1714] transition-colors hover:bg-[#1c1714] hover:text-white focus-visible:bg-[#1c1714] focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e6339]"
              >
                <span>View all industries</span>
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>

          {/* Industry tiles */}
          <div className="flex flex-col gap-5">
            <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-[520fr_330fr_310fr]">
              {ROW_ONE.map((industry, index) => (
                <IndustryTile
                  key={industry.title}
                  industry={industry}
                  featured={index === 0}
                  sizes="(min-width: 1280px) 520px, (min-width: 768px) 50vw, 100vw"
                  className={`min-h-[360px] xl:min-h-[420px] ${
                    index === 0 ? "md:col-span-2 lg:col-span-1" : ""
                  }`}
                />
              ))}
            </ul>
            <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
              {ROW_TWO.map((industry) => (
                <IndustryTile
                  key={industry.title}
                  industry={industry}
                  sizes="(min-width: 1280px) 285px, (min-width: 768px) 50vw, 100vw"
                  className="min-h-[340px] xl:min-h-[380px]"
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
