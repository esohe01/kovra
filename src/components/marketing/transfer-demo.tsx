import { formatNaira } from "@/lib/money";
import { TransferPill } from "./transfer-pill";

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
          <TransferPill amount={formatNaira(2400000)} />
        </div>
      </div>
    </section>
  );
}
