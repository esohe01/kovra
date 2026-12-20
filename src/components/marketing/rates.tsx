// TODO-LEGAL: Replace each placeholder only after rates and fees are approved.
const rows = ["Account fees", "Transfer fees", "Savings rates", "Card fees"];

export function Rates() {
  return (
    <section className="mk-rates mk-light mk-section" id="rates">
      <div className="mk-wrap">
        <div className="mk-section-heading">
          <span className="mk-eyebrow">Rates and fees</span>
          <h2>Costs in plain language.</h2>
          <p>Published figures are awaiting review.</p>
        </div>
        <div className="mk-table-wrap">
          <table>
            <caption className="sr-only">Rates and fees awaiting review</caption>
            <thead><tr><th scope="col">Item</th><th scope="col">Status</th></tr></thead>
            <tbody>
              {rows.map(row => <tr key={row}><th scope="row">{row}</th><td>TODO-LEGAL pending</td></tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
