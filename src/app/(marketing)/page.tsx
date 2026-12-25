import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { siteUrl } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: brand.name + " | " + brand.tagline,
  description:
    "Explore the " +
    brand.name +
    " banking concept, including sample " +
    brand.currency +
    " balances, payments, cards and savings.",
  openGraph: {
    title: brand.name + " | " + brand.tagline,
    description:
      "Explore sample " +
      brand.currency +
      " balances and digital banking tools from " +
      brand.name +
      ".",
    url: "/",
    type: "website",
    images: [
      {
        url: "/og-placeholder.png",
        width: 1200,
        height: 630,
        alt: brand.name + " landing page preview",
      },
    ],
  },
};

import { SiteNav } from "@/components/marketing/site-nav";
import { Splash } from "@/components/marketing/splash";
import { MotionFeatures } from "@/components/marketing/motion-features";
import { Hero } from "@/components/marketing/hero";
import { BalanceSection } from "@/components/marketing/balance";
import { ProductTour } from "@/components/marketing/product-tour";
import { Journey } from "@/components/marketing/journey";
import { DashboardPreview } from "@/components/marketing/dashboard-preview";
import { CardsShowcase } from "@/components/marketing/cards-showcase";
import { TransferDemo } from "@/components/marketing/transfer-demo";
import { Products } from "@/components/marketing/products";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { Trust } from "@/components/marketing/trust";
import { Rates } from "@/components/marketing/rates";
import { Faq } from "@/components/marketing/faq";
import { Closing } from "@/components/marketing/closing";
import { SiteFooter } from "@/components/marketing/site-footer";
import "@/styles/marketing/site-nav.css";
import "@/styles/marketing/splash.css";
import "@/styles/marketing/hero.css";
import "@/styles/marketing/balance.css";
import "@/styles/marketing/product-tour.css";
import "@/styles/marketing/journey.css";
import "@/styles/marketing/dashboard-preview.css";
import "@/styles/marketing/cards-showcase.css";
import "@/styles/marketing/transfer-demo.css";
import "@/styles/marketing/products.css";
import "@/styles/marketing/how-it-works.css";
import "@/styles/marketing/trust.css";
import "@/styles/marketing/rates.css";
import "@/styles/marketing/faq.css";
import "@/styles/marketing/closing.css";
import "@/styles/marketing/site-footer.css";

export default function HomePage() {
  return (
    <MotionFeatures>
    <div className="marketing">
      <Splash />
      <SiteNav />
      <main>
        <Hero />
        <BalanceSection />
        <ProductTour />
        <Journey />
        <DashboardPreview />
        <CardsShowcase />
        <TransferDemo />
        <Products />
        <HowItWorks />
        <Trust />
        <Rates />
        <Faq />
        <Closing />
      </main>
      <SiteFooter />
    </div>
    </MotionFeatures>
  );
}
