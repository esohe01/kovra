"use client";

import {
  AnimatePresence,
  m as motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { motionTokens } from "@/config/motion";

type DemoStage = "idle" | "approach" | "press" | "complete";

export function TransferPill({ amount }: { amount: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [stage, setStage] = useState<DemoStage>("idle");
  const reduceMotion = useReducedMotion();
  const complete = stage === "complete";

  useEffect(() => {
    if (!inView || complete) return;
    if (reduceMotion) {
      const timer = window.setTimeout(() => setStage("complete"), 0);
      return () => window.clearTimeout(timer);
    }
    const timers = [
      window.setTimeout(() => setStage("approach"), 100),
      window.setTimeout(() => setStage("press"), 600),
      window.setTimeout(
        () => setStage("complete"),
        600 + motionTokens.reduced * 1000,
      ),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [inView, complete, reduceMotion]);

  return (
    <div ref={ref} className="mk-transfer-action">
      <div className="mk-transfer-control">
        <motion.button
          type="button"
          className="mk-transfer-pill"
          tabIndex={0}
          animate={{
            scale:
              stage === "press" && !reduceMotion ? motionTokens.pressScale : 1,
          }}
          whileTap={
            reduceMotion ? undefined : { scale: motionTokens.pressScale }
          }
          transition={{ duration: motionTokens.reduced }}
          onClick={() => setStage("complete")}
          aria-describedby="transfer-demo-note"
        >
          {complete ? "Sent " + amount : "Send " + amount}
        </motion.button>
        <AnimatePresence>
          {(stage === "approach" || stage === "press") && !reduceMotion && (
            <motion.svg
              className="mk-transfer-cursor"
              viewBox="0 0 24 24"
              aria-hidden="true"
              initial={{ x: 16, y: 12, opacity: 0.8 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: motionTokens.ui,
                ease: motionTokens.easeOut,
              }}
            >
              <path
                d="M3 2 19 14l-7 1-3 6Z"
                fill="currentColor"
                stroke="var(--ink-950)"
                strokeWidth="1.5"
              />
            </motion.svg>
          )}
        </AnimatePresence>
      </div>
      <p id="transfer-demo-note" aria-live="polite">
        {complete
          ? "Demo complete. No money was sent."
          : "Demo only. No money is sent."}
      </p>
    </div>
  );
}
