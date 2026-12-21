"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";

export function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ y: reduceMotion ? 0 : 16, opacity: 1 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: reduceMotion ? 0.12 : 0.28,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

export function SurfaceCrossfade({ from }: { from: "dark" | "light" }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const reduceMotion = useReducedMotion();
  const previousSurface = from === "dark" ? "var(--ink-950)" : "var(--surface)";
  const nextSurface = from === "dark" ? "var(--bg)" : "var(--ink-950)";

  return (
    <>
      <motion.div
        ref={ref}
        className="mk-surface-crossfade"
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={inView ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: reduceMotion ? 0.12 : 0.4 }}
        style={{
          background: `linear-gradient(180deg, ${previousSurface}, ${nextSurface})`,
        }}
      />
      <noscript>
        <style>{".mk-surface-crossfade{display:none}"}</style>
      </noscript>
    </>
  );
}
