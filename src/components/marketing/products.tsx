import { Landmark, ArrowLeftRight, CreditCard, PiggyBank } from "lucide-react";

const products = [
  { id: "accounts", title: "Accounts", icon: Landmark, copy: "Keep your everyday balance in view." },
  { id: "payments", title: "Payments", icon: ArrowLeftRight, copy: "Explore sending and receiving money." },
  { id: "cards-product", title: "Cards", icon: CreditCard, copy: "See card options and controls." },
  { id: "savings", title: "Savings", icon: PiggyBank, copy: "Organise money around your goals." },
];

export function Products() {
  return (
    <section className="mk-products mk-light mk-section" id="products">
      <div className="mk-wrap">
        <div className="mk-section-heading">
          <span className="mk-eyebrow">Products</span>
          <h2>Banking tools for your day.</h2>
          <p>Explore the building blocks of your account.</p>
        </div>
        <div className="mk-product-grid">
          {products.map(({ id, title, icon: Icon, copy }) => (
            <article className="mk-product" key={id} id={id}>
              <span className="mk-product-icon"><Icon size={20} strokeWidth={1.75} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{copy}</p>
              {id === "accounts" && <p id="business" className="mk-product-note">For personal and small-business use.</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
