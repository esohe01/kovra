import Link from "next/link";
import { brand } from "@/config/brand";
import { MobileMenu } from "./mobile-menu";

const links = [
  { label: "Accounts", href: "#accounts" },
  { label: "Payments", href: "#payments" },
  { label: "Cards", href: "#cards" },
  { label: "Business", href: "#business" },
];

export function BrandMark() {
  return (
    <span className="mk-brand">
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
        <path d="M5 25V7h5v8l10-8h7l-12 10 12 8h-8l-9-6v6H5Z" fill="currentColor" />
      </svg>
      <span>{brand.name}</span>
    </span>
  );
}

export function SiteNav() {
  return (
    <header className="mk-nav" id="top">
      <nav className="mk-wrap mk-nav-inner" aria-label="Main navigation">
        <Link href="#top" className="mk-brand-link" aria-label={brand.name + " home"}><BrandMark /></Link>
        <div className="mk-desktop-nav">
          {links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </div>
        <div className="mk-nav-actions">
          <button className="mk-login" disabled>Log in</button>
          <Link className="mk-button mk-button-primary" href="#get-started">Open an account</Link>
        </div>
        <MobileMenu links={links} />
      </nav>
    </header>
  );
}
