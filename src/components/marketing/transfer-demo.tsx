import { formatNaira } from "@/lib/money";

export function TransferDemo() {
  return (
    <section className="mk-transfer mk-dark">
      <div className="mk-wrap">
        <div className="mk-transfer-widget">
          <div>
            <span className="mk-eyebrow">Transfer demo</span>
            <h2>Try the transfer flow.</h2>
            <p>Static example. No money is sent.</p>
          </div>
          <span className="mk-transfer-pill">Send {formatNaira(2400000)}</span>
        </div>
      </div>
    </section>
  );
}
