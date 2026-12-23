"use client";

import { AnimatePresence, m as motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { brand } from "@/config/brand";
import { motionTokens } from "@/config/motion";

const splashDuration = 760;

export function Splash() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    try {
      if (window.sessionStorage.getItem("landing-intro-seen")) return;
    } catch {
      // The splash can still play when session storage is unavailable.
    }

    let timer = 0;
    const frame = window.requestAnimationFrame(() => {
      try {
        window.sessionStorage.setItem("landing-intro-seen", "true");
      } catch {
        // Storage may be unavailable in private browsing.
      }
      setVisible(true);
      timer = window.setTimeout(() => setVisible(false), splashDuration);
    });
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [reduceMotion]);

  const skip = useCallback(() => setVisible(false), []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="mk-splash"
          role="dialog"
          aria-label={brand.name + " introduction"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: motionTokens.reduced }}
          onClick={skip}
        >
          <motion.svg
            viewBox="0 0 32 32"
            role="img"
            aria-label={brand.name}
            initial={{ opacity: 0.7, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: motionTokens.ui,
              ease: motionTokens.easeOut,
            }}
          >
            <motion.path
              d="M5 25V7h5v8l10-8h7l-12 10 12 8h-8l-9-6v6H5Z"
              pathLength={1}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              initial={{ pathLength: 0, opacity: 0.7 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: splashDuration / 1000, ease: "linear" }}
            />
          </motion.svg>
          <span>{brand.name}</span>
          <button type="button" onClick={skip}>
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
