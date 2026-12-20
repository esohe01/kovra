"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";

export function MobileMenu({ links }: { links: { label: string; href: string }[] }) {
  return (
    <details className="mk-mobile-menu" onKeyDown={event => {
      if (event.key === "Escape") {
        event.currentTarget.open = false;
        event.currentTarget.querySelector("summary")?.focus();
      }
    }}>
      <summary>
        <Menu className="mk-menu-open" size={20} strokeWidth={1.75} aria-hidden="true" />
        <X className="mk-menu-close" size={20} strokeWidth={1.75} aria-hidden="true" />
        Menu
      </summary>
      <div className="mk-menu-sheet" onClick={event => {
        if ((event.target as HTMLElement).closest("a")) event.currentTarget.closest("details")?.removeAttribute("open");
      }}>
        {links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        <button className="mk-login" disabled>Log in</button>
        <Link className="mk-button mk-button-primary" href="#get-started">Open an account</Link>
      </div>
    </details>
  );
}
