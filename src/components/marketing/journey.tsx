import { formatNaira } from "@/lib/money";

export function Journey() {
  return (
    <section className="mk-journey mk-dark mk-section">
      <div className="mk-wrap mk-journey-grid">
        <div className="mk-section-heading">
          <span className="mk-eyebrow">Transfer journey · sample</span>
          <h2>One flow, start to finish.</h2>
          <p>A sample confirmation shows the end of a transfer.</p>
        </div>
        <div className="mk-settled">
          <svg className="mk-gauge" viewBox="0 0 120 120" aria-hidden="true">
            <circle className="mk-gauge-track" cx="60" cy="60" r="48" />
            <circle className="mk-gauge-progress" cx="60" cy="60" r="48" />
            <path d="m39 61 14 14 29-32" />
          </svg>
          <div>
            <span className="mk-eyebrow">Sample confirmation</span>
            <h3>Settled.</h3>
            <strong className="money">{formatNaira(15000000)}</strong>
            {/* TODO-LEGAL: Transfer timing requires verification. */}
            <p>Timing · TODO-LEGAL pending</p>
          </div>
        </div>
      </div>
    </section>
  );
}
