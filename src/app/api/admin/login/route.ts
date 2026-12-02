import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    ok: true,
    authenticated: await isAdminAuthenticated(),
  });
}

export async function POST() {
  return NextResponse.json(
    {
      ok: false,
      error:
        "Password login is disabled. Please sign in with an authorized admin Google/Email account.",
    },
    { status: 403 }
  );
}
