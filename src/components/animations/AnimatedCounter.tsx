"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

export interface AnimatedCounterProps {
  /** The raw stat string or number, e.g. "25+", "10,000+", "100%", "₹12 LPA", "4.8/5" */
  value: string | number;
  /** Duration of count animation in seconds. Defaults to 2. */
  duration?: number;
  /** Delay before starting count-up animation in seconds. Defaults to 0. */
  delay?: number;
  /** Optional class names */
  className?: string;
}

export interface ParsedStat {
  isNumeric: boolean;
  prefix: string;
  target: number;
  suffix: string;
  decimals: number;
  hasCommas: boolean;
  raw?: string;
}

/**
 * Parses a statistic string or number into prefix, numeric target, and suffix.
 * Handles numbers with commas (10,000), decimals (4.8), currency/hash prefixes, and percentage/plus suffixes.
 */
export function parseStatValue(raw: string | number | undefined | null): ParsedStat {
  if (typeof raw === "number") {
    return {
      isNumeric: !isNaN(raw),
      prefix: "",
      target: raw,
      suffix: "",
      decimals: raw % 1 !== 0 ? 1 : 0,
      hasCommas: false,
    };
  }

  const str = String(raw || "").trim();
  const match = str.match(/^([^0-9.]*)([0-9]+(?:,[0-9]+)*(?:\.[0-9]+)?)(.*)$/);
  if (!match) {
    return {
      isNumeric: false,
      prefix: "",
      target: 0,
      suffix: "",
      decimals: 0,
      hasCommas: false,
      raw: str,
    };
  }

  const prefix = match[1];
  const numStr = match[2];
  const suffix = match[3];
  const hasCommas = numStr.includes(",");
  const cleanNumStr = numStr.replace(/,/g, "");
  const target = parseFloat(cleanNumStr);

  if (isNaN(target)) {
    return {
      isNumeric: false,
      prefix: "",
      target: 0,
      suffix: "",
      decimals: 0,
      hasCommas: false,
      raw: str,
    };
  }

  const decimals = cleanNumStr.includes(".")
    ? cleanNumStr.split(".")[1].length
    : 0;

  return { isNumeric: true, prefix, target, suffix, decimals, hasCommas };
}

/**
 * AnimatedCounter Component
 * Triggers a smooth count-up animation from 0 to the target number when scrolled into view.
 */
export default function AnimatedCounter({
  value,
  duration = 2,
  delay = 0,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();
  const hasAnimated = useRef(false);
  const controlsRef = useRef<{ stop: () => void } | null>(null);

  const parsed = useMemo(() => parseStatValue(value), [value]);

  // Initial SSR / fallback display
  const [displayValue, setDisplayValue] = useState<string>(() => String(value ?? ""));

  // Reset to zero on client mount prior to entering viewport
  useEffect(() => {
    if (parsed.isNumeric && !prefersReducedMotion && !hasAnimated.current && !isInView) {
      const zeroFormatted = (0).toFixed(parsed.decimals);
      setDisplayValue(`${parsed.prefix}${zeroFormatted}${parsed.suffix}`);
    }
  }, [parsed, prefersReducedMotion, isInView]);

  useEffect(() => {
    if (!parsed.isNumeric || prefersReducedMotion) {
      setDisplayValue(String(value ?? ""));
      return;
    }

    if (!isInView || hasAnimated.current) {
      return;
    }

    hasAnimated.current = true;

    // Set strictly to zero at the start of counting
    const zeroFormatted = (0).toFixed(parsed.decimals);
    setDisplayValue(`${parsed.prefix}${zeroFormatted}${parsed.suffix}`);

    const timer = setTimeout(() => {
      const controls = animate(0, parsed.target, {
        duration,
        ease: [0.16, 1, 0.3, 1], // easeOutExpo
        onUpdate(latest) {
          let formattedNum = latest.toFixed(parsed.decimals);
          if (parsed.hasCommas) {
            const parts = formattedNum.split(".");
            parts[0] = Number(parts[0]).toLocaleString("en-US");
            formattedNum = parts.join(".");
          }
          setDisplayValue(`${parsed.prefix}${formattedNum}${parsed.suffix}`);
        },
        onComplete() {
          setDisplayValue(String(value ?? ""));
        },
      });

      controlsRef.current = controls;
    }, delay * 1000);

    return () => {
      clearTimeout(timer);
      controlsRef.current?.stop();
    };
  }, [isInView, duration, delay, parsed, prefersReducedMotion, value]);

  return (
    <span
      ref={ref}
      className={`inline-block tabular-nums ${className}`}
      aria-label={String(value ?? "")}
    >
      {displayValue}
    </span>
  );
}
