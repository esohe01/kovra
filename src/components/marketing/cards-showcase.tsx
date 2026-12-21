import { PaymentCard } from "./payment-card";
import { CardParallax } from "./card-parallax";
import { FadeIn, SurfaceCrossfade } from "./section-motion";

// TODO-LEGAL: Confirm card availability, fees and control limits.
const features = [
  { title: "Spend with clarity", copy: "Card fees · TODO-LEGAL pending" },
  {
    title: "Virtual and physical cards",
    copy: "Availability · TODO-LEGAL pending",
  },
  {
    title: "Freeze and set limits",
    copy: "Card controls and limits · TODO-LEGAL pending",
  },
];

export function CardsShowcase() {
  return (
    <section className="mk-cards-showcase mk-dark mk-section" id="cards">
      <SurfaceCrossfade from="light" />
      <div className="mk-wrap mk-cards-grid">
        <div className="mk-cards-copy">
          <FadeIn className="mk-section-heading">
            <span className="mk-eyebrow">Cards</span>
            <h2>One card. Your rules.</h2>
          </FadeIn>
          <ul className="mk-feature-list">
            {features.map((feature, index) => (
              <li key={feature.title}>
                <FadeIn delay={index * 0.14}>
                  <h3>{feature.title}</h3>
                  <p>{feature.copy}</p>
                </FadeIn>
              </li>
            ))}
          </ul>
        </div>
        <FadeIn delay={0.18}>
          <div className="mk-cards-halo">
            <CardParallax>
              <PaymentCard />
            </CardParallax>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
