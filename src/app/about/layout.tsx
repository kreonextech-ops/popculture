import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us — Our Story & Roasted Makhana Craft",
  description:
    "Discover how Pop Culture sources hand-picked Mithila lotus seeds and slow-roasts them in cold-pressed oil with bold, honest seasonings and zero palm oil.",
  path: "/about",
  keywords: ["about Pop Culture", "Mithila makhana", "slow-roasted foxnuts", "COREPINE VENTURES LLP"],
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
