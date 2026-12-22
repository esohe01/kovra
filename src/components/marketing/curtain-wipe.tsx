"use client";

import {
  AnimatePresence,
  m as motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { useRef, useState } from "react";
import { motionTokens } from "@/config/motion";

export function CurtainWipe() {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const reduceMotion = useReducedMotion();
  const [completed, setCompleted] = useState(false);

  return (
    <>
      <span ref={ref} className="mk-curtain-sentinel" aria-hidden="true" />
      <AnimatePresence>
        {inView && !completed && !reduceMotion && (
          <motion.div
            className="mk-curtain"
            aria-hidden="true"
            initial={{ y: "100%" }}
            animate={{ y: ["100%", "0%", "-100%"] }}
            transition={{
              duration: 0.55,
              ease: motionTokens.easeInOut,
              times: [0, 0.5, 1],
            }}
            onAnimationComplete={() => setCompleted(true)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
