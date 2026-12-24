import Image from "next/image";
import Link from "next/link";

const ASSETS = "/assets/it-solutions/services";

type IconAsset = {
  src: string;
  width: number;
  height: number;
};

type Service = {
  number: string;
  title: string;
  description: string;
  chips: string[];
  linkLabel: string;
  href: string;
  icon: IconAsset;
};

type FeaturedService = Service & {
  theme: "dark" | "light";
  image: string;
};

const FEATURED_SERVICES: FeaturedService[] = [
  {
    theme: "dark",
    number: "01",
    title: "Mobile app development",
    description:
      "We build iOS, Android and cross-platform apps that load quickly, feel natural on every device and are ready for app store approval.",
    chips: ["iOS", "Android", "Flutter", "React Native"],
    linkLabel: "Explore mobile app development",
    href: "/it-solutions/services/mobile-app-development",
    icon: {
      src: `${ASSETS}/icon-smartphone.svg`,
      width: 15.1667,
      height: 23.8333,
    },
    image: `${ASSETS}/mobile-app-development.png`,
  },
  {
    theme: "light",
    number: "02",
    title: "Web development",
    description:
      "From company websites to data-heavy web applications, we write clean, scalable code with React, Angular, Node.js, Python and other proven frameworks.",
    chips: ["Website development", "Web applications", "ReactJS", "Node.js"],
    linkLabel: "Explore web development",
    href: "/it-solutions/services/web-development",
    icon: { src: `${ASSETS}/icon-code-xml.svg`, width: 26, height: 26 },
    image: `${ASSETS}/web-development.png`,
  },
];

