import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Saved Favourites",
  description: "Your saved Pop Culture makhana flavours and bundles.",
  path: "/favorites",
  noIndex: true,
});

export default function FavoritesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
