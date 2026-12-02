import { NextResponse } from "next/server";
import { readStore } from "@/lib/store";
import { PRODUCTS } from "@/data/products";

export const dynamic = "force-dynamic";

export async function GET() {
  const store = readStore();
  const activeProducts = store.products
    .filter((p) => p.status === "active")
    .map((p) => {
      const staticMatch = PRODUCTS[p.slug];
      if (!staticMatch || !p.variants?.length) return p;
      const updatedVariants = p.variants.map((v, idx) => {
        if (idx === 0) {
          return {
            ...v,
            price: staticMatch.pricing.single.price.toFixed(2),
            compare_at_price: staticMatch.pricing.single.originalPrice.toFixed(2),
          };
        }
        return v;
      });
      return { ...p, variants: updatedVariants };
    });
  return NextResponse.json({
    ok: true,
    products: activeProducts,
    collections: store.collections,
  });
}
