import { imgLabel } from "@/lib/imgLabel";
import type { ReactNode } from "react";

export function SectionEyebrow({
  label,
  dark = false,
  centered = false,
}: {
  label: string;
  dark?: boolean;
  centered?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-[10px] ${centered ? "justify-center" : ""}`}
    >
      <span className="relative block size-[12px] shrink-0" aria-hidden="true">
        <img
          src="/assets/figma/motifs/eyebrow-star.svg"
          alt={imgLabel("/assets/figma/motifs/eyebrow-star.svg")} title={imgLabel("/assets/figma/motifs/eyebrow-star.svg")}
          width={12}
          height={11}
          className="block size-full object-contain"
        />
      </span>
      <p
        className={`font-sans text-[13px] font-semibold uppercase leading-[1.5] tracking-[1.56px] whitespace-nowrap ${
          dark ? "text-[#7fb0ff]" : "text-[#1556d6]"
        }`}
      >
        {label}
      </p>
    </div>
  );
}

export function FigmaIconBox({
  src,
  alt = "",
  boxSizeClass = "size-[24px]",
  insetClass,
  wrapperClassName = "",
}: {
  src: string;
  alt?: string;
  boxSizeClass?: string;
  insetClass?: string;
  wrapperClassName?: string;
}) {
  return (
    <span className={`shrink-0 flex items-center justify-center ${wrapperClassName}`}>
      <span className={`relative block overflow-hidden ${boxSizeClass}`}>
        {insetClass ? (
          <span className={`absolute ${insetClass}`}>
            <img
              src={src}
              alt={alt} title={alt}
              className="block size-full object-contain"
            />
          </span>
        ) : (
          <img
            src={src}
            alt={alt} title={alt}
            className="block size-full object-contain"
          />
        )}
      </span>
    </span>
  );
}

export function OutlineArrowButton({
  href = "#contact",
  children,
  dark = false,
  className = "",
}: {
  href?: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`mv-btn group inline-flex items-center gap-[10px] rounded-[999px] border px-[28px] py-[17px] font-display text-[16px] font-semibold leading-[1.5] whitespace-nowrap ${
        dark
          ? "border-[#ffffff59] text-white hover:border-white hover:bg-white/10"
          : "border-[#0b1220] text-[#0b1220] hover:bg-[#0b1220] hover:text-white"
      } ${className}`}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-300 group-hover:translate-x-1"
      >
        →
      </span>
    </a>
  );
}
