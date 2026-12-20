import { formatNaira } from "@/lib/money";

export function ProductTour() {
  return (
    <section className="mk-tour mk-light mk-section">
      <div className="mk-wrap">
        <div className="mk-tour-stage mk-dark">
          <span className="mk-eyebrow">Product tour · sample</span>
          <h2>Send. Save. Spend. Track.</h2>
          <div className="mk-tour-rule" />
          <div className="mk-tour-grid">
            <ol className="mk-tour-rail">
              {["Send", "Save", "Spend", "Track"].map((step, index) => (
                <li key={step} aria-current={step === "Track" ? "step" : undefined}><span>0{index + 1}</span>{step}</li>
              ))}
            </ol>
            <div className="mk-tour-panel">
              <span className="mk-eyebrow">Track</span>
              <h3>See the full picture.</h3>
              <p>Sample activity brings your recent movements together.</p>
              <div className="mk-tour-row"><span>Transfer</span><strong className="money">{formatNaira(15000000)}</strong></div>
              <div className="mk-tour-row"><span>Savings goal · Rent</span><strong className="money">{formatNaira(5000000)}</strong></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
