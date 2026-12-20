import { brand } from "@/config/brand";
import Link from "next/link";
import { PaymentCard } from "./payment-card";

// TODO-LEGAL: Confirm support, timing, fees and deposit coverage before publishing claims.
const stats = ["Support hours", "Transfer timing", "Fees", "Deposit cover"];

export function Hero() {
  return (
    <section className="mk-hero mk-dark">
      <div className="mk-wrap">
        <div className="mk-hero-grid">
          <div className="mk-hero-copy">
            <span className="mk-eyebrow">Banking for Nigeria</span>
            <h1>{brand.tagline}</h1>
            <p>A clear view of your money, with tools to send, save and spend.</p>
            <div className="mk-actions">
              <Link href="#get-started" className="mk-button mk-button-primary">Open an account</Link>
              <Link href="#how-it-works" className="mk-button mk-button-secondary">See how it works</Link>
            </div>
          </div>
          <div className="mk-hero-art"><PaymentCard /></div>
        </div>
        <div className="mk-stats" aria-label="Details pending review">
          {stats.map(stat => <div key={stat}><strong>{stat}</strong><span>TODO-LEGAL · pending</span></div>)}
        </div>
      </div>
    </section>
  );
}
