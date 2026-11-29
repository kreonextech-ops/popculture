import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us — Support & Wholesale Inquiries",
  description:
    "Reach out to Pop Culture Snacks for order support, bulk gifting, or retail partnerships. Operated by COREPINE VENTURES LLP, Darjeeling, West Bengal.",
  path: "/contact",
  image: "/hero/sunset-wave.jpg",
  keywords: ["contact Pop Culture", "snackpopculture support", "makhana wholesale India"],
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
