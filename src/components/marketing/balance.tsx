import { formatNaira } from "@/lib/money";
import { FadeIn, SurfaceCrossfade } from "./section-motion";

export function BalanceSection() {
  return (
    <section className="mk-balance mk-light mk-section">
      <SurfaceCrossfade from="dark" />
      <div className="mk-wrap mk-balance-grid">
        <FadeIn className="mk-section-heading">
          <span className="mk-eyebrow">Account overview</span>
          <h2>All your money, one place.</h2>
          <p>
            See your balance and the actions you use most in one clear view.
          </p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div className="mk-balance-card">
            <span className="mk-eyebrow">Sample available balance</span>
            <strong className="money">{formatNaira(245032000)}</strong>
            <div className="mk-balance-actions">
              {["Send", "Save", "Request"].map((action) => (
                <span key={action}>{action}</span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
