import Image from "next/image";
import type { CSSProperties, FocusEvent, RefObject } from "react";

const ASSETS = "/assets/it-solutions/menu";

type Column = {
  title: string;
  description: string;
  icon: { name: string; w: number; h: number };
  links: string[];
};

const COLUMNS: Column[] = [
  {
    title: "Mobile app development",
    description: "Native and cross-platform apps for iOS and Android.",
    icon: { name: "smartphone", w: 10.5, h: 16.5 },
    links: [
      "iOS App Development",
      "Android App Development",
      "Flutter App Development",
      "React Native Development",
      "Cross-Platform App Development",
      "Ionic App Development",
    ],
  },
  {
    title: "Web development",
    description: "Websites and web applications on modern frameworks.",
    icon: { name: "code-xml", w: 18, h: 18 },
    links: [
      "Website Development",
      "Web Application Development",
      "Custom Web Development",
      "PHP Development",
      "ReactJS Development",
      "Angular Development",
      "Vue.js Development",
      "Node.js Development",
      "Python Development",
      "Java Development",
      "Django Development",
      "MERN Stack Development",
      "MEAN Stack Development",
    ],
  },
  {
    title: "E-commerce and CMS development",
    description:
      "Online stores, marketplaces and content platforms your team can manage.",
    icon: { name: "shopping-cart", w: 16.4625, h: 16.4837 },
    links: [
      "E-commerce Website Development",
      "Magento Development",
      "Shopify Development",
      "WordPress Development",
      "Marketplace Development",
      "Custom CMS Development",
    ],
  },
  {
    title: "Custom software development",
    description: "Business software built around the way your team works.",
    icon: { name: "blocks", w: 16.5, h: 16.5 },
    links: [
      "Enterprise Software Development",
      "Custom Business Applications",
      "CRM Development",
      "ERP Development",
      "SaaS Product Development",
      "Startup Software Solutions",
      "Project Management Software",
      "Market Research Software",
      "Survey Panel and Survey Creation",
      "Fraud Detection Solutions",
    ],
  },
  {
    title: "Emerging technologies",
    description: "AI, cloud and automation for products that need to scale.",
    icon: { name: "cpu", w: 16.5, h: 16.5 },
    links: [
      "Artificial Intelligence (AI)",
      "AI Chatbot Development",
      "AI Voice Agents",
      "Enterprise Product Engineering",
      "AWS Cloud Development",
      "Selenium Automation Testing",
    ],
  },
  {
    title: "Influencer marketing",
    description: "Creator campaigns that put your brand in front of the right audience.",
    icon: { name: "megaphone", w: 16.5, h: 16.5 },
    links: [
      "Influencer Discovery and Outreach",
      "Instagram Influencer Marketing",
      "YouTube Influencer Marketing",
      "LinkedIn Creator Campaigns",
      "UGC Content Creation",
      "Campaign Tracking and Reporting",
    ],
  },
];

export const SERVICES_MENU_ID = "its-services-menu";

