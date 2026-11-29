import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Build Your Own Crunch Bag",
  description:
    "Pick your favourite Pop Culture slow-roasted makhana flavours and build a custom snack bag.",
  path: "/build-a-bag",
  image: "/combos/bestseller-crunch-bundle.png",
});

export default function BuildABagLayout({ children }: { children: React.ReactNode }) {
  return children;
}
