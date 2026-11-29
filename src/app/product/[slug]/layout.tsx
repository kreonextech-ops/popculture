import type { Metadata } from "next";
import { PRODUCTS, COMBOS } from "@/data/products";
import { BRAND_NAME, absoluteUrl, buildPageMetadata } from "@/lib/seo";

function resolveStaticItem(slug: string) {
  const product = PRODUCTS[slug];
  if (product) {
    return {
      kind: "product" as const,
      slug: product.slug,
      name: product.name,
      tagline: product.tagline,
      description: product.shortDesc,
      image: product.packImage,
      price: product.pricing.single.price,
    };
  }

  const combo =
    COMBOS[slug] ||
    (slug === "ultimate-trio-pack" ? COMBOS["all-4-flavours-box"] : undefined) ||
    (slug === "party-crunch-box" ? COMBOS["bestseller-crunch-bundle"] : undefined) ||
    (slug === "mega-muncher-stash" ? COMBOS["mega-crunch-party-stash"] : undefined);

  if (combo) {
    return {
      kind: "combo" as const,
      slug: combo.slug,
      name: combo.name,
      tagline: combo.tagline,
      description: combo.shortDesc,
      image: combo.packImage,
      price: combo.price,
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

  const trimmedDesc =
    item.description.length > 155
      ? `${item.description.slice(0, 152).trim()}...`
      : item.description;

  return buildPageMetadata({
    title: `${item.name} — Slow-Roasted Makhana`,
    description: trimmedDesc,
    path: `/product/${item.slug}`,
    image: item.image,
    ogType: "product",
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
