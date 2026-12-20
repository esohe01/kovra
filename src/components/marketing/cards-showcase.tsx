import { PaymentCard } from "./payment-card";

// TODO-LEGAL: Confirm card availability, fees and control limits.
const features = [
  { title: "Spend with clarity", copy: "Card fees · TODO-LEGAL pending" },
  { title: "Virtual and physical cards", copy: "Availability · TODO-LEGAL pending" },
  { title: "Freeze and set limits", copy: "Card controls and limits · TODO-LEGAL pending" },
];

export function CardsShowcase() {
  return (
    <section className="mk-cards-showcase mk-dark mk-section" id="cards">
      <div className="mk-wrap mk-cards-grid">
        <div>
          <div className="mk-section-heading">
            <span className="mk-eyebrow">Cards</span>
            <h2>One card. Your rules.</h2>
          </div>
          <ul className="mk-feature-list">
            {features.map(feature => <li key={feature.title}><h3>{feature.title}</h3><p>{feature.copy}</p></li>)}
          </ul>
        </div>
        <div className="mk-cards-halo"><PaymentCard /></div>
      </div>
    </section>
  );
}