export default function ServicesMegaMenu({
  open,
  containerClassName,
  panelRef,
  onPointerEnter,
  onPointerLeave,
  onBlur,
  onClose,
}: {
  open: boolean;
  containerClassName: string;
  panelRef: RefObject<HTMLDivElement | null>;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
  onBlur: (event: FocusEvent<HTMLElement>) => void;
  onClose: () => void;
}) {
  return (
    <div
      className={`absolute inset-x-0 top-full hidden lg:block ${
        open ? "" : "pointer-events-none"
      }`}
    >
      {/* Page dim */}
      <div
        aria-hidden
        onClick={onClose}
        className={`absolute inset-x-0 top-0 h-dvh bg-[#0e0b098c] transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className={`${containerClassName} relative`}>
        <div
          ref={panelRef}
          id={SERVICES_MENU_ID}
          role="region"
          aria-label="Services"
          data-lenis-prevent
          onPointerEnter={onPointerEnter}
          onPointerLeave={onPointerLeave}
          onBlur={onBlur}
          className={`absolute inset-x-5 top-[-6px] origin-top transition-[opacity,translate,scale,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] before:absolute before:inset-x-0 before:-top-7 before:h-7 sm:inset-x-8 lg:inset-x-12 xl:inset-x-[120px] ${
            open
              ? "visible translate-y-0 scale-100 opacity-100"
              : "invisible -translate-y-3 scale-[0.985] opacity-0"
          }`}
        >
          <div className="flex max-h-[calc(100dvh-112px)] flex-col overflow-x-hidden overflow-y-auto overscroll-contain rounded-[24px] bg-white shadow-[0px_40px_80px_-10px_#00000080]">
            <div className="flex w-full items-start gap-[8px] px-4 pt-6 pb-4 xl:px-[24px] xl:pt-[32px] xl:pb-[24px]">
              {COLUMNS.map((column, index) => (
                <div
                  key={column.title}
                  className={`group/col flex min-w-0 flex-1 flex-col items-start gap-[14px] rounded-[16px] px-3 py-4 transition-colors duration-200 hover:bg-[#faf6f0] xl:px-[18px] xl:py-[20px] ${
                    open ? "its-menu-col" : ""
                  }`}
                  style={{ "--i": index } as CSSProperties}
                >
                  <div className="flex w-full items-center gap-[10px]">
                    <span className="flex shrink-0 items-start rounded-[10px] bg-[#f3e9dd] p-[8px] transition-colors duration-200 group-hover/col:bg-white">
                      <span className="flex size-[18px] items-center justify-center">
                        <Image
                          src={`${ASSETS}/${column.icon.name}.svg`}
                          alt=""
                          aria-hidden
                          width={column.icon.w}
                          height={column.icon.h}
                          style={{ width: column.icon.w, height: column.icon.h }}
                          className="max-w-none"
                        />
                      </span>
                    </span>
                    <p className="min-w-0 flex-1 font-jakarta text-[14px] leading-[1.5] font-bold tracking-[-0.075px] text-[#1c1714] xl:text-[15px]">
                      {column.title}
                    </p>
                  </div>
                  <p className="w-full font-inter text-[12px] leading-[1.5] text-[#8a7e73]">
                    {column.description}
                  </p>
                  <div className="h-px w-full bg-[#e9e0d5]" aria-hidden />
                  <ul className="flex w-full flex-col items-start gap-[14px]">
                    {column.links.map((link) => (
                      <li key={link} className="w-full">
                        <a
                          href="#services"
                          onClick={onClose}
                          className="block w-full rounded-sm font-inter text-[13px] leading-[1.5] text-[#3d342e] transition-colors duration-150 hover:font-semibold hover:text-[#8e6339] focus-visible:font-semibold focus-visible:text-[#8e6339] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c49a6c] xl:text-[13.5px]"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex w-full shrink-0 items-center justify-between gap-6 bg-[#15110d] px-7 py-[18px] xl:px-[42px]">
              <div className="flex min-w-0 items-center gap-[12px]">
                <span className="flex size-[20px] shrink-0 items-center justify-center">
                  <Image
                    src={`${ASSETS}/headset.svg`}
                    alt=""
                    aria-hidden
                    width={16.6667}
                    height={18.3333}
                    style={{ width: 16.6667, height: 18.3333 }}
                    className="max-w-none"
                  />
                </span>
                <p className="font-inter text-[15px] leading-[1.5] font-medium text-white">
                  Not sure which service you need? Our experts can help you
                  decide.
                </p>
              </div>
              <a
                href="#contact"
                onClick={onClose}
                className="group/cta flex shrink-0 items-center gap-[10px] rounded-full bg-[#c49a6c] px-[20px] py-[12px] font-jakarta text-[14px] leading-[1.5] font-semibold whitespace-nowrap text-[#15110d] transition-colors hover:bg-[#d9b88e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Talk to an expert</span>
                <span
                  aria-hidden
                  className="transition-transform duration-200 group-hover/cta:translate-x-1"
                >
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
