import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/customerAuth";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/avif",
]);
const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { ok: false, error: "Please sign in to upload review photos." },
      { status: 401 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    if (!file) {
      return NextResponse.json({ ok: false, error: "No image file provided." }, { status: 400 });
    }

    if (file.type && !ALLOWED_TYPES.has(file.type.toLowerCase())) {
      return NextResponse.json(
        { ok: false, error: "Only JPG, PNG, WebP, or AVIF images are allowed." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    if (bytes.byteLength > MAX_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Each photo must be 5 MB or smaller." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(bytes);
    const ext = (file.name.split(".").pop() || "jpg").replace(/[^a-z0-9]/gi, "").toLowerCase() || "jpg";
    const filename = `review-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

    // 1. Try Supabase Storage first if configured
    if (isSupabaseConfigured()) {
      const sbAdmin = getSupabaseAdmin();
      if (sbAdmin) {
        const { error } = await sbAdmin.storage
          .from("product-images")
          .upload(`reviews/${filename}`, buffer, {
            contentType: file.type || "image/jpeg",
            upsert: true,
          });
        if (!error) {
          const { data: pub } = sbAdmin.storage
            .from("product-images")
            .getPublicUrl(`reviews/${filename}`);
          if (pub?.publicUrl) {
            return NextResponse.json({ ok: true, url: pub.publicUrl, storage: "supabase" });
          }
        }
      }
    }

    // 2. Fallback to local public/uploads/reviews/
    const uploadsDir = path.join(process.cwd(), "public", "uploads", "reviews");
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }
    fs.writeFileSync(path.join(uploadsDir, filename), buffer);

    return NextResponse.json({
      ok: true,
      url: `/uploads/reviews/${filename}`,
      storage: "local",
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Upload failed." },
      { status: 500 }
    );
  }
}
