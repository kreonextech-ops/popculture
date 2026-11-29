import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Build Your Own Crunch Box",
  description:
    "Mix and match your favourite Pop Culture slow-roasted makhana pouches into a custom snack box and unlock bundle savings.",
  path: "/build-a-box",
  image: "/combos/bestseller-crunch-bundle.png",
  keywords: ["build your own makhana box", "custom snack bundle", "Pop Culture combo"],
});

export default function BuildABoxLayout({ children }: { children: React.ReactNode }) {
  return children;
}
