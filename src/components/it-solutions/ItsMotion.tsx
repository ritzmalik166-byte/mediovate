"use client";

import { useEffect, useRef } from "react";

const AUTO_TARGETS = "h2, h3, li, figure, form, [role='tablist']";
const SCRAMBLE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ01<>/_#";
const STAGGER_MS = 70;
const MAX_STAGGER_STEPS = 8;

function scramble(node: HTMLElement) {
  const original = node.textContent ?? "";
  if (!original || original.length > 40 || node.childElementCount > 0) return;
  const duration = 700;
  const start = performance.now();
  const tick = (now: number) => {
    const progress = Math.min((now - start) / duration, 1);
    const settled = Math.floor(progress * original.length);
    let out = original.slice(0, settled);
    for (let i = settled; i < original.length; i += 1) {
      out +=
        original[i] === " "
          ? " "
          : SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
    }
    node.textContent = progress < 1 ? out : original;
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/**
 * Motion layer for the /it-solutions page: tags content blocks for
 * scroll-reveal, decodes eyebrow labels, and drives the scroll progress bar
 * and the cursor glow. Sections need no markup changes to take part.
 */
export default function ItsMotion() {
  const progressRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-its-page]");
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.setAttribute("data-in", "");
          observer.unobserve(el);
          if (reducedMotion) continue;
          const label = el.matches("p.uppercase")
            ? el
            : el.querySelector<HTMLElement>("p.uppercase");
          if (label && !el.matches("li, figure, form")) scramble(label);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const tag = (el: HTMLElement, kind: string) => {
      if (el.hasAttribute("data-reveal")) return;
      el.setAttribute("data-reveal", kind);
      const siblings = el.parentElement
        ? Array.from(el.parentElement.children)
        : [el];
      const step = Math.min(siblings.indexOf(el), MAX_STAGGER_STEPS);
      el.style.setProperty("--rd", `${Math.max(step, 0) * STAGGER_MS}ms`);
      if (
        el.tagName === "LI" &&
        /rounded-\[/.test(el.className) &&
        /\bborder\b/.test(el.className)
      ) {
        el.setAttribute("data-card", "");
      }
    };

    const isFree = (el: Element) =>
      !el.matches(AUTO_TARGETS) &&
      !el.hasAttribute("data-reveal") &&
      !el.querySelector(AUTO_TARGETS) &&
      !el.querySelector("[data-reveal]");

    const scan = () => {
      const scopes = root.querySelectorAll<HTMLElement>(
        "main > section:not(#top), footer",
      );
      scopes.forEach((scope) => {
        scope.querySelectorAll<HTMLElement>(AUTO_TARGETS).forEach((el) => {
          if (el.hasAttribute("data-reveal")) return;
          const outer = el.parentElement?.closest(AUTO_TARGETS);
          if (outer && scope.contains(outer)) return;
          tag(el, "auto");

          // Bring the heading's neighbours (eyebrow, intro copy, CTA) along.
          if (el.tagName !== "H2" && el.tagName !== "H3") return;
          const parent = el.parentElement;
          if (!parent || parent === scope) return;
          Array.from(parent.children).forEach((sibling) => {
            if (sibling !== el && isFree(sibling)) {
              tag(sibling as HTMLElement, "auto");
            }
          });
          const grand = parent.parentElement;
          if (el.tagName !== "H2" || !grand || grand === scope) return;
          Array.from(grand.children).forEach((uncle) => {
            if (uncle !== parent && isFree(uncle)) {
              tag(uncle as HTMLElement, "auto");
            }
          });
        });
      });

      root
        .querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])")
        .forEach((el) => observer.observe(el));
    };

    scan();
    root.setAttribute("data-its-ready", "");

    // Tabs, filters and carousels mount new blocks after the first scan.
    let scanQueued = false;
    const mutations = new MutationObserver(() => {
      if (scanQueued) return;
      scanQueued = true;
      requestAnimationFrame(() => {
        scanQueued = false;
        scan();
      });
    });
    const main = root.querySelector("main");
    if (main) mutations.observe(main, { childList: true, subtree: true });

    // Scroll progress
    let progressQueued = false;
    const updateProgress = () => {
      progressQueued = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (progressRef.current) {
        progressRef.current.style.scale = `${ratio} 1`;
      }
    };
    const onScroll = () => {
      if (progressQueued) return;
      progressQueued = true;
      requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // Cursor glow (mouse only)
    let glowFrame = 0;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let glowActive = false;
    const moveGlow = () => {
      x += (targetX - x) * 0.14;
      y += (targetY - y) * 0.14;
      if (glowRef.current) {
        glowRef.current.style.translate = `${x}px ${y}px`;
      }
      glowFrame =
        Math.abs(targetX - x) + Math.abs(targetY - y) > 0.5
          ? requestAnimationFrame(moveGlow)
          : 0;
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!glowActive) {
        glowActive = true;
        x = targetX;
        y = targetY;
        glowRef.current?.setAttribute("data-on", "");
      }
      if (!glowFrame) glowFrame = requestAnimationFrame(moveGlow);
    };
    if (!reducedMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    return () => {
      observer.disconnect();
      mutations.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      if (glowFrame) cancelAnimationFrame(glowFrame);
      root.removeAttribute("data-its-ready");
    };
  }, []);

  return (
    <>
      <div className="its-progress" aria-hidden>
        <div ref={progressRef} className="its-progress-bar" />
      </div>
      <div ref={glowRef} className="its-cursor-glow" aria-hidden />
    </>
  );
}
