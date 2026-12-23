"use client";

import { m as motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";
import { motionTokens } from "@/config/motion";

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
      data-motion-enter="true"
      // Keep the first render identical on the server and client. The reduced
      // motion preference only changes the transition after hydration.
      initial={{ y: 16, opacity: 0.88 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: reduceMotion ? motionTokens.reduced : motionTokens.ui,
        delay: reduceMotion ? 0 : delay,
        ease: motionTokens.easeOut,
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
  const [finished, setFinished] = useState(false);
  const previousSurface = from === "dark" ? "var(--ink-950)" : "var(--surface)";
  const nextSurface = from === "dark" ? "var(--bg)" : "var(--ink-950)";

  return (
    <>
      {!finished && (
        <motion.div
          ref={ref}
          className="mk-surface-crossfade"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={inView ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: reduceMotion ? motionTokens.reduced : 0.4 }}
          onAnimationComplete={() => {
            if (inView) setFinished(true);
          }}
          style={{
            background: `linear-gradient(180deg, ${previousSurface}, ${nextSurface})`,
          }}
        />
      )}
      <noscript>
        <style>{".mk-surface-crossfade{display:none}"}</style>
      </noscript>
    </>
  );
}
