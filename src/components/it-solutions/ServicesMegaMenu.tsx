import { imgLabel } from "@/lib/imgLabel";
import Image from "next/image";
import Link from "next/link";
import {
  IT_SERVICE_CATEGORIES,
  categoryHref,
  serviceHref,
} from "@/data/itServices";
import type { CSSProperties, FocusEvent, RefObject } from "react";

const ASSETS = "/assets/it-solutions/menu";

const COLUMNS = IT_SERVICE_CATEGORIES;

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
          className={`absolute inset-x-(--its-gutter) top-[-6px] origin-top transition-[opacity,translate,scale,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] before:absolute before:inset-x-0 before:-top-7 before:h-7 ${
            open
              ? "visible translate-y-0 scale-100 opacity-100"
              : "invisible -translate-y-3 scale-[0.985] opacity-0"
          }`}
        >
          <div className="flex max-h-[calc(100dvh-112px)] flex-col overflow-x-hidden overflow-y-auto overscroll-contain rounded-[24px] bg-white shadow-[0px_40px_80px_-10px_#00000080]">
            <div className="grid w-full shrink-0 grid-cols-3 items-start gap-[8px] px-4 min-[90rem]:flex pt-6 pb-4 xl:px-[24px] xl:pt-[32px] xl:pb-[24px]">
              {COLUMNS.map((column, index) => (
                <div
                  key={column.slug}
                  className={`group/col flex min-w-0 flex-1 flex-col items-start gap-[14px] rounded-[16px] px-3 py-4 transition-colors duration-200 hover:bg-[#faf6f0] xl:px-[12px] xl:py-[20px] ${
                    open ? "its-menu-col" : ""
                  }`}
                  style={{ "--i": index } as CSSProperties}
                >
                  <div className="flex w-full items-center gap-[8px]">
                    <span className="flex shrink-0 items-start rounded-[10px] bg-[#f3e9dd] p-[8px] transition-colors duration-200 group-hover/col:bg-white">
                      <span className="flex size-[18px] items-center justify-center">
                        <Image
                          src={`${ASSETS}/${column.menuIcon.name}.svg`}
                          alt={imgLabel(`${ASSETS}/${column.menuIcon.name}.svg`)} title={imgLabel(`${ASSETS}/${column.menuIcon.name}.svg`)}
                          aria-hidden
                          width={column.menuIcon.w}
                          height={column.menuIcon.h}
                          style={{ width: column.menuIcon.w, height: column.menuIcon.h }}
                          className="max-w-none"
                        />
                      </span>
                    </span>
                    <Link title={column.title}
                      href={categoryHref(column)}
                      onClick={onClose}
                      className="min-w-0 flex-1 wrap-anywhere rounded-sm font-jakarta text-[14px] leading-[1.5] font-bold tracking-[-0.075px] text-[#1c1714] hover:text-[#8e6339] focus-visible:outline-2 focus-visible:outline-[#c49a6c] xl:text-[15px]"
                    >
                      {column.title}
                    </Link>
                  </div>
                  <p className="w-full font-inter text-[12px] leading-[1.5] text-[#8a7e73]">
                    {column.tagline}
                  </p>
                  <div className="h-px w-full bg-[#e9e0d5]" aria-hidden />
                  <ul className="flex w-full flex-col items-start gap-[14px]">
                    {column.services.map((link) => (
                      <li key={link.slug} className="w-full">
                        <Link title={link.name}
                          href={serviceHref(column, link)}
                          onClick={onClose}
                          className="block w-full rounded-sm font-inter text-[13px] leading-[1.5] text-[#3d342e] transition-colors duration-150 hover:font-semibold hover:text-[#8e6339] focus-visible:font-semibold focus-visible:text-[#8e6339] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c49a6c] xl:text-[13.5px]"
                        >
                          {link.name}
                        </Link>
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
                    alt={imgLabel(`${ASSETS}/headset.svg`)} title={imgLabel(`${ASSETS}/headset.svg`)}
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
              <Link title="Talk to an expert"
                href="/#contact"
                onClick={onClose}
                className="group/cta flex shrink-0 items-center gap-[8px] rounded-full bg-[#c49a6c] px-[20px] py-[12px] font-jakarta text-[14px] leading-[1.5] font-semibold whitespace-nowrap text-[#15110d] transition-colors hover:bg-[#d9b88e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Talk to an expert</span>
                <span
                  aria-hidden
                  className="transition-transform duration-200 group-hover/cta:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
