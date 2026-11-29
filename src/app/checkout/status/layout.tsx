import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Order Status",
  description: "Check your Pop Culture checkout and order confirmation status.",
  path: "/checkout/status",
  noIndex: true,
});

export default function CheckoutStatusLayout({ children }: { children: React.ReactNode }) {
  return children;
}
