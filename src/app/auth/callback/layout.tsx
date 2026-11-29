import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Authentication Callback",
  description: "Completing your Pop Culture sign-in.",
  path: "/auth/callback",
  noIndex: true,
});

export default function AuthCallbackLayout({ children }: { children: React.ReactNode }) {
  return children;
}
