import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      ok: false,
      error: "Password login is disabled. Please sign in with an authorized admin Google/Email account.",
    },
    { status: 403 }
  );
}
