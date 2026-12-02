import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/customerAuth";
import { readStore, writeStore, type StoreReview } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const slug = (req.nextUrl.searchParams.get("slug") || "").trim().toLowerCase();
  if (!slug) {
    return NextResponse.json({ ok: false, error: "Missing product slug." }, { status: 400 });
  }

  const store = readStore();
  const reviews = (store.reviews || [])
    .filter((r) => r.productSlug === slug)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const totalCount = reviews.length;
  const averageRating =
    totalCount > 0
      ? Number((reviews.reduce((sum, r) => sum + r.rating, 0) / totalCount).toFixed(1))
      : 0;

  return NextResponse.json({
    ok: true,
    reviews,
    totalCount,
    averageRating,
  });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { ok: false, error: "Please sign in to submit a review." },
      { status: 401 }
    );
  }

  try {
    const body = (await req.json()) as {
      slug?: string;
      rating?: number;
      title?: string;
      comment?: string;
      images?: string[];
    };

    const slug = (body.slug || "").trim().toLowerCase();
    const rating = Math.min(5, Math.max(1, Math.round(Number(body.rating) || 0)));
    const title = (body.title || "").trim().slice(0, 100);
    const comment = (body.comment || "").trim().slice(0, 1000);
    const images = Array.isArray(body.images)
      ? body.images
          .filter((u): u is string => typeof u === "string" && (u.startsWith("/") || u.startsWith("https://")))
          .slice(0, 4)
      : [];

    if (!slug) {
      return NextResponse.json({ ok: false, error: "Missing product slug." }, { status: 400 });
    }
    if (!rating || rating < 1 || rating > 5) {
      return NextResponse.json({ ok: false, error: "Select a rating between 1 and 5 stars." }, { status: 400 });
    }
    if (comment.length < 3) {
      return NextResponse.json({ ok: false, error: "Please write a short review comment." }, { status: 400 });
    }

    const store = readStore();
    if (!Array.isArray(store.reviews)) store.reviews = [];

    // Check if the customer has a completed order for verified buyer badge
    const userEmail = (user.email || "").toLowerCase();
    const verifiedPurchase = store.orders.some(
      (o) =>
        o.status.toUpperCase() === "SUCCESS" &&
        ((o.user_id && o.user_id === user.id) ||
          (userEmail && (o.email || "").toLowerCase() === userEmail))
    );

    const now = new Date().toISOString();
    const existingIdx = store.reviews.findIndex(
      (r) => r.productSlug === slug && r.userId === user.id
    );

    const review: StoreReview = {
      id: existingIdx >= 0 ? store.reviews[existingIdx].id : `rev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      productSlug: slug,
      userId: user.id,
      userName: user.fullName || user.email.split("@")[0] || "Pop Culture Customer",
      rating,
      title: title || `${rating}-Star Review`,
      comment,
      images,
      verifiedPurchase,
      createdAt: now,
    };

    if (existingIdx >= 0) {
      store.reviews[existingIdx] = review;
    } else {
      store.reviews.unshift(review);
    }

    writeStore(store);

    const reviews = store.reviews
      .filter((r) => r.productSlug === slug)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return NextResponse.json({
      ok: true,
      review,
      reviews,
      totalCount: reviews.length,
      averageRating: Number((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)),
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid review payload." }, { status: 400 });
  }
}
