import Link from "next/link";
import type { ReactNode } from "react";
import { brand } from "@/config/brand";

export const DEMO_NOTICE_TEXT =
  "Demo only. This is a design preview, not a real bank. Do not enter real personal details.";

export function MockAuthBanner() {
  if (process.env.NODE_ENV !== "development") return null;
  return <p className="auth-mock-banner">Mock authentication · No real SMS is sent</p>;
}

export function DemoNotice() {
  return (
    <p className="auth-demo-notice">{DEMO_NOTICE_TEXT}</p>
  );
}

export function AuthPage({
  eyebrow,
  title,
  description,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <main className="auth-page">
      <div className="auth-wrap">
        <DemoNotice />
        <MockAuthBanner />
        <Link className="auth-brand" href="/" aria-label={brand.name + " home"}>
          <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
            <path d="M5 25V7h5v8l10-8h7L15 17l12 8h-8l-9-6v6H5Z" fill="currentColor" />
          </svg>
          <span>{brand.name}</span>
        </Link>
        <section className="auth-card" aria-labelledby="auth-heading">
          <p className="auth-eyebrow">{eyebrow}</p>
          <h1 id="auth-heading">{title}</h1>
          <p className="auth-description">{description}</p>
          {children}
        </section>
        {footer && <div className="auth-footer">{footer}</div>}
      </div>
    </main>
  );
}
