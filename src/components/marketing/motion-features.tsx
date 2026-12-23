"use client";

import { domAnimation, LazyMotion } from "framer-motion";
import type { ReactNode } from "react";

// The landing page uses gestures and entrances, but no layout animations.
export function MotionFeatures({ children }: { children: ReactNode }) {
  return <LazyMotion features={domAnimation} strict>{children}</LazyMotion>;
}
