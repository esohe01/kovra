import type { ReactNode } from "react";
import { Skeleton } from "./skeleton";

export function Accordion({ title, children, disabled, loading, defaultOpen = false }: {
  title: string;
  children: ReactNode;
  disabled?: boolean;
  loading?: boolean;
  defaultOpen?: boolean;
}) {
  if (disabled || loading) {
    return (
      <div className="ui-accordion">
        <button type="button" className="ui-control ui-accordion-trigger" disabled aria-busy={loading || undefined}>
          {title}<span aria-hidden="true">+</span>
        </button>
        {loading && <div className="ui-accordion-content"><Skeleton /></div>}
      </div>
    );
  }

  return (
    <details className="ui-accordion" open={defaultOpen}>
      <summary className="ui-control ui-accordion-trigger">
        {title}
        <span className="ui-accordion-plus" aria-hidden="true">+</span>
        <span className="ui-accordion-minus" aria-hidden="true">−</span>
      </summary>
      <div className="ui-accordion-content">{children}</div>
    </details>
  );
}
