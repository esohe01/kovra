import { Menu, X } from "lucide-react";
import Link from "next/link";

export function MobileMenu({ links }: { links: { label: string; href: string }[] }) {
  return (
    <details className="mk-mobile-menu">
      <summary>
        <Menu className="mk-menu-open" size={20} strokeWidth={1.75} aria-hidden="true" />
        <X className="mk-menu-close" size={20} strokeWidth={1.75} aria-hidden="true" />
        Menu
      </summary>
      <div className="mk-menu-sheet">
        {links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        <Link className="mk-login" href="/sign-in">Log in</Link>
        <Link className="mk-button mk-button-primary" href="/sign-up">Open an account</Link>
      </div>
    </details>
  );
}
