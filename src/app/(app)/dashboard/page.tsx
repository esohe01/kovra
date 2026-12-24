import Link from "next/link";
import { DemoNotice, MockAuthBanner } from "@/components/auth/auth-page";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { brand } from "@/config/brand";
import { getMockSession } from "@/lib/auth-session";

export default async function DashboardPage() {
  const session = await getMockSession();
  if (!session) return null;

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
        <section className="auth-card dashboard-placeholder">
          <p className="auth-eyebrow">Mock account</p>
          <h1>Welcome, {session.name}</h1>
          <p className="auth-description">Your signed-in placeholder is ready. Dashboard features arrive in a later phase.</p>
          <SignOutButton />
        </section>
      </div>
    </main>
  );
}
