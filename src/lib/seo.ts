import type { Metadata } from "next";

const rawEnvUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL =
  rawEnvUrl && !rawEnvUrl.includes("localhost") && !rawEnvUrl.includes("127.0.0.1")
    ? rawEnvUrl.replace(/\/+$/, "")
    : "https://www.snackpopculture.com";

export const BRAND_NAME = "Pop Culture";
export const LEGAL_ENTITY_NAME = "COREPINE VENTURES LLP";
export const DEFAULT_OG_IMAGE = "/hero/pop-art-wave.jpg";

export const SITE_CONTACT = {
  email: "contact@snackpopculture.com",
  telephone: "+91-90023-88080",
  streetAddress: "Ghoshpukur Kharibari Road, Dhamvita Bus Stand, Village Dhamvita, PO Buraganj",
  addressLocality: "Darjeeling",
  addressRegion: "West Bengal",
  postalCode: "734434",
  addressCountry: "IN",
};

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function buildPageMetadata({
  title,
  description,
  path = "/",
  image = DEFAULT_OG_IMAGE,
  noIndex = false,
  keywords,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
  keywords?: string[];
}): Metadata {
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl(image);

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: BRAND_NAME,
      title,
      description,
      images: [
        image === DEFAULT_OG_IMAGE
          ? {
              url: ogImage,
              width: 1200,
              height: 630,
              alt: `${title} — ${BRAND_NAME}`,
            }
          : {
              url: ogImage,
              alt: `${title} — ${BRAND_NAME}`,
            },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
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
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND_NAME,
    legalName: LEGAL_ENTITY_NAME,
    url: SITE_URL,
    logo: absoluteUrl("/pop-culture-logo.svg"),
    email: SITE_CONTACT.email,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_CONTACT.telephone,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONTACT.streetAddress,
      addressLocality: SITE_CONTACT.addressLocality,
      addressRegion: SITE_CONTACT.addressRegion,
      postalCode: SITE_CONTACT.postalCode,
      addressCountry: SITE_CONTACT.addressCountry,
    },
  };
}

export function getWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BRAND_NAME,
    url: SITE_URL,
    description:
      "Slow-roasted popped lotus seeds (makhana) in bold signature flavours. Small bites, big goodness.",
    publisher: {
      "@type": "Organization",
      name: BRAND_NAME,
      url: SITE_URL,
    },
  };
}
