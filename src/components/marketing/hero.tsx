import { brand } from "@/config/brand";
import Link from "next/link";
import { PaymentCard } from "./payment-card";
import { HeroCardMotion, HeroSequence, HeroStats } from "./hero-motion";

export function Hero() {
  return (
    <section className="mk-hero mk-dark">
      <div className="mk-wrap">
        <div className="mk-hero-grid">
          <HeroSequence
            eyebrow={<span className="mk-eyebrow">Everyday digital banking</span>}
            headline={<h1>{brand.tagline}</h1>}
            supportingCopy={
              <p>
                A clear view of your money, with tools to send, save and spend.
              </p>
            }
            actions={
              <div className="mk-actions">
                <Link
                  href="/sign-up"
                  className="mk-button mk-button-primary"
                >
                  Open an account
                </Link>
                <Link
                  href="#how-it-works"
                  className="mk-button mk-button-secondary"
                >
                  See how it works
                </Link>
              </div>
            }
          />
          <div className="mk-hero-art">
            <HeroCardMotion>
              <PaymentCard />
            </HeroCardMotion>
          </div>
        </div>
        <HeroStats />
      </div>
    </section>
  );
}