const SERVICES: Service[] = [
  {
    number: "03",
    title: "E-commerce and CMS development",
    description:
      "We set up online stores, marketplaces and content platforms that your team can update without calling a developer for every change.",
    chips: ["Shopify", "Magento", "WordPress", "Marketplaces"],
    linkLabel: "Explore e-commerce development",
    href: "/it-solutions/services/ecommerce-cms-development",
    icon: {
      src: `${ASSETS}/icon-shopping-cart.svg`,
      width: 23.7792,
      height: 23.8098,
    },
  },
  {
    number: "04",
    title: "Custom software development",
    description:
      "When ready-made tools stop fitting your process, we build CRM, ERP, SaaS and other business software that matches how your team actually works.",
    chips: ["Enterprise software", "CRM", "ERP", "SaaS products"],
    linkLabel: "Explore custom software",
    href: "/it-solutions/services/custom-software-development",
    icon: {
      src: `${ASSETS}/icon-blocks.svg`,
      width: 23.8333,
      height: 23.8333,
    },
  },
  {
    number: "05",
    title: "Emerging technologies",
    description:
      "We bring AI chatbots, voice agents, cloud infrastructure and automated testing into products that need to do more with less manual effort.",
    chips: ["AI development", "AI chatbots", "AWS cloud", "Selenium testing"],
    linkLabel: "Explore emerging technologies",
    href: "/it-solutions/services/emerging-technologies",
    icon: { src: `${ASSETS}/icon-cpu.svg`, width: 23.8333, height: 23.8333 },
  },
  {
    number: "06",
    title: "Influencer marketing",
    description:
      "We match your brand with the right creators on Instagram, YouTube and LinkedIn, then run the campaign end to end, from briefs and contracts to content approval and results reporting.",
    chips: ["Instagram", "YouTube", "Creator campaigns", "UGC content"],
    linkLabel: "Explore influencer marketing",
    href: "/it-solutions/services/influencer-marketing",
    icon: {
      src: `${ASSETS}/icon-megaphone.svg`,
      width: 23.8333,
      height: 23.8333,
    },
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-[10px]">
      <span className="relative block size-[12px] shrink-0" aria-hidden>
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

/** Icon tile: padded rounded square holding a centered icon inside a fixed box. */
function IconTile({
  icon,
  boxSize = 26,
  className,
}: {
  icon: IconAsset;
  boxSize?: number;
  className: string;
}) {
  return (
    <div className={`flex shrink-0 items-start rounded-[16px] ${className}`}>
      <span
        className="flex shrink-0 items-center justify-center overflow-hidden"
        style={{ width: boxSize, height: boxSize }}
        aria-hidden
      >
        <Image
          src={icon.src}
          alt=""
          width={icon.width}
          height={icon.height}
          className="max-w-none shrink-0"
          style={{ width: icon.width, height: icon.height }}
        />
      </span>
    </div>
  );
}

function Chips({
  items,
  chipClassName,
  className,
}: {
  items: string[];
  chipClassName: string;
  className?: string;
}) {
  return (
    <ul className={`flex w-full flex-wrap content-start items-start gap-[8px] ${className ?? ""}`}>
      {items.map((chip) => (
        <li
          key={chip}
          className={`rounded-full border px-[14px] py-[7px] font-inter text-[13px] font-medium leading-[1.5] ${chipClassName}`}
        >
          {chip}
        </li>
      ))}
    </ul>
  );
}

function ExploreLink({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className: string;
}) {
  return (
    <Link
      href={href}
      className={`group/link inline-flex min-h-[44px] items-center gap-[8px] rounded-[6px] font-jakarta text-[15px] font-semibold leading-[1.5] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 xl:min-h-0 ${className}`}
    >
      <span>{label}</span>
      <span
        aria-hidden
        className="transition-transform group-hover/link:translate-x-1"
      >
        →
      </span>
    </Link>
  );
}

function FeaturedCard({ service }: { service: FeaturedService }) {
  const dark = service.theme === "dark";
  return (
    <li
      className={`flex min-w-0 flex-col overflow-hidden rounded-[24px] sm:flex-row xl:h-[490px] ${
        dark ? "bg-[#15110d]" : "border border-[#e6d3bd] bg-[#f3e9dd]"
      }`}
    >
      <div className="flex min-w-0 flex-1 flex-col items-start gap-[18px] p-6 sm:p-[36px]">
        <div className="flex w-full items-center justify-between">
          <IconTile
            icon={service.icon}
            className={
              dark
                ? "bg-[#c49a6c] p-[14px]"
                : "border border-[#e6d3bd] bg-white p-[14px]"
            }
          />
          <p
            className={`font-jakarta text-[15px] font-semibold leading-[1.5] ${
              dark ? "text-[#c49a6c]" : "text-[#a97c50]"
            }`}
          >
            {service.number}
          </p>
        </div>
        <h3
          className={`w-full font-jakarta text-[26px] font-bold leading-[1.5] tracking-[-0.6px] md:text-[30px] xl:max-w-[300px] ${
            dark ? "text-white" : "text-[#1c1714]"
          }`}
        >
          {service.title}
        </h3>
        <p
          className={`w-full font-inter text-[15px] font-normal leading-[1.6] xl:max-w-[300px] ${
            dark ? "text-[#a8998b]" : "text-[#5e544c]"
          }`}
        >
          {service.description}
        </p>
        <Chips
          items={service.chips}
          className="xl:max-w-[300px]"
          chipClassName={
            dark
              ? "border-[#ffffff1f] bg-[#ffffff0f] text-[#e9dfd4]"
              : "border-[#e9e0d5] bg-white text-[#5e544c]"
          }
        />
        <div className="min-h-px w-full flex-1" />
        <ExploreLink
          href={service.href}
          label={service.linkLabel}
          className={
            dark
              ? "text-[#d9b88e] hover:text-white focus-visible:outline-[#d9b88e]"
              : "text-[#8e6339] hover:text-[#1c1714] focus-visible:outline-[#8e6339]"
          }
        />
      </div>
      <div className="relative h-[220px] w-full shrink-0 sm:h-auto sm:w-[250px] sm:self-stretch">
        <Image
          src={service.image}
          alt=""
          aria-hidden
          fill
          sizes="(min-width: 640px) 250px, 100vw"
          className="pointer-events-none object-cover"
        />
      </div>
    </li>
  );
}

function ServiceCard({
  service,
  className,
}: {
  service: Service;
  className?: string;
}) {
  return (
    <li
      className={`flex min-w-0 flex-col items-start overflow-hidden rounded-[24px] border border-[#e9e0d5] bg-[#faf6f0] p-6 sm:p-[32px] xl:min-h-[400px] ${className ?? ""}`}
    >
      <div className="flex min-h-px w-full flex-1 flex-col items-start gap-[18px]">
        <div className="flex w-full items-center justify-between">
          <IconTile
            icon={service.icon}
            className="border border-[#e9e0d5] bg-white p-[14px]"
          />
          <p className="font-jakarta text-[15px] font-semibold leading-[1.5] text-[#a97c50]">
            {service.number}
          </p>
        </div>
        <h3 className="w-full font-jakarta text-[22px] font-bold leading-[1.5] tracking-[-0.48px] text-[#1c1714] md:text-[24px] xl:max-w-[460px]">
          {service.title}
        </h3>
        <p className="w-full font-inter text-[15px] font-normal leading-[1.6] text-[#5e544c] xl:max-w-[460px]">
          {service.description}
        </p>
        <Chips
          items={service.chips}
          className="xl:max-w-[460px]"
          chipClassName="border-[#e9e0d5] bg-white text-[#5e544c]"
        />
        <div className="min-h-px w-full flex-1" />
        <ExploreLink
          href={service.href}
          label={service.linkLabel}
          className="text-[#8e6339] hover:text-[#1c1714] focus-visible:outline-[#8e6339]"
        />
      </div>
    </li>
  );
}

export default function ServicesSection() {
  return (
    <section id="services" className="w-full bg-white">
      <div className="its-container py-16 md:py-20 xl:py-[120px]">
        <div className="flex flex-col gap-10 md:gap-12 xl:gap-[64px]">
          {/* Header row */}
          <div className="flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
            <div className="flex w-full max-w-[620px] flex-col items-start gap-[20px]">
              <Eyebrow>What we build</Eyebrow>
              <h2 className="font-jakarta text-[34px] font-bold leading-[1.08] tracking-[-1.3px] text-[#1c1714] md:text-[44px] xl:text-[52px]">
                Development services{" "}
                <span className="font-instrument text-[40px] font-normal italic text-[#8e6339] md:text-[52px] xl:text-[62px]">
                  built around
                </span>{" "}
                your goals
              </h2>
            </div>
            <div className="flex w-full max-w-[440px] flex-col items-start gap-[24px]">
              <p className="font-inter text-[16px] font-normal leading-[1.6] text-[#5e544c] md:text-[17px]">
                Whether you need a fast company website or a complex enterprise
                platform, our team handles design, development, testing and
                launch under one roof.
              </p>
              <Link
                href="/it-solutions/services"
                className="inline-flex items-center gap-[10px] rounded-full border border-[#1c1714] px-[28px] py-[17px] font-jakarta text-[16px] font-semibold leading-[1.5] text-[#1c1714] transition-colors hover:bg-[#1c1714] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e6339]"
              >
                <span>View all services</span>
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>

          {/* Service cards */}
          <div className="flex flex-col gap-[20px]">
            <ul className="grid grid-cols-1 gap-[20px] xl:grid-cols-2">
              {FEATURED_SERVICES.map((service) => (
                <FeaturedCard key={service.number} service={service} />
              ))}
            </ul>
            <ul className="grid grid-cols-1 gap-[20px] md:grid-cols-2">
              {SERVICES.map((service) => (
                <ServiceCard key={service.number} service={service} />
              ))}
            </ul>
          </div>

          {/* Specialist callout */}
          <div className="relative flex flex-col items-start gap-6 overflow-hidden rounded-[24px] bg-[#15110d] p-6 sm:px-[32px] sm:py-[28px] lg:flex-row lg:items-center lg:gap-[28px]">
            <IconTile
              icon={{
                src: `${ASSETS}/icon-clipboard-list.svg`,
                width: 21,
                height: 25.6667,
              }}
              boxSize={28}
              className="bg-[#c49a6c] p-[16px]"
            />
            <div className="flex min-w-0 flex-1 flex-col items-start gap-[6px]">
              <h3 className="font-jakarta text-[20px] font-bold leading-[1.5] tracking-[-0.48px] text-white md:text-[24px]">
                Software for market research teams
              </h3>
              <p className="w-full max-w-[640px] font-inter text-[15px] font-normal leading-[1.55] text-[#a8998b]">
                We build survey creation tools, panel management systems and
                fraud detection that keeps your response data clean and
                reliable.
              </p>
            </div>
            <Link
              href="#solutions"
              className="inline-flex max-w-full shrink-0 items-center justify-center gap-[10px] rounded-full bg-[#c49a6c] px-6 py-[17px] text-center font-jakarta text-[15px] font-semibold leading-[1.5] text-[#15110d] transition-colors hover:bg-[#d9b88e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9b88e] sm:px-[28px] sm:text-[16px]"
            >
              <span>See research software solutions</span>
              <span aria-hidden>→</span>
            </Link>
            {/* Decorative star motif: 220px box at right 120px / top -60px in the 1200px frame */}
            <span
              className="pointer-events-none absolute right-[-40px] top-[-60px] block size-[220px] lg:right-[120px]"
              aria-hidden
            >
              <Image
                src={`${ASSETS}/callout-star-motif.svg`}
                alt=""
                width={183.271}
                height={175.166}
                className="absolute left-[18.37px] top-[14.12px] h-[175.166px] w-[183.271px] max-w-none"
              />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
