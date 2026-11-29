import type { Metadata } from "next";
import localFont from "next/font/local";
import { Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartContext";
import { AuthProvider } from "@/components/AuthContext";
import CartDrawer from "@/components/CartDrawer";
import LenisProvider from "@/components/LenisProvider";
import {
  BRAND_NAME,
  DEFAULT_OG_IMAGE,
  SITE_URL,
  absoluteUrl,
  getOrganizationJsonLd,
  getWebsiteJsonLd,
} from "@/lib/seo";

const lilita = localFont({
  src: [
    {
      path: "../../public/fonts/LilitaOne-Regular.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-lilita",
  display: "swap",
  preload: true,
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pop Culture — Slow-Roasted Makhana Snacks | Small Bites, Big Goodness",
    template: "%s | Pop Culture",
  },
  description:
    "Shop slow-roasted popped lotus seeds (makhana) in bold signature flavours—Peri Peri, Cheddar Cheese, Cream & Onion, and Himalayan Pink Salt. Zero palm oil, 100% roasted crunch.",
  keywords: [
    "Pop Culture snacks",
    "roasted makhana",
    "foxnuts",
    "popped lotus seeds",
    "healthy Indian snacks",
    "peri peri makhana",
    "cheddar cheese makhana",
    "cream and onion makhana",
    "himalayan pink salt makhana",
    "snackpopculture",
  ],
  authors: [{ name: BRAND_NAME, url: SITE_URL }],
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: BRAND_NAME,
    title: "Pop Culture — Slow-Roasted Makhana Snacks | Small Bites, Big Goodness",
    description:
      "Carefully sourced, slow-roasted lotus seeds in 4 signature flavours. Pure clean crunch that hits different.",
    images: [
      {
        url: absoluteUrl(DEFAULT_OG_IMAGE),
        width: 1200,
        height: 630,
        alt: "Pop Culture Slow-Roasted Makhana Snacks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pop Culture — Slow-Roasted Makhana Snacks",
    description:
      "Carefully sourced, slow-roasted lotus seeds in 4 signature flavours. Pure clean crunch that hits different.",
    images: [absoluteUrl(DEFAULT_OG_IMAGE)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = getOrganizationJsonLd();
  const websiteJsonLd = getWebsiteJsonLd();

  return (
    <html lang="en" className={`${lilita.variable} ${manrope.variable} overflow-x-clip`}>
      <body className="bg-bitejoy-bg text-bitejoy-text antialiased overflow-x-clip w-full max-w-full font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" />
        <LenisProvider>
          <AuthProvider>
            <CartProvider>
              {children}
              <Footer />
              <CartDrawer />
            </CartProvider>
          </AuthProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
