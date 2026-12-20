import { SiteNav } from "@/components/marketing/site-nav";
import { Hero } from "@/components/marketing/hero";
import "@/styles/marketing/site-nav.css";
import "@/styles/marketing/hero.css";

export default function HomePage() {
  return (
    <div className="marketing">
      <SiteNav />
      <main>
      <Hero />
      </main>

    </div>
  );
}
