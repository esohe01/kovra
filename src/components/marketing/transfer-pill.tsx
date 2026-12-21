"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

export function TransferPill({ amount }: { amount: string }) {
  const [complete, setComplete] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div className="mk-transfer-action">
      <motion.button
        type="button"
        className="mk-transfer-pill"
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        transition={{ duration: 0.12 }}
        onClick={() => setComplete(true)}
        aria-describedby="transfer-demo-note"
      >
        {complete ? "Sent " + amount : "Send " + amount}
      </motion.button>
      <p id="transfer-demo-note" aria-live="polite">
        {complete
          ? "Demo complete. No money was sent."
          : "Demo only. No money is sent."}
      </p>
    </div>
  );
}
