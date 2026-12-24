"use client";

import { imgLabel } from "@/lib/imgLabel";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { HERO_DATA, NAV_ITEMS } from "@/data/v2/homepage";

export default function HeroSection() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [activeNav, setActiveNav] = useState<string>(
    NAV_ITEMS.find((item) => item.active)?.label ?? NAV_ITEMS[0].label,
  );
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [pillStyle, setPillStyle] = useState<{
    left: number;
    width: number;
    ready: boolean;
  }>({ left: 5, width: 115, ready: false });

  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const targetNav = hoveredNav ?? activeNav;

  const updatePill = useCallback((label: string) => {
    const el = itemRefs.current[label];
    if (!el) return;
    setPillStyle({
      left: el.offsetLeft,
      width: el.offsetWidth,
      ready: true,
    });
  }, []);

  useEffect(() => {
    updatePill(targetNav);
  }, [targetNav, updatePill]);

  useEffect(() => {
    const onResize = () => updatePill(targetNav);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [targetNav, updatePill]);

  useEffect(() => {
    const defaultLabel =
      NAV_ITEMS.find((item) => item.active)?.label ?? NAV_ITEMS[0].label;

    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const triggerY = window.scrollY + 220;
      let current = defaultLabel;
      for (const section of HERO_DATA.sectionNavMap) {
        const node = document.getElementById(section.id);
        if (node && node.offsetTop <= triggerY) {
          current = section.label;
        }
      }
      setActiveNav(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex w-full flex-col justify-center overflow-hidden bg-[#050b1a] min-h-[640px] sm:min-h-[720px] lg:min-h-[clamp(820px,56.94vw,1080px)]"
    >
      {/* Background image + Figma blend & gradient overlays */}
      <div
        className="mv-hero-bg pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <Image
          src={HERO_DATA.backgroundImage}
          alt={imgLabel(HERO_DATA.backgroundImage)} title={imgLabel(HERO_DATA.backgroundImage)}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_top] sm:object-[62%_top] lg:object-top"
        />
        <div className="absolute inset-0 bg-[#1a69fd33] mix-blend-color" />
      </div>

      {/* Fade left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050b1ad1] via-[#050b1a9e] via-50% to-[#050b1a66]"
      />
      {/* Fade bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[260px] bg-gradient-to-b from-[#050b1a00] to-[#050b1ae6]"
      />
      {/* Centre shade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[150px] h-[620px] w-[min(1200px,150vw)] -translate-x-1/2"
      >
        <img
          src={HERO_DATA.centreShadeMotif}
          alt={imgLabel(HERO_DATA.centreShadeMotif)} title={imgLabel(HERO_DATA.centreShadeMotif)}
          className="block size-full object-contain"
        />
      </div>
      {/* Fade top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[200px] bg-gradient-to-b from-[#050b1ad9] to-[#050b1a00]"
      />

      {/* Header / Sticky Navigation */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-[#ffffff18] bg-[#050b1a]/88 py-3.5 backdrop-blur-md shadow-[0_12px_32px_rgba(3,7,15,0.4)]"
            : "pt-[24px] pb-[32px]"
        }`}
      >
        <div className="mv-container relative flex items-center justify-between">
          <a
            href="#hero"
            aria-label={`${HERO_DATA.logo.alt} Home`}
            className="relative block h-[27.174px] w-[164px] shrink-0 transition-opacity hover:opacity-90"
          >
            <img
              src={HERO_DATA.logo.src}
              alt={HERO_DATA.logo.alt} title={HERO_DATA.logo.alt}
              width={164}
              height={27}
              className="block size-full object-contain"
            />
          </a>

          {/* Desktop Center Nav Pill */}
          <nav
            ref={navRef}
            aria-label="Primary navigation"
            onMouseLeave={() => {
              setHoveredNav(null);
              setOpenDropdown(null);
            }}
            className="relative hidden items-center gap-[4px] rounded-[999px] border border-[#ffffff1f] bg-[#ffffff0d] p-[5px] backdrop-blur-[8px] lg:flex xl:absolute xl:left-1/2 xl:top-1/2 xl:-translate-x-1/2 xl:-translate-y-1/2"
          >
            {/* Sliding active/hover pill indicator */}
            <span
              aria-hidden="true"
              style={{
                width: `${pillStyle.width}px`,
                transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                opacity: pillStyle.ready ? 1 : 0,
              }}
              className="pointer-events-none absolute left-0 top-[5px] bottom-[5px] rounded-[999px] bg-[#ffffff1a] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />

            {NAV_ITEMS.map((item) => {
              const isOpen = openDropdown === item.label;
              const isHighlighted = targetNav === item.label;
              return (
                <div
                  key={item.label}
                  ref={(el) => {
                    itemRefs.current[item.label] = el;
                  }}
                  className="relative z-10"
                  onMouseEnter={() => {
                    setHoveredNav(item.label);
                    setOpenDropdown(item.label);
                  }}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <a
                    href={item.href}
                    onClick={() => {
                      setActiveNav(item.label);
                      setOpenDropdown(null);
                    }}
                    className={`flex items-center gap-[6px] rounded-[999px] px-[16px] py-[9px] font-sans text-[15px] font-medium leading-[1.5] whitespace-nowrap transition-colors duration-200 ${
                      !pillStyle.ready && item.active
                        ? "bg-[#ffffff1a] text-white"
                        : isHighlighted
                          ? "text-white"
                          : "text-[#b8c4da] hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <img
                      src={
                        isHighlighted
                          ? "/assets/figma/icons/chevron-down-white.svg"
                          : "/assets/figma/icons/chevron-down-muted.svg"
                      }
                      alt={imgLabel(
                        isHighlighted
                          ? "/assets/figma/icons/chevron-down-white.svg"
                          : "/assets/figma/icons/chevron-down-muted.svg"
                      )} title={imgLabel(
                        isHighlighted
                          ? "/assets/figma/icons/chevron-down-white.svg"
                          : "/assets/figma/icons/chevron-down-muted.svg"
                      )}
                      width={14}
                      height={14}
                      className={`size-[14px] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </a>

                  {isOpen && (
                    <div className="absolute left-0 top-full z-50 pt-2">
                      <div className="min-w-[240px] rounded-[18px] border border-[#ffffff1f] bg-[#0b1530]/95 p-2 shadow-[0_24px_48px_rgba(3,7,15,0.6)] backdrop-blur-xl">
                        {item.links.map((sub) => (
                          <a
                            key={sub.label}
                            href={sub.href}
                            onClick={() => {
                              setActiveNav(item.label);
                              setOpenDropdown(null);
                            }}
                            className="block rounded-[10px] px-3.5 py-2 text-[14px] font-medium text-[#dce3ef] transition-colors hover:bg-[#1a69fd]/25 hover:text-white"
                          >
                            {sub.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop Consultation CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={HERO_DATA.headerCta.href}
              className="mv-btn hidden items-center gap-[8px] rounded-[999px] bg-[#1a69fd] px-[18px] py-[11px] font-display text-[14px] font-semibold leading-[1.5] text-white whitespace-nowrap hover:bg-[#1556d6] sm:inline-flex"
            >
              <span className="relative block size-[16px] shrink-0">
                <img
                  src={HERO_DATA.headerCta.icon}
                  alt={imgLabel(HERO_DATA.headerCta.icon)} title={imgLabel(HERO_DATA.headerCta.icon)}
                  width={14}
                  height={14}
                  className="absolute inset-[8.33%_12.5%_12.5%_12.5%] block size-[80%] object-contain"
                />
              </span>
              <span>{HERO_DATA.headerCta.label}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex size-[42px] items-center justify-center rounded-full border border-[#ffffff24] bg-[#ffffff0d] text-white backdrop-blur-md lg:hidden"
            >
              <span className="flex flex-col gap-[5px]">
                <span
                  className={`block h-[1.75px] w-5 bg-white transition-transform duration-200 ${
                    mobileOpen ? "translate-y-[6.75px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[1.75px] w-5 bg-white transition-opacity duration-200 ${
                    mobileOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block h-[1.75px] w-5 bg-white transition-transform duration-200 ${
                    mobileOpen ? "-translate-y-[6.75px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Drawer */}
        {mobileOpen && (
          <div className="mv-container mt-3 lg:hidden">
            <div className="rounded-[20px] border border-[#ffffff1f] bg-[#0b1530]/95 p-4 backdrop-blur-xl">
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => {
                      setActiveNav(item.label);
                      setMobileOpen(false);
                    }}
                    className={`rounded-[12px] px-4 py-3 text-[15px] font-medium transition-colors ${
                      activeNav === item.label
                        ? "bg-[#ffffff1a] text-white"
                        : "text-[#b8c4da] hover:bg-[#ffffff0d] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <a
                href={HERO_DATA.headerCta.href}
                onClick={() => setMobileOpen(false)}
                className="mt-3 flex w-full items-center justify-center gap-[8px] rounded-[999px] bg-[#1a69fd] px-[18px] py-[12px] font-display text-[14px] font-semibold text-white"
              >
                <img
                  src={HERO_DATA.headerCta.icon}
                  alt={imgLabel(HERO_DATA.headerCta.icon)} title={imgLabel(HERO_DATA.headerCta.icon)}
                  width={15}
                  height={15}
                  className="size-[15px] object-contain"
                />
                <span>{HERO_DATA.headerCta.label}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Header divider at y=99px in Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[99px] z-20 h-px bg-[#ffffff14]"
      />

      {/* Hero Copy */}
      <div className="mv-container relative z-10 flex flex-col items-center pb-[96px] pt-[152px] sm:pt-[196px] lg:pb-[clamp(88px,8vw,130px)] lg:pt-[clamp(220px,19.5vw,290px)]">
        <div className="flex w-full max-w-[1000px] flex-col items-center gap-[28px]">
          <h1 className="mv-hero-stagger mv-hero-delay-1 w-full text-center font-display text-[36px] font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-[50px] lg:text-[62px] lg:tracking-[-1.86px]">
            <span className="block">{HERO_DATA.headlineLine1}</span>
            <span className="block bg-gradient-to-r from-[#5c9bff] to-[#1a69fd] bg-clip-text text-transparent">
              {HERO_DATA.headlineLine2}
            </span>
          </h1>

          <p className="mv-hero-stagger mv-hero-delay-2 max-w-[600px] text-center font-sans text-[16px] font-normal leading-[1.6] text-[#b8c4da] sm:text-[18px] lg:text-[20px]">
            {HERO_DATA.description}
          </p>

          <div className="mv-hero-stagger mv-hero-delay-3 pt-[8px]">
            <a
              href={HERO_DATA.primaryCta.href}
              className="mv-btn group inline-flex items-center gap-[14px] rounded-[999px] bg-[#1a69fd] py-[8px] pl-[26px] pr-[8px] font-display text-[16px] font-semibold leading-[1.5] text-white shadow-[0_14px_24px_rgba(26,105,253,0.45)] hover:bg-[#2371ff] hover:shadow-[0_18px_32px_rgba(26,105,253,0.58)]"
            >
              <span className="whitespace-nowrap">
                {HERO_DATA.primaryCta.label}
              </span>
              <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[999px] bg-white transition-transform duration-300 group-hover:rotate-12 group-hover:scale-105">
                <img
                  src={HERO_DATA.primaryCta.icon}
                  alt={imgLabel(HERO_DATA.primaryCta.icon)} title={imgLabel(HERO_DATA.primaryCta.icon)}
                  width={18}
                  height={18}
                  className="size-[18px] object-contain"
                />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
