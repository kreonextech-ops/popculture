import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Shop All Flavours & Combo Bundles",
  description:
    "Browse all Pop Culture slow-roasted makhana flavours—Peri Peri, Cheddar Cheese, Cream & Onion, Himalayan Pink Salt, Raw Makhana—and value combo bundles.",
  path: "/shop",
  image: "/combos/all-4-flavours-box.png",
  keywords: [
    "buy roasted makhana online",
    "makhana combo box",
    "Pop Culture shop",
    "healthy snack bundles India",
  ],
});

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return children;
}
