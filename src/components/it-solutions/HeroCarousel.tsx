"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

const AUTOPLAY_MS = 10000;
const LABELS = ["Custom software", "Influencer marketing"];

/** Sliding hero: shows each child as a full-width slide, auto-advancing. */
export default function HeroCarousel({ children }: { children: ReactNode }) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef<{x:number; y:number} | null>(null);

  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);

  useEffect(() => {
    if (paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [index, paused, count, go]);

  return (
    <div
      className="relative overflow-hidden bg-[#15110d]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Mediovate services"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(e) => {touch.current = {x:e.touches[0].clientX,y:e.touches[0].clientY};}}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        const dx = e.changedTouches[0].clientX - touch.current.x;
        if (Math.abs(dx) > Math.max(50, Math.abs(dy))) go(index + (dx < 0 ? 1 : -1));
        touch.current = null;
      }}
    >
      <div
        className="flex items-stretch transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            className="w-full shrink-0 [&>section]:h-full"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={i !== index}
            inert={i !== index}
          >
            {slide}
          </div>
        ))}
      </div>

      {count > 1 && (
        <div className="absolute bottom-5 right-5 z-20 flex items-center gap-3 sm:right-8 lg:right-12 xl:bottom-8 xl:right-[120px]">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show slide ${i + 1}: ${LABELS[i] ?? ""}`}
              aria-current={i === index}
              className="group relative h-[6px] overflow-hidden rounded-full bg-[#ffffff26] transition-all duration-500 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d9b88e]"
              style={{ width: i === index ? 56 : 18 }}
            >
              {i === index && (
                <span
                  key={`${index}-${paused}`}
                  className="absolute inset-y-0 left-0 rounded-full bg-[#c49a6c]"
                  style={{
                    width: paused ? "100%" : undefined,
                    animation: paused ? undefined : `its-hero-progress ${AUTOPLAY_MS}ms linear forwards`,
                  }}
                />
              )}
            </button>
          ))}
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next slide"
            className="ml-1 flex size-10 items-center justify-center rounded-full border border-[#ffffff33] text-white transition-colors hover:border-white hover:bg-[#ffffff1a] outline-none focus-visible:outline-2 focus-visible:outline-[#d9b88e]"
          >
            <span aria-hidden>→</span>
          </button>
        </div>
      )}

      <style>{`@keyframes its-hero-progress{from{width:0}to{width:100%}}`}</style>
    </div>
  );
}
