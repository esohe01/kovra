"use client";

import { useEffect } from "react";
import { Button } from "./button";

export function Toast({
  message,
  onDismiss,
  duration = 4000,
  disabled,
  loading,
}: {
  message: string;
  onDismiss: () => void;
  duration?: number;
  disabled?: boolean;
  loading?: boolean;
}) {
  useEffect(() => {
    if (!duration || disabled || loading) return;
    const timer = window.setTimeout(onDismiss, duration);
    return () => window.clearTimeout(timer);
  }, [duration, disabled, loading, onDismiss]);

  return (
    <div className="ui-toast" role="status" aria-busy={loading || undefined}>
      <span>{loading ? "Loading…" : message}</span>
      <Button
        variant="ghost"
        disabled={disabled || loading}
        onClick={onDismiss}
      >
        Dismiss
      </Button>
    </div>
  );
}
