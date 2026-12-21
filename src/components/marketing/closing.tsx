import { CurtainWipe } from "./curtain-wipe";
import { SurfaceCrossfade } from "./section-motion";
import { ClosingCta, ClosingGlow } from "./closing-cta";

export function Closing() {
  return (
    <section className="mk-closing mk-dark mk-section" id="get-started">
      <SurfaceCrossfade from="light" />
      <CurtainWipe />
      <div className="mk-wrap mk-closing-inner">
        <ClosingGlow />
        <svg className="mk-horizon" viewBox="0 0 1000 180" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-50 170 Q500 -90 1050 170" />
        </svg>
        <div className="mk-closing-copy">
          <span className="mk-eyebrow">Get started</span>
          <h2>Ready when you are.</h2>
          <p>Account opening will be available in a later phase.</p>
          <ClosingCta />
        </div>
      </div>
    </section>
  );
}
