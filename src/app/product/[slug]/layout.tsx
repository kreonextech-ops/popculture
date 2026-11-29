import type { Metadata } from "next";
import { PRODUCTS, COMBOS } from "@/data/products";
import { BRAND_NAME, absoluteUrl, buildPageMetadata } from "@/lib/seo";

function resolveStaticItem(slug: string) {
  const product = PRODUCTS[slug];
  if (product) {
    const avgRating =
      product.reviews.length > 0
        ? (
            product.reviews.reduce((sum, r) => sum + r.rating, 0) /
            product.reviews.length
          ).toFixed(1)
        : undefined;

    return {
      kind: "product" as const,
      slug: product.slug,
      name: product.name,
      tagline: product.tagline,
      description: product.shortDesc,
      image: product.packImage,
      price: product.pricing.single.price,
      ratingValue: avgRating,
      reviewCount: product.reviews.length > 0 ? product.reviews.length : undefined,
    };
  }

  const combo =
    COMBOS[slug] ||
    (slug === "ultimate-trio-pack" ? COMBOS["trio-variety-pack"] : undefined) ||
    (slug === "trio-variety-pack" ? COMBOS["ultimate-trio-pack"] : undefined);

  if (combo) {
    return {
      kind: "combo" as const,
      slug: combo.slug,
      name: combo.name,
      tagline: combo.tagline,
      description: combo.shortDesc,
      image: combo.packImage,
      price: combo.price,
      ratingValue: combo.rating ? String(combo.rating) : undefined,
      reviewCount: combo.reviewsCount > 0 ? combo.reviewsCount : undefined,
    };
  }

  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = resolveStaticItem(slug);

  if (!item) {
    return buildPageMetadata({
      title: "Roasted Makhana Snack",
      description:
        "Explore Pop Culture slow-roasted popped lotus seeds (makhana) in bold signature flavours.",
      path: `/product/${slug}`,
    });
  }

  return buildPageMetadata({
    title: `${item.name} — Slow-Roasted Makhana`,
    description: `${item.tagline}. ${item.description}`,
    path: `/product/${item.slug}`,
    image: item.image,
    keywords: [
      item.name,
      "Pop Culture makhana",
      "roasted foxnuts",
      "healthy snacks India",
    ],
  });
}

export default async function ProductSlugLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = resolveStaticItem(slug);

  if (!item) {
    return children;
  }

  const productUrl = absoluteUrl(`/product/${item.slug}`);
  const productJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: item.name,
    image: [absoluteUrl(item.image)],
    description: item.description,
    sku: item.slug,
    brand: {
      "@type": "Brand",
      name: BRAND_NAME,
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "INR",
      price: String(item.price),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  if (item.ratingValue && item.reviewCount) {
    productJsonLd.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: item.ratingValue,
      reviewCount: String(item.reviewCount),
    };
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Shop",
        item: absoluteUrl("/shop"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: item.name,
        item: productUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
