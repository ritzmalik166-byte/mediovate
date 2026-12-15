"use client";

import Image from "next/image";
import { useId, useRef, useState, useSyncExternalStore } from "react";
import type { KeyboardEvent, ReactNode } from "react";

const ASSETS = "/assets/it-solutions/technology";

type Tech = {
  name: string;
  /** Logo exported from the design at 44px (large card size). */
  icon44?: string;
  /** Logo exported from the design at 16px (chip size). */
  icon16?: string;
};

type TechTab = {
  id: string;
  label: string;
  /** Count badge text, verbatim from the design. */
  count: string;
  description: string;
  techs: Tech[];
};

const TABS: TechTab[] = [
  {
    id: "mobile",
    label: "Mobile",
    count: "5",
    description: "Native and cross-platform apps for iOS and Android",
    techs: [
      { name: "Swift (iOS)", icon44: `${ASSETS}/swift.svg` },
      { name: "Kotlin (Android)", icon44: `${ASSETS}/kotlin.svg` },
      { name: "Flutter", icon44: `${ASSETS}/flutter.svg` },
      {
        name: "React Native",
        icon44: `${ASSETS}/react-native.svg`,
        icon16: `${ASSETS}/react-chip.svg`,
      },
      { name: "Ionic", icon44: `${ASSETS}/ionic.svg` },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    count: "3",
    description: "Fast, responsive interfaces for websites and web apps",
    techs: [
      {
        name: "ReactJS",
        icon44: `${ASSETS}/react-native.svg`,
        icon16: `${ASSETS}/react-chip.svg`,
      },
      { name: "Angular", icon16: `${ASSETS}/angular.svg` },
      { name: "Vue.js", icon16: `${ASSETS}/vue.svg` },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    count: "5",
    description: "Server-side logic, APIs and integrations",
    techs: [
      { name: "Node.js", icon16: `${ASSETS}/nodejs.svg` },
      { name: "Python", icon16: `${ASSETS}/python.svg` },
      { name: "PHP", icon16: `${ASSETS}/php.svg` },
      { name: "Django", icon16: `${ASSETS}/django.svg` },
      { name: "Java", icon16: `${ASSETS}/java.svg` },
    ],
  },
  {
    id: "full-stack",
    label: "Full stack",
    count: "2",
    description: "End-to-end JavaScript stacks for complete products",
    techs: [{ name: "MEAN stack" }, { name: "MERN stack" }],
  },
  {
    id: "ecommerce-cms",
    label: "E-commerce and CMS",
    count: "3",
    description: "Online stores and content-managed websites",
    techs: [
      { name: "Shopify", icon16: `${ASSETS}/shopify.svg` },
      { name: "Magento", icon16: `${ASSETS}/magento.svg` },
      { name: "WordPress", icon16: `${ASSETS}/wordpress.svg` },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    count: "3",
    description: "Relational and NoSQL data storage",
    techs: [
      { name: "MongoDB", icon16: `${ASSETS}/mongodb.svg` },
      { name: "MySQL", icon16: `${ASSETS}/mysql.svg` },
      { name: "PostgreSQL" },
    ],
  },
  {
    id: "cloud-testing",
    label: "Cloud and testing",
    count: "2",
    description: "Cloud hosting and automated testing",
    techs: [
      { name: "AWS", icon16: `${ASSETS}/aws.svg` },
      { name: "Selenium", icon16: `${ASSETS}/selenium.svg` },
    ],
  },
  {
    id: "ai",
    label: "AI",
    count: "[X]",
    description: "Models and frameworks for AI-powered features",
    techs: [
      { name: "OpenAI API" },
      { name: "TensorFlow" },
      { name: "PyTorch" },
      { name: "LangChain" },
      { name: "Hugging Face" },
    ],
  },
];

const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribeToDesktopQuery(onChange: () => void) {
  const mql = window.matchMedia(DESKTOP_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getDesktopServerSnapshot() {
  return true;
}

function Eyebrow({ children }: { children: ReactNode }) {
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

function TechCard({ tech }: { tech: Tech }) {
  const icon = tech.icon44 ?? tech.icon16;
  return (
    <li className="flex flex-col items-center justify-center gap-[14px] rounded-[18px] border border-[#e9e0d5] bg-[#faf6f0] px-3 py-6 sm:w-[148px] sm:px-4">
      {icon && (
        <Image
          src={icon}
          alt=""
          aria-hidden
          width={44}
          height={44}
          className="block size-11 shrink-0"
        />
      )}
      <p className="text-center font-inter text-[14px] font-semibold leading-[1.5] text-[#1c1714]">
        {tech.name}
      </p>
    </li>
  );
}

function TechChip({ tech }: { tech: Tech }) {
  const icon = tech.icon16 ?? tech.icon44;
  return (
    <li className="flex shrink-0 items-center gap-2 rounded-full border border-[#e9e0d5] bg-[#faf6f0] py-[7px] pl-[9px] pr-3">
      {icon && (
        <Image
          src={icon}
          alt=""
          aria-hidden
          width={16}
          height={16}
          className="block size-4 shrink-0"
        />
      )}
      <span className="whitespace-nowrap font-inter text-[13px] font-medium leading-[1.5] text-[#1c1714]">
        {tech.name}
      </span>
    </li>
  );
}

export default function TechStackSection() {
  const baseId = useId();
  const [activeId, setActiveId] = useState(TABS[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const isDesktop = useSyncExternalStore(
    subscribeToDesktopQuery,
    getDesktopSnapshot,
    getDesktopServerSnapshot,
  );

  const tabDomId = (id: string) => `${baseId}-tab-${id}`;
  const panelDomId = (id: string) => `${baseId}-panel-${id}`;

  const selectTab = (index: number) => {
    const next = (index + TABS.length) % TABS.length;
    setActiveId(TABS[next].id);
    const el = tabRefs.current[next];
    if (el) {
      el.focus({ preventScroll: true });
      // Keep the tab visible in the horizontally scrollable row without
      // scrolling the page vertically.
      const row = el.parentElement;
      if (row && row.scrollWidth > row.clientWidth) {
        const left = el.offsetLeft - row.offsetLeft;
        if (left < row.scrollLeft) {
          row.scrollTo({ left: left - 10, behavior: "smooth" });
        } else if (left + el.offsetWidth > row.scrollLeft + row.clientWidth) {
          row.scrollTo({
            left: left + el.offsetWidth - row.clientWidth + 10,
            behavior: "smooth",
          });
        }
      }
    }
  };

  const onTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        event.preventDefault();
        selectTab(index + 1);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        event.preventDefault();
        selectTab(index - 1);
        break;
      case "Home":
        event.preventDefault();
        selectTab(0);
        break;
      case "End":
        event.preventDefault();
        selectTab(TABS.length - 1);
        break;
      default:
    }
  };

  return (
    <section id="technology" className="w-full bg-[#faf6f0]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[120px]">
        <div className="flex flex-col gap-10 py-16 md:gap-12 md:py-20 xl:gap-16 xl:py-[120px]">
          {/* Header row */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="flex w-full flex-col gap-5 lg:max-w-[700px]">
              <Eyebrow>Technology stack</Eyebrow>
              <h2 className="font-jakarta text-[34px] font-bold leading-[1.08] tracking-[-0.85px] text-[#1c1714] md:text-[44px] md:tracking-[-1.1px] xl:text-[52px] xl:tracking-[-1.3px]">
                Technologies{" "}
                <span className="font-instrument text-[40px] font-normal italic text-[#8e6339] md:text-[52px] xl:text-[62px]">
                  we work with
                </span>
              </h2>
            </div>
            <div className="flex w-full flex-col items-start gap-6 lg:w-[360px] lg:shrink-0 xl:w-[440px]">
              <p className="font-inter text-[16px] font-normal leading-[1.6] text-[#5e544c] xl:text-[17px]">
                We choose the stack that suits your product, budget and
                long-term plans instead of forcing one tool onto every project.
              </p>
              <a
                href="#technology"
                className="inline-flex items-center gap-[10px] rounded-full border border-[#1c1714] px-6 py-[17px] font-jakarta text-[16px] font-semibold leading-[1.5] text-[#1c1714] transition-colors hover:bg-[#1c1714] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e6339] sm:px-7"
              >
                <span>View our full technology stack</span>
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>

          {/* Tabs and panel */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-6">
            <div
              role="tablist"
              aria-label="Technology categories"
              aria-orientation={isDesktop ? "vertical" : "horizontal"}
              className="flex w-full shrink-0 flex-row gap-[6px] overflow-x-auto rounded-[22px] border border-[#e9e0d5] bg-white p-[10px] [scrollbar-width:none] lg:w-[260px] lg:flex-col lg:self-start lg:overflow-visible xl:w-[300px] [&::-webkit-scrollbar]:hidden"
            >
              {TABS.map((tab, index) => {
                const selected = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={tabDomId(tab.id)}
                    aria-selected={selected}
                    aria-controls={panelDomId(tab.id)}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveId(tab.id)}
                    onKeyDown={(event) => onTabKeyDown(event, index)}
                    className={`flex shrink-0 cursor-pointer items-center justify-between gap-[10px] rounded-[14px] px-4 py-[14px] text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e6339] lg:w-full ${
                      selected
                        ? "bg-[#15110d]"
                        : "bg-transparent hover:bg-[#faf6f0]"
                    }`}
                  >
                    <span
                      className={`whitespace-nowrap font-inter text-[15px] leading-[1.5] ${
                        selected
                          ? "font-semibold text-white"
                          : "font-medium text-[#5e544c]"
                      }`}
                    >
                      {tab.label}
                    </span>
                    <span
                      className={`flex shrink-0 items-start rounded-full px-[9px] py-[2px] font-inter text-[12px] font-semibold leading-[1.5] ${
                        selected
                          ? "bg-[#c49a6c] text-[#15110d]"
                          : "bg-[#f3e9dd] text-[#8e6339]"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {TABS.map((tab) => {
              const selected = tab.id === activeId;
              const otherTechs = TABS.filter((other) => other.id !== tab.id)
                .flatMap((other) => other.techs)
                .filter((tech) => tech.icon16 ?? tech.icon44);
              return (
                <div
                  key={tab.id}
                  role="tabpanel"
                  id={panelDomId(tab.id)}
                  aria-labelledby={tabDomId(tab.id)}
                  tabIndex={0}
                  hidden={!selected}
                  className={`min-w-0 flex-1 flex-col gap-6 rounded-[22px] border border-[#e9e0d5] bg-white p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e6339] sm:p-7 xl:p-9 ${
                    selected ? "flex" : "hidden"
                  }`}
                >
                  <div className="flex w-full flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                    <h3 className="font-jakarta text-[22px] font-bold leading-[1.5] tracking-[-0.36px] text-[#1c1714] sm:text-[24px]">
                      {tab.label}
                    </h3>
                    <p className="font-inter text-[14px] font-normal leading-[1.5] text-[#8a7e73] sm:text-right">
                      {tab.description}
                    </p>
                  </div>

                  <ul className="grid w-full grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-stretch sm:gap-4">
                    {tab.techs.map((tech) => (
                      <TechCard key={tech.name} tech={tech} />
                    ))}
                  </ul>

                  <div className="flex w-full flex-wrap items-start gap-[10px] border-t border-[#e9e0d5] pt-5">
                    <p className="font-inter text-[13px] font-medium leading-[1.5] text-[#8a7e73]">
                      Also in our stack:
                    </p>
                    <ul role="list" className="contents">
                      {otherTechs.map((tech) => (
                        <TechChip key={tech.name} tech={tech} />
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
