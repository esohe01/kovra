import { SiteNav } from "@/components/marketing/site-nav";
import { Hero } from "@/components/marketing/hero";
import { BalanceSection } from "@/components/marketing/balance";
import "@/styles/marketing/site-nav.css";
import "@/styles/marketing/hero.css";
import "@/styles/marketing/balance.css";

export default function HomePage() {
  return (
    <div className="marketing">
      <SiteNav />
      <main>
      <Hero />
      <BalanceSection />
      </main>

    </div>
  );
}
