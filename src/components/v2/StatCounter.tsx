"use client";

import { useEffect, useRef } from "react";

interface StatCounterProps {
  value: string | number;
  durationMs?: number;
  className?: string;
}

/**
 * Counts smoothly from 0 up to the numeric portion of `value` once on first
 * scroll into view, preserving any prefix/suffix characters or zero-padding.
 */
export default function StatCounter({
  value,
  durationMs = 1100,
  className = "",
}: StatCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const raw = String(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const match = raw.match(/\d+/);
    if (!match || match.index === undefined) {
      el.textContent = raw;
      return;
    }

    const digits = match[0];
    const target = Number.parseInt(digits, 10);
    if (!Number.isFinite(target)) {
      el.textContent = raw;
      return;
    }

    const prefix = raw.slice(0, match.index);
    const suffix = raw.slice(match.index + digits.length);
    const padLength = digits.startsWith("0") && digits.length > 1 ? digits.length : 0;

    const format = (num: number) => {
      const formatted = padLength > 0 ? String(num).padStart(padLength, "0") : String(num);
      return `${prefix}${formatted}${suffix}`;
    };

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || target <= 0) {
      el.textContent = raw;
      return;
    }

    let rafId = 0;
    let hasAnimated = false;

    const startCount = () => {
      if (hasAnimated) return;
      hasAnimated = true;
      el.textContent = format(0);

      const startTime = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = progress >= 1 ? raw : format(current);

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            startCount();
            break;
          }
        }
      },
      {
        threshold: 0.2,
      },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [raw, durationMs]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`.trim()}>
      {raw}
    </span>
  );
}
