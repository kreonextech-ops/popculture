import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Build Your Own Crunch Bag",
  description:
    "Mix and match your favourite Pop Culture slow-roasted makhana pouches into a custom snack bag.",
  path: "/build-a-box",
  image: "/combos/bestseller-crunch-bundle.png",
});

export default function BuildABoxLayout({ children }: { children: React.ReactNode }) {
  return children;
}
