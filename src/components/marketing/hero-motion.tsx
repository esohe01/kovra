"use client";

import {
  m as motion,
  useAnimationControls,
  useInView,
  useMotionValue,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import { motionTokens } from "@/config/motion";
import { usePageVisible } from "./use-page-visible";

const copyContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: motionTokens.copyStagger,
      delayChildren: motionTokens.copyStagger,
    },
  },
};

const copyLine: Variants = {
  hidden: { y: 24, opacity: 0.88 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: motionTokens.ui, ease: motionTokens.easeOut },
  },
};

export function HeroSequence({
  eyebrow,
  headline,
  supportingCopy,
  actions,
}: {
  eyebrow: ReactNode;
  headline: ReactNode;
  supportingCopy: ReactNode;
  actions: ReactNode;
}) {
  const controls = useAnimationControls();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      void controls.start("visible", { duration: motionTokens.reduced });
      return;
    }
    controls.set("hidden");
    void controls.start("visible");
  }, [controls, reduceMotion]);

  return (
    <motion.div
      variants={copyContainer}
      initial={false}
      animate={controls}
      className="mk-hero-sequence"
    >
      <motion.div variants={copyLine}>{eyebrow}</motion.div>
      <motion.div variants={copyLine}>{headline}</motion.div>
      <motion.div variants={copyLine}>{supportingCopy}</motion.div>
      <motion.div variants={copyLine}>{actions}</motion.div>
    </motion.div>
  );
}

export function HeroCardMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const controls = useAnimationControls();
  const entrance = useAnimationControls();
  const reduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const pageVisible = usePageVisible();

  useEffect(() => {
    if (reduceMotion) {
      entrance.set({ y: 0 });
      return;
    }
    void entrance.start({
      y: [16, 0],
      transition: {
        duration: motionTokens.scene,
        delay: 0.2,
        ease: motionTokens.easeOut,
      },
    });
  }, [entrance, reduceMotion]);

  useEffect(() => {
    if (reduceMotion || !inView || !pageVisible) {
      void controls.stop();
      controls.set({ y: 0 });
      return;
    }
    void controls.start({
      y: [0, -8, 0],
      transition: { duration: 6, ease: "easeInOut", repeat: Infinity },
    });
    return () => {
      void controls.stop();
    };
  }, [controls, inView, pageVisible, reduceMotion]);

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (
      reduceMotion ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    )
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateX.set(-y * 5);
    rotateY.set(x * 5);
  }

  function resetTilt() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      ref={ref}
      className="mk-hero-card-motion"
      initial={false}
      animate={entrance}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={tilt}
      onPointerLeave={resetTilt}
    >
      <motion.div animate={controls}>{children}</motion.div>
    </motion.div>
  );
}

const statTargets = [
  { label: "Support hours", value: 24, suffix: "/7" },
  { label: "Fees", value: 0, suffix: "" },
  { label: "Transfer timing", value: 2, suffix: "s" },
  { label: "Deposit cover", value: 0, suffix: "" },
];

function StatCount({
  target,
  enabled,
  reduceMotion,
}: {
  target: number;
  enabled: boolean;
  reduceMotion: boolean;
}) {
  const [value, setValue] = useState(target);
  useEffect(() => {
    if (!enabled) return;
    if (reduceMotion) return;
    let frame = 0;
    frame = requestAnimationFrame(() => {
      setValue(0);
      const started = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(
          (now - started) / (motionTokens.count * 1000),
          1,
        );
        setValue(Math.round(target * progress));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [enabled, reduceMotion, target]);
  return <>{value}</>;
}

export function HeroStats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const entrance = useAnimationControls();
  const pageVisible = usePageVisible();
  const enabled = inView && pageVisible;

  useEffect(() => {
    if (reduceMotion) return;
    void entrance.start({
      y: [12, 0],
      opacity: [0.88, 1],
      transition: {
        duration: motionTokens.ui,
        delay: 0.6,
        ease: motionTokens.easeOut,
      },
    });
  }, [entrance, reduceMotion]);

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={entrance}
      className="mk-stats"
      aria-label="Sample details pending legal review"
    >
      {statTargets.map((stat) => (
        <div key={stat.label}>
          <strong className="mk-stat-value">
            <StatCount
              target={stat.value}
              enabled={enabled}
              reduceMotion={Boolean(reduceMotion)}
            />
            {stat.suffix}
          </strong>
          <span>{stat.label} · TODO-LEGAL pending</span>
        </div>
      ))}
    </motion.div>
  );
}
