// TODO-LEGAL: All licence, insurance and protection wording requires approval.
const items = [
  { title: "Licence", copy: "Licence details · TODO-LEGAL pending" },
  { title: "Deposit insurance", copy: "Coverage wording · TODO-LEGAL pending" },
  { title: "Account protection", copy: "Protection information · TODO-LEGAL pending" },
];

export function Trust() {
  return (
    <section className="mk-trust mk-light mk-section" id="trust">
      <div className="mk-wrap mk-trust-grid">
        <div className="mk-section-heading">
          <span className="mk-eyebrow">Security and trust</span>
          <h2>Trust information, clearly presented.</h2>
          <p>Verified information will appear here after review.</p>
        </div>
        <div className="mk-trust-list">
          {items.map(item => <div key={item.title}><h3>{item.title}</h3><p>{item.copy}</p></div>)}
        </div>
      </div>
    </section>
  );
}
