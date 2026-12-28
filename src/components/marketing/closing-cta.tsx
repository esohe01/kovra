"use client";

import { m as motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { motionTokens } from "@/config/motion";

const MotionLink = motion.create(Link);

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
  const reduceMotion = useReducedMotion();
  return (
    <div className="mk-closing-action">
      <MotionLink
        className="mk-button mk-button-primary"
        href="/sign-up"
        tabIndex={0}
        whileHover={reduceMotion ? undefined : { scale: 1.02 }}
        whileTap={reduceMotion ? undefined : { scale: motionTokens.pressScale }}
        transition={{
          duration: reduceMotion ? motionTokens.reduced : motionTokens.micro,
        }}
        aria-describedby="closing-action-note"
      >
        Open an account
      </MotionLink>
      <p id="closing-action-note" aria-live="polite">
        Start the mock account flow. No real account is created.
      </p>
    </div>
  );
}
