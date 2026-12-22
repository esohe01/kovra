"use client";

import {
  m as motion,
  useAnimationControls,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { usePageVisible } from "./use-page-visible";

export function CardParallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref, { amount: 0.4 });
  const pageVisible = usePageVisible();
  const float = useAnimationControls();

  useEffect(() => {
    if (reduceMotion || !inView || !pageVisible) {
      float.stop();
      float.set({ y: 0 });
      return;
    }
    void float.start({
      y: [0, -8, 0],
      transition: { duration: 6, ease: "easeInOut", repeat: Infinity },
    });
    return () => float.stop();
  }, [float, inView, pageVisible, reduceMotion]);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (
      reduceMotion ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    )
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateX.set(-y * 4);
    rotateY.set(x * 4);
  }

  function reset() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      ref={ref}
      className="mk-card-parallax"
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={move}
      onPointerLeave={reset}
    >
      <motion.div animate={float}>{children}</motion.div>
    </motion.div>
  );
}
