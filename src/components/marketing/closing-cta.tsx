"use client";

import { m as motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { motionTokens } from "@/config/motion";

export function ClosingGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      className="mk-closing-glow"
      aria-hidden="true"
      initial={{ opacity: 0.72 }}
      animate={{ opacity: inView ? 1 : 0.72 }}
      transition={{
        duration: reduceMotion ? motionTokens.reduced : motionTokens.scene,
      }}
    />
  );
}

export function ClosingCta() {
  const [clicked, setClicked] = useState(false);
  const reduceMotion = useReducedMotion();
  return (
    <div className="mk-closing-action">
      <motion.button
        type="button"
        className="mk-button mk-button-primary"
        whileHover={reduceMotion ? undefined : { scale: 1.02 }}
        whileTap={reduceMotion ? undefined : { scale: motionTokens.pressScale }}
        transition={{
          duration: reduceMotion ? motionTokens.reduced : motionTokens.micro,
        }}
        onClick={() => setClicked(true)}
        aria-describedby="closing-action-note"
      >
        Open an account
      </motion.button>
      <p id="closing-action-note" aria-live="polite">
        {clicked
          ? "Account opening will be available in a later phase."
          : "Account opening is not available in this demo."}
      </p>
    </div>
  );
}
