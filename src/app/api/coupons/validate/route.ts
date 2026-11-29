import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { valid: false, error: "Promotional coupons are not currently active." },
    { status: 404 }
  );
}
