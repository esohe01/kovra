import type { Metadata } from "next";
import { KitExamples } from "./examples";
import "./kit.css";

export const metadata: Metadata = {
  title: "Component kit",
  robots: { index: false, follow: false },
};

export default function KitPage() {
  return <KitExamples />;
}
