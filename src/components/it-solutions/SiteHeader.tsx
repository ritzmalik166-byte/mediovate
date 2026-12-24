"use client";

import { imgLabel } from "@/lib/imgLabel";
import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { IT_SERVICE_CATEGORIES, categoryHref } from "@/data/itServices";
import ServicesMegaMenu, { SERVICES_MENU_ID } from "./ServicesMegaMenu";

const ASSETS = "/assets/it-solutions/hero";
const MENU_ASSETS = "/assets/it-solutions/menu";
const MEGA_MENU_ITEM = "services";
const MEGA_CLOSE_DELAY = 160;

const NAV_ITEMS = [
  { label: "Services", id: "services" },
  { label: "Solutions", id: "solutions" },
  { label: "Portfolio", id: "portfolio" },
  { label: "Why Mediovate", id: "why-mediovate" },
] as const;

const CONTAINER = "its-container-full";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [megaOpen, setMegaOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const triggerRef = useRef<HTMLAnchorElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  const cancelMegaClose = useCallback(() => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const openMega = useCallback(() => {
    cancelMegaClose();
    setMegaOpen(true);
  }, [cancelMegaClose]);

  const closeMega = useCallback(() => {
    cancelMegaClose();
    setMegaOpen(false);
  }, [cancelMegaClose]);

  const scheduleMegaClose = useCallback(() => {
    cancelMegaClose();
    closeTimer.current = window.setTimeout(() => {
      closeTimer.current = null;
      setMegaOpen(false);
    }, MEGA_CLOSE_DELAY);
  }, [cancelMegaClose]);

  const onMegaBlur = useCallback(
    (event: FocusEvent<HTMLElement>) => {
      const next = event.relatedTarget as Node | null;
      if (
        next &&
        (triggerRef.current?.contains(next) || panelRef.current?.contains(next))
      ) {
        return;
      }
      scheduleMegaClose();
    },
    [scheduleMegaClose],
  );

  const onTriggerPointerEnter = useCallback(
    (event: PointerEvent<HTMLAnchorElement>) => {
      if (event.pointerType === "mouse") openMega();
    },
    [openMega],
  );

  const onTriggerPointerLeave = useCallback(
    (event: PointerEvent<HTMLAnchorElement>) => {
      if (event.pointerType === "mouse") scheduleMegaClose();
    },
    [scheduleMegaClose],
  );

  // Touch has no hover: the first tap opens the menu, the second follows the link.
  const onTriggerClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      if (megaOpen) {
        closeMega();
        return;
      }
      event.preventDefault();
      openMega();
    },
    [closeMega, megaOpen, openMega],
  );

  // Only keyboard focus opens the menu; pointer focus is handled by hover/tap.
  const onTriggerFocus = useCallback(
    (event: FocusEvent<HTMLAnchorElement>) => {
      if (event.currentTarget.matches(":focus-visible")) openMega();
    },
    [openMega],
  );

  useEffect(() => cancelMegaClose, [cancelMegaClose]);

  useEffect(() => {
    if (!megaOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      closeMega();
      triggerRef.current?.blur();
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => {
      if (!desktop.matches) closeMega();
    };
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);
    };
  }, [closeMega, megaOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const current = NAV_ITEMS.find((item) => visible.has(item.id));
        setActiveId(current ? current.id : null);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onChange);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={`its-header-in fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,padding] duration-300 ${
        solid
          ? "border-[#ffffff14] bg-[#15110d]/90 py-3 backdrop-blur-md"
          : "border-transparent bg-transparent py-4 xl:py-[28px]"
      }`}
    >
      <div className={`${CONTAINER} relative flex items-center justify-between`}>
        <Link
          href="/#top"
          title="Mediovate IT Solutions home"
          className="relative block shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c49a6c]"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src={`${ASSETS}/mediovate-logo.svg`}
            alt="Mediovate"
            title="Mediovate"
            width={168}
            height={28}
            priority
            className="h-[27.837px] w-[168px]"
          />
        </Link>

        <nav
          aria-label="Primary"
          className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-[4px] rounded-full border border-[#ffffff1f] bg-[#ffffff0d] p-[5px] lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            const isMega = item.id === MEGA_MENU_ITEM;
            const expanded = isMega && megaOpen;
            const chevron = expanded
              ? `${MENU_ASSETS}/chevron-up.svg`
              : `${ASSETS}/${active ? "chevron-down-active" : "chevron-down"}.svg`;
            return (
              <Link title={item.label}
                key={item.id}
                ref={isMega ? triggerRef : undefined}
                href={`/#${item.id}`}
                aria-current={active ? "location" : undefined}
                {...(isMega
                  ? {
                      "aria-haspopup": true,
                      "aria-expanded": megaOpen,
                      "aria-controls": SERVICES_MENU_ID,
                      onPointerEnter: onTriggerPointerEnter,
                      onPointerLeave: onTriggerPointerLeave,
                      onFocus: onTriggerFocus,
                      onBlur: onMegaBlur,
                      onClick: onTriggerClick,
                    }
                  : {})}
                className={`group flex items-center gap-[6px] rounded-full px-[16px] py-[9px] font-inter text-[15px] leading-[1.5] font-medium whitespace-nowrap transition-colors hover:bg-[#ffffff1a] focus-visible:outline-2 focus-visible:outline-[#c49a6c] ${
                  expanded
                    ? "bg-[#ffffff1a] text-[#d9b88e]"
                    : `hover:text-white ${
                        active ? "bg-[#ffffff1a] text-white" : "text-[#d8cec4]"
                      }`
                }`}
              >
                {item.label}
                <Image
                  src={chevron}
                  alt={imgLabel(chevron)} title={imgLabel(chevron)}
                  aria-hidden
                  width={14}
                  height={14}
                  className="size-[14px]"
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link title="Get a free consultation"
            href="#contact"
            className="hidden rounded-full bg-[#c49a6c] px-[20px] py-[12px] font-jakarta text-[14px] leading-[1.5] font-semibold whitespace-nowrap text-[#15110d] transition-colors hover:bg-[#d9b88e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:block"
          >
            Get a free consultation
          </Link>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="its-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="relative flex size-11 items-center justify-center rounded-full border border-[#ffffff1f] bg-[#ffffff0d] transition-colors hover:bg-[#ffffff1a] focus-visible:outline-2 focus-visible:outline-[#c49a6c] lg:hidden"
          >
            <span
              className={`absolute h-[1.5px] w-[18px] bg-white transition-transform duration-300 ${
                menuOpen ? "rotate-45" : "-translate-y-[5px]"
              }`}
            />
            <span
              className={`absolute h-[1.5px] w-[18px] bg-white transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute h-[1.5px] w-[18px] bg-white transition-transform duration-300 ${
                menuOpen ? "-rotate-45" : "translate-y-[5px]"
              }`}
            />
          </button>
        </div>
      </div>

      <ServicesMegaMenu
        open={megaOpen}
        containerClassName={CONTAINER}
        panelRef={panelRef}
        onPointerEnter={cancelMegaClose}
        onPointerLeave={scheduleMegaClose}
        onBlur={onMegaBlur}
        onClose={closeMega}
      />

      <div
        id="its-mobile-menu"
        hidden={!menuOpen}
        className="lg:hidden"
      >
        <nav
          aria-label="Mobile"
          className={`${CONTAINER} flex max-h-[calc(100dvh-72px)] flex-col gap-1 overflow-y-auto pt-4 pb-6`}
        >
          {NAV_ITEMS.map((item) => (
            <Link title={item.label}
              key={item.id}
              href={`/#${item.id}`}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-12 items-center rounded-[12px] px-4 font-inter text-[16px] leading-[1.5] font-medium text-[#d8cec4] transition-colors hover:bg-[#ffffff1a] hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <p className="mt-4 px-4 font-inter text-[12px] font-semibold tracking-[1.4px] text-[#a8998b] uppercase">
            Our services
          </p>
          <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {IT_SERVICE_CATEGORIES.map((category) => (
              <li key={category.slug}>
                <Link title={category.title}
                  href={categoryHref(category)}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-11 items-center rounded-[12px] px-4 font-inter text-[15px] leading-[1.4] text-[#d8cec4] transition-colors hover:bg-[#ffffff1a] hover:text-white"
                >
                  {category.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link title="Get a free consultation"
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex min-h-12 items-center justify-center rounded-full bg-[#c49a6c] px-[20px] font-jakarta text-[15px] leading-[1.5] font-semibold text-[#15110d] transition-colors hover:bg-[#d9b88e]"
          >
            Get a free consultation
          </Link>
        </nav>
      </div>
    </header>
  );
}
