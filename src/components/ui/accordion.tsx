"use client";

import { useId, useState, type ReactNode } from "react";
import { Skeleton } from "./skeleton";

export function Accordion({
  title,
  children,
  disabled,
  loading,
  defaultOpen = false,
}: {
  title: string;
  children: ReactNode;
  disabled?: boolean;
  loading?: boolean;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="ui-accordion">
      <button
        type="button"
        className="ui-control ui-accordion-trigger"
        aria-expanded={open}
        aria-controls={id}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        onClick={() => setOpen(!open)}
      >
        {title}
        <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      <div id={id} hidden={!open && !loading} className="ui-accordion-content">
        {loading ? <Skeleton /> : children}
      </div>
    </div>
  );
}
