"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function CurtainWipe() {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(false);
  const [played, setPlayed] = useState(false);

  useEffect(() => {
    if (!inView || reduceMotion || played) return;
    setPlayed(true);
    setActive(true);
  }, [inView, played, reduceMotion]);

  return (
    <>
      <span ref={ref} className="mk-curtain-sentinel" aria-hidden="true" />
      <AnimatePresence>
        {active && !reduceMotion && (
          <motion.div
            className="mk-curtain"
            aria-hidden="true"
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
            onAnimationComplete={() => setActive(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
