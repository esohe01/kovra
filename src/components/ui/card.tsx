import type { ReactNode } from "react";
import { Skeleton } from "./skeleton";

export function Card({
  children,
  loading = false,
}: {
  children: ReactNode;
  loading?: boolean;
}) {
  return (
    <div className="ui-card" aria-busy={loading || undefined}>
      {loading ? <Skeleton /> : children}
    </div>
  );
}
