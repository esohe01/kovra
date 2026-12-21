"use client";

import {
  motion,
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

const copyContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.08 },
  },
};

const copyLine: Variants = {
  hidden: { y: 24, opacity: 1 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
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
      void controls.start("visible", { duration: 0.12 });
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
  const reduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const updateVisibility = () => {
      setPageVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", updateVisibility);
    return () =>
      document.removeEventListener("visibilitychange", updateVisibility);
  }, [controls]);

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
      initial={{ y: 16, opacity: 1 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: reduceMotion ? 0.12 : 0.5,
        ease: [0.22, 1, 0.36, 1],
        delay: reduceMotion ? 0 : 0.2,
      }}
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

function usePageVisible() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const update = () => {
      setVisible(!document.hidden);
    };
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  return visible;
}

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
        const progress = Math.min((now - started) / 800, 1);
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
  const pageVisible = usePageVisible();
  const enabled = inView && pageVisible;

  return (
    <div
      ref={ref}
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
    </div>
  );
}
