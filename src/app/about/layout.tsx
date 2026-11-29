import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us — Our Story & Roasted Makhana Craft",
  description:
    "Discover how Pop Culture sources handpicked 5-sutta lotus seeds from Khagaria, Bihar and slow-roasts them in rice bran and olive oil at our Siliguri roastery.",
  path: "/about",
  keywords: ["about Pop Culture", "Khagaria makhana", "slow-roasted foxnuts", "COREPINE VENTURES LLP"],
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
