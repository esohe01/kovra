"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { brand } from "@/config/brand";
import { SignOutButton } from "@/components/auth/sign-out-button";

const tabs = [
  { href: "/dashboard", label: "Overview", short: "Home" },
  { href: "/transactions", label: "Transactions", short: "Activity" },
  { href: "/cards", label: "Cards", short: "Cards" },
  { href: "/profile", label: "Profile", short: "Profile" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="app-shell">
      <aside className="app-sidebar" aria-label="Main navigation">
        <Link className="app-brand" href="/dashboard" aria-label={brand.name + " overview"}>
          <span className="app-brand-mark" aria-hidden="true">K</span>{brand.name}
        </Link>
        <p className="app-nav-label">Menu</p>
        <nav className="app-nav">
          {tabs.map((tab) => (
            <Link key={tab.href} href={tab.href} aria-current={pathname === tab.href ? "page" : undefined}>
              <span aria-hidden="true" className="app-nav-icon">{tab.short.slice(0, 1)}</span>{tab.label}
            </Link>
          ))}
        </nav>
        <div className="app-sidebar-note"><span className="app-status-dot" /> Sample account</div>
      </aside>
      <div className="app-main-column">
        <header className="app-topbar">
          <div className="app-topbar-mobile-brand"><span className="app-brand-mark" aria-hidden="true">K</span>{brand.name}</div>
          <span className="app-topbar-spacer" />
          <span className="app-user-initial" aria-hidden="true">D</span>
          <details className="app-user-menu">
            <summary aria-label="Account menu"><span>Demo User</span><span aria-hidden="true">⌄</span></summary>
            <div className="app-user-menu-content">
              <p>Signed in as <strong>Demo User</strong></p>
              <SignOutButton />
            </div>
          </details>
        </header>
        <div className="app-content">{children}</div>
      </div>
      <nav className="app-mobile-tabs" aria-label="Main navigation">
        {tabs.map((tab) => (
          <Link key={tab.href} href={tab.href} aria-current={pathname === tab.href ? "page" : undefined}>
            <span aria-hidden="true" className="app-mobile-icon">{tab.short.slice(0, 1)}</span>
            <span>{tab.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
