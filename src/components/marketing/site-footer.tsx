import { brand } from "@/config/brand";
import { BrandMark } from "./site-nav";

// TODO-LEGAL: Licence wording and contact details require approval.
export function SiteFooter() {
  return (
    <footer className="mk-footer mk-dark">
      <div className="mk-wrap">
        <div className="mk-footer-grid">
          <div>
            <BrandMark />
            <p>{brand.tagline}</p>
          </div>
          <div>
            <h2>Contact</h2>
            <p>Placeholder support address</p>
            <a href={"mailto:" + brand.supportEmail}>{brand.supportEmail}</a>
          </div>
          <div>
            <h2>Legal information</h2>
            <p>Licensed by [regulator] · TODO-LEGAL</p>
            <p>Privacy policy · TODO-LEGAL pending</p>
            <p>Address · TODO-LEGAL pending</p>
          </div>
        </div>
        <div className="mk-footer-bottom">Demo website · All amounts are examples.</div>
      </div>
    </footer>
  );
}
