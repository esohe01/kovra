"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { Button } from "./button";
import { Skeleton } from "./skeleton";

export function Modal({
  open,
  onClose,
  title,
  children,
  sheet = false,
  loading = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  sheet?: boolean;
  loading?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={"ui-dialog" + (sheet ? " ui-sheet" : "")}
      aria-labelledby={titleId}
      aria-busy={loading || undefined}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (open) onClose();
      }}
    >
      <div className="ui-dialog-header">
        <h2 id={titleId}>{title}</h2>
        <Button variant="ghost" onClick={onClose}>
          Close
        </Button>
      </div>
      {loading ? <Skeleton /> : children}
    </dialog>
  );
}
