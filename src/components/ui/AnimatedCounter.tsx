"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface AnimatedCounterProps {
  value: string; // e.g. "500+" or "84%"
  duration?: number; // ms
  className?: string;
}

function parseValue(raw: string): { num: number; suffix: string } {
  const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { num: 0, suffix: raw };
  return { num: parseFloat(match[1]), suffix: match[2] };
}

export default function AnimatedCounter({
  value,
  duration = 1500,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState("0");
  const { num, suffix } = parseValue(value);
  const hasDecimal = num % 1 !== 0;

  useEffect(() => {
    if (!isInView) return;
    let startTime: number | null = null;
    const startVal = 0;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startVal + (num - startVal) * eased;
      setDisplay(
        hasDecimal ? current.toFixed(1) : Math.round(current).toString()
      );
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [isInView, num, duration, hasDecimal]);

  return (
    <span
      ref={ref}
      className={className}
      style={{
        fontFamily: "var(--font-dm-mono)",
        color: "var(--accent-teal)",
      }}
    >
      {display}
      {suffix}
    </span>
  );
}
