import { formatNaira } from "@/lib/money";
import { PaymentCard } from "./payment-card";
import { PreviewBalance, PreviewBars } from "./preview-motion";
import { FadeIn, SurfaceCrossfade } from "./section-motion";

const bars = [46, 68, 38, 82, 57, 93, 64];
const activity = [
  { label: "Incoming transfer", amount: 8500000 },
  { label: "Card payment", amount: -2400000 },
  { label: "Savings deposit", amount: -5000000 },
];

export function DashboardPreview() {
  return (
    <section className="mk-preview mk-light mk-section">
      <SurfaceCrossfade from="dark" />
      <div className="mk-wrap">
        <FadeIn className="mk-section-heading">
          <span className="mk-eyebrow">Account preview · sample</span>
          <h2>See every naira.</h2>
          <p>Balance, cards and recent activity in a single view.</p>
        </FadeIn>
        <div className="mk-preview-grid">
          <FadeIn>
            <div className="mk-preview-balance">
              <span className="mk-eyebrow">Available balance</span>
              <PreviewBalance kobo={245032000} />
            </div>
          </FadeIn>
          <FadeIn delay={0.06}>
            <div className="mk-preview-panel mk-preview-cards">
              <h3>Cards</h3>
              <div>
                <PaymentCard />
                <PaymentCard />
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.12}>
            <div className="mk-preview-panel">
              <h3>Cash flow</h3>
              <PreviewBars bars={bars} />
              <p>Sample activity across seven periods</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.18}>
            <div className="mk-preview-panel" id="activity-preview">
              <h3>Recent activity</h3>
              <ul className="mk-activity">
                {activity.map((item) => (
                  <li key={item.label}>
                    <span>{item.label}</span>
                    <strong className="money">
                      {formatNaira(item.amount)}
                    </strong>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
