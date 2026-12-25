"use client";

import { m as motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { motionTokens } from "@/config/motion";
import { formatMoney } from "@/lib/money";

export function PreviewBalance({ minorUnits }: { minorUnits: number }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(minorUnits);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    let frame = 0;
    let started = 0;
    const tick = (now: number) => {
      if (!started) started = now;
      const progress = Math.min(
        (now - started) / (motionTokens.balance * 1000),
        1,
      );
      setValue(Math.round(minorUnits * progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, minorUnits, reduceMotion]);

  return (
    <strong ref={ref} className="money">
      <span aria-hidden="true">{formatMoney(reduceMotion ? minorUnits : value)}</span>
      <span className="sr-only">{formatMoney(minorUnits)}</span>
    </strong>
  );
}

export function PreviewBars({ bars }: { bars: number[] }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className="mk-bars"
      role="img"
      aria-label="Sample cash flow varies across seven periods"
      initial={false}
      whileInView={reduceMotion ? undefined : { scaleY: [0.7, 1] }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: motionTokens.chart, ease: motionTokens.easeOut }}
      style={{ transformOrigin: "bottom" }}
    >
      {bars.map((height, index) => (
        <span key={index} style={{ height: height + "%" }} />
      ))}
    </motion.div>
  );
}
