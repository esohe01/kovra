import { formatNaira } from "@/lib/money";

export function BalanceSection() {
  return (
    <section className="mk-balance mk-light mk-section">
      <div className="mk-wrap mk-balance-grid">
        <div className="mk-section-heading">
          <span className="mk-eyebrow">Account overview</span>
          <h2>All your money, one place.</h2>
          <p>See your balance and the actions you use most in one clear view.</p>
        </div>
        <div className="mk-balance-card">
          <span className="mk-eyebrow">Sample available balance</span>
          <strong className="money">{formatNaira(245032000)}</strong>
          <div className="mk-balance-actions">
            {["Send", "Save", "Request"].map(action => <span key={action}>{action}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
