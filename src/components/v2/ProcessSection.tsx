"use client";

import { imgLabel } from "@/lib/imgLabel";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_DATA } from "@/data/v2/homepage";
import { OutlineArrowButton, SectionEyebrow } from "./shared";

gsap.registerPlugin(ScrollTrigger);

const STAGE_COUNT = PROCESS_DATA.steps.length;

function getStageFromProgress(progress: number): number {
  const clamped = Math.max(0, Math.min(1, progress));
  const segments = STAGE_COUNT - 1;
  // Activate stage i right as the line reaches node i (i / segments), with a small lead-in
  for (let i = STAGE_COUNT - 1; i >= 1; i--) {
    if (clamped >= i / segments - 0.025) {
      return i;
    }
  }
  return 0;
}

export default function ProcessSection() {
  const [activeStage, setActiveStage] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const desktopTimelineRef = useRef<HTMLDivElement>(null);
  const desktopTrackRef = useRef<HTMLDivElement>(null);
  const desktopFillRef = useRef<HTMLDivElement>(null);
  const desktopCircleRefs = useRef<(HTMLDivElement | null)[]>([]);

  const mobilePinRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const mobileFillRef = useRef<HTMLDivElement>(null);
  const mobileCircleRefs = useRef<(HTMLDivElement | null)[]>([]);

  const activeTriggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      const frame = window.requestAnimationFrame(() => {
        setReducedMotion(true);
        setActiveStage(STAGE_COUNT - 1);
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };
    window.addEventListener("app-scroll", onLenisScroll, { passive: true });

    const syncDesktopTrackGeometry = () => {
      const container = desktopTimelineRef.current;
      const track = desktopTrackRef.current;
      const firstCircle = desktopCircleRefs.current[0];
      const lastCircle = desktopCircleRefs.current[STAGE_COUNT - 1];
      if (!container || !track || !firstCircle || !lastCircle) return;

      const containerRect = container.getBoundingClientRect();
      const firstRect = firstCircle.getBoundingClientRect();
      const lastRect = lastCircle.getBoundingClientRect();

      const startX = firstRect.left - containerRect.left + firstRect.width / 2;
      const endX = lastRect.left - containerRect.left + lastRect.width / 2;
      const span = Math.max(0, endX - startX);

      track.style.left = `${startX}px`;
      track.style.width = `${span}px`;
    };

    const syncMobileTrackGeometry = () => {
      const container = mobilePinRef.current;
      const track = mobileTrackRef.current;
      const firstCircle = mobileCircleRefs.current[0];
      const lastCircle = mobileCircleRefs.current[STAGE_COUNT - 1];
      if (!container || !track || !firstCircle || !lastCircle) return;

      const containerRect = container.getBoundingClientRect();
      const firstRect = firstCircle.getBoundingClientRect();
      const lastRect = lastCircle.getBoundingClientRect();

      const centerX = firstRect.left - containerRect.left + firstRect.width / 2;
      const startY = firstRect.top - containerRect.top + firstRect.height / 2;
      const endY = lastRect.top - containerRect.top + lastRect.height / 2;
      const span = Math.max(0, endY - startY);

      track.style.left = `${centerX - 1}px`;
      track.style.top = `${startY}px`;
      track.style.height = `${span}px`;
    };

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const section = sectionRef.current;
      const fill = desktopFillRef.current;
      if (!section || !fill) return;

      syncDesktopTrackGeometry();
      gsap.set(fill, { scaleX: 0, transformOrigin: "left center" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=1650",
          scrub: 0.4,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: syncDesktopTrackGeometry,
          onUpdate: (self) => {
            const nextStage = getStageFromProgress(self.progress);
            setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
          },
          onEnterBack: () => {
            if (activeTriggerRef.current) {
              setActiveStage(
                getStageFromProgress(activeTriggerRef.current.progress),
              );
            }
          },
        },
      });

      tl.to(fill, {
        scaleX: 1,
        ease: "none",
        duration: 1,
      });

      activeTriggerRef.current = tl.scrollTrigger ?? null;

      return () => {
        activeTriggerRef.current = null;
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    mm.add("(max-width: 1023px)", () => {
      const pinTarget = mobilePinRef.current;
      const fill = mobileFillRef.current;
      if (!pinTarget || !fill) return;

      syncMobileTrackGeometry();
      gsap.set(fill, { scaleY: 0, transformOrigin: "top center" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinTarget,
          start: "top 92px",
          end: "+=1300",
          scrub: 0.4,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: syncMobileTrackGeometry,
          onUpdate: (self) => {
            const nextStage = getStageFromProgress(self.progress);
            setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
          },
        },
      });

      tl.to(fill, {
        scaleY: 1,
        ease: "none",
        duration: 1,
      });

      activeTriggerRef.current = tl.scrollTrigger ?? null;

      return () => {
        activeTriggerRef.current = null;
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("app-scroll", onLenisScroll);
      window.removeEventListener("resize", handleResize);
      mm.revert();
    };
  }, []);

  const handleStageSelect = (idx: number) => {
    const st = activeTriggerRef.current;
    if (!st || reducedMotion) {
      setActiveStage(idx);
      return;
    }

    const targetProgress = idx === 0 ? 0.01 : idx / (STAGE_COUNT - 1);
    const targetScrollY = st.start + (st.end - st.start) * targetProgress;

    if (window.__lenis) {
      window.__lenis.scrollTo(targetScrollY, { duration: 0.7 });
    } else {
      window.scrollTo({ top: targetScrollY, behavior: "smooth" });
    }
  };

  const getStageState = (idx: number) => {
    if (idx < activeStage) return "completed";
    if (idx === activeStage) return "active";
    return "subdued";
  };

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative w-full overflow-x-clip bg-[#050b1a] py-[64px] lg:py-[120px]"
    >
      {/* Background Glow */}
      <img
        src={PROCESS_DATA.glowMotif}
        alt={imgLabel(PROCESS_DATA.glowMotif)} title={imgLabel(PROCESS_DATA.glowMotif)}
        aria-hidden="true"
        className="pointer-events-none absolute left-[700px] top-[-200px] h-[700px] w-[1000px] max-w-none"
      />

      <div className="mv-container relative z-10 flex flex-col gap-[40px] lg:gap-[64px]">
        {/* Header Row */}
        <div className="flex flex-col items-start justify-between gap-[24px] lg:flex-row lg:items-end lg:gap-[28px]">
          <div className="flex max-w-[640px] flex-col items-start gap-[18px] lg:gap-[20px]">
            <SectionEyebrow label={PROCESS_DATA.eyebrow} dark />
            <h2 className="font-display text-[34px] font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-[44px] lg:text-[52px] lg:tracking-[-1.3px]">
              <span>{PROCESS_DATA.headingPrefix}</span>
              <span className="text-[#5c9bff]">
                {PROCESS_DATA.headingAccent}
              </span>
            </h2>
          </div>

          <div className="flex max-w-[420px] flex-col items-start gap-[20px] lg:gap-[24px]">
            <p className="font-sans text-[16px] font-normal leading-[1.6] text-[#9aa6bd] sm:text-[17px]">
              {PROCESS_DATA.description}
            </p>
            <OutlineArrowButton href={PROCESS_DATA.headerCta.href} dark>
              {PROCESS_DATA.headerCta.label}
            </OutlineArrowButton>
          </div>
        </div>

        {/* Desktop Horizontal 6-Step Timeline */}
        <div
          ref={desktopTimelineRef}
          className="relative hidden grid-cols-6 gap-[20px] lg:grid"
        >
          {/* Full-width subtle reference track matching Figma */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[31px] h-[2px] bg-[#3d8bff26]"
          />

          {/* Measured Center-to-Center Progress Track */}
          <div
            ref={desktopTrackRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-[31px] h-[2px] overflow-visible"
          >
            <div
              ref={desktopFillRef}
              style={
                reducedMotion
                  ? { transform: "scaleX(1)", transformOrigin: "left center" }
                  : undefined
              }
              className="h-full w-full rounded-full bg-gradient-to-r from-[#1a69fd] via-[#3d8bff] to-[#5c9bff] shadow-[0_0_12px_rgba(61,139,255,0.65)]"
            />
          </div>

          {PROCESS_DATA.steps.map((item, idx) => {
            const state = getStageState(idx);
            const isFilled = state === "active" || state === "completed";
            const isCurrent = state === "active";

            return (
              <div
                key={item.step}
                onClick={() => handleStageSelect(idx)}
                className="group relative flex cursor-pointer flex-col items-start gap-[16px]"
              >
                <div
                  ref={(el) => {
                    desktopCircleRefs.current[idx] = el;
                  }}
                  className="relative z-10 flex size-[64px] items-center justify-center"
                >
                  <button
                    type="button"
                    aria-current={isCurrent ? "step" : undefined}
                    aria-label={`Stage ${item.step}: ${item.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStageSelect(idx);
                    }}
                    className={`flex h-full w-full origin-bottom items-center justify-center rounded-[999px] transition-all duration-300 ${
                      isCurrent
                        ? "scale-[1.28] bg-[#1a69fd] text-[#050b1a] shadow-[0_0_32px_rgba(26,105,253,0.65)] ring-4 ring-[#1a69fd]/25"
                        : isFilled
                          ? "scale-100 bg-[#1a69fd] text-[#050b1a] shadow-[0_0_16px_rgba(26,105,253,0.35)]"
                          : "scale-100 border-[1.5px] border-[#1a69fd]/65 bg-[#050b1a] text-[#7fb0ff]/65 group-hover:border-[#5c9bff] group-hover:text-[#7fb0ff]"
                    }`}
                  >
                    <span className="font-display text-[18px] font-bold leading-[1.5]">
                      {item.step}
                    </span>
                  </button>
                </div>

                <div
                  className={`flex origin-top-left flex-col gap-[16px] transition-transform duration-300 will-change-transform ${
                    isCurrent ? "scale-[1.08]" : "scale-100"
                  }`}
                >
                  <h3
                    className={`font-display text-[19px] font-bold leading-[1.5] tracking-[-0.19px] transition-opacity duration-300 ${
                      isFilled
                        ? "text-white opacity-100"
                        : "text-white opacity-45 group-hover:opacity-75"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`font-sans text-[14px] font-normal leading-[1.6] transition-opacity duration-300 ${
                      isFilled
                        ? "text-[#9aa6bd] opacity-100"
                        : "text-[#9aa6bd] opacity-45 group-hover:opacity-70"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet Vertical 6-Step Timeline */}
        <div
          ref={mobilePinRef}
          className="relative flex flex-col gap-[20px] py-2 sm:gap-[24px] lg:hidden"
        >
          {/* Vertical Track connecting circles 01 -> 06 */}
          <div
            ref={mobileTrackRef}
            aria-hidden="true"
            className="pointer-events-none absolute w-[2px] bg-[#3d8bff26]"
          >
            <div
              ref={mobileFillRef}
              style={
                reducedMotion
                  ? { transform: "scaleY(1)", transformOrigin: "top center" }
                  : undefined
              }
              className="h-full w-full rounded-full bg-gradient-to-b from-[#1a69fd] via-[#3d8bff] to-[#5c9bff] shadow-[0_0_10px_rgba(61,139,255,0.65)]"
            />
          </div>

          {PROCESS_DATA.steps.map((item, idx) => {
            const state = getStageState(idx);
            const isFilled = state === "active" || state === "completed";
            const isCurrent = state === "active";

            return (
              <div
                key={item.step}
                onClick={() => handleStageSelect(idx)}
                className="group relative flex cursor-pointer items-start gap-[16px] sm:gap-[20px]"
              >
                <div
                  ref={(el) => {
                    mobileCircleRefs.current[idx] = el;
                  }}
                  className="relative z-10 flex size-[48px] shrink-0 items-center justify-center sm:size-[56px]"
                >
                  <button
                    type="button"
                    aria-current={isCurrent ? "step" : undefined}
                    aria-label={`Stage ${item.step}: ${item.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStageSelect(idx);
                    }}
                    className={`flex h-full w-full origin-bottom items-center justify-center rounded-[999px] transition-all duration-300 ${
                      isCurrent
                        ? "scale-[1.22] bg-[#1a69fd] text-[#050b1a] shadow-[0_0_28px_rgba(26,105,253,0.65)] ring-4 ring-[#1a69fd]/25"
                        : isFilled
                          ? "scale-100 bg-[#1a69fd] text-[#050b1a] shadow-[0_0_14px_rgba(26,105,253,0.35)]"
                          : "scale-100 border-[1.5px] border-[#1a69fd]/65 bg-[#050b1a] text-[#7fb0ff]/65"
                    }`}
                  >
                    <span className="font-display text-[16px] font-bold leading-[1.5] sm:text-[17px]">
                      {item.step}
                    </span>
                  </button>
                </div>

                <div
                  className={`flex flex-1 origin-left flex-col gap-[4px] pr-3 pt-[2px] transition-transform duration-300 will-change-transform sm:gap-[6px] sm:pr-4 sm:pt-[4px] ${
                    isCurrent ? "scale-[1.05]" : "scale-100"
                  }`}
                >
                  <h3
                    className={`font-display text-[17px] font-bold leading-[1.35] tracking-[-0.18px] transition-opacity duration-300 sm:text-[19px] ${
                      isFilled ? "text-white opacity-100" : "text-white opacity-45"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`font-sans text-[13px] font-normal leading-[1.55] transition-opacity duration-300 sm:text-[14px] ${
                      isFilled
                        ? "text-[#9aa6bd] opacity-100"
                        : "text-[#9aa6bd] opacity-45"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
