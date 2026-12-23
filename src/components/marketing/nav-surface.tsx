"use client";

import { useSyncExternalStore, type ReactNode } from "react";

function subscribe(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

export function NavSurface({ children }: { children: ReactNode }) {
  const scrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 24,
    () => false,
  );
  return (
    <header className={scrolled ? "mk-nav mk-nav-scrolled" : "mk-nav"} id="top">
      {children}
    </header>
  );
}
