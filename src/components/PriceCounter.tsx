"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface PriceCounterProps {
  value: number;
  prefix?: string;
  className?: string;
  duration?: number;
}

export default function PriceCounter({ value, prefix = "₹", className = "", duration = 1200 }: PriceCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10px" });
  const [display, setDisplay] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;

    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}{display.toLocaleString("en-IN")}
    </span>
  );
}
