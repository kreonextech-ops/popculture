import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser, sanitizeUser } from "@/lib/customerAuth";
import { readStore, writeStore } from "@/lib/store";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";

async function buildLeaderboard(localUsers: ReturnType<typeof readStore>["users"]) {
  if (isSupabaseConfigured()) {
    const sbAdmin = getSupabaseAdmin();
    if (sbAdmin) {
      const { data: profs } = await sbAdmin
        .from("profiles")
        .select("id, full_name, email, game_high_score, total_runs")
        .gt("game_high_score", 0)
        .order("game_high_score", { ascending: false })
        .limit(10);
      if (profs && profs.length > 0) {
        return profs.map((u, idx) => ({
          rank: idx + 1,
          id: u.id,
          name: u.full_name || (u.email ? u.email.split("@")[0] : "Snacker"),
          highScore: Number(u.game_high_score) || 0,
          totalRuns: Number(u.total_runs) || 0,
        }));
      }
    }
  }

  return [...localUsers]
    .filter((u) => u.gameHighScore > 0)
    .sort((a, b) => b.gameHighScore - a.gameHighScore)
    .slice(0, 10)
    .map((u, idx) => ({
      rank: idx + 1,
      id: u.id,
      name: u.fullName || u.email.split("@")[0],
      highScore: u.gameHighScore,
      totalRuns: u.totalRuns,
    }));
}

export async function GET() {
  const user = await getCurrentUser();
  const store = readStore();
  const leaderboard = await buildLeaderboard(store.users);

  return NextResponse.json({
    user: user ? sanitizeUser(user) : null,
    leaderboard,
  });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { error: "Sign in to save your Fox Runner score to the Monthly Hamper Leaderboard." },
      { status: 401 }
    );
  }

  try {
    const body = (await req.json()) as { distance?: number };
    const distance = Math.max(0, Math.min(50000, Math.floor(Number(body.distance) || 0)));

    // 1 Crunch Point per 25m run, capped at 100 pts per run
    const pointsEarned = Math.min(100, Math.floor(distance / 25));

    const store = readStore();
    let idx = store.users.findIndex((u) => u.id === user.id);
    if (idx === -1) {
      store.users.push(user);
      idx = store.users.length - 1;
    }

    const current = store.users[idx];

    let existingDbBest = current.gameHighScore || 0;
    let existingDbRuns = current.totalRuns || 0;
    let existingDbDistance = current.totalDistance || 0;
    let existingDbPoints = current.loyaltyPoints || 0;
    let targetProfileId = current.id;

    const sbAdmin = isSupabaseConfigured() ? getSupabaseAdmin() : null;
    if (sbAdmin) {
      const { data: profById } = await sbAdmin
        .from("profiles")
        .select("id, game_high_score, total_runs, total_distance, loyalty_points")
        .eq("id", current.id)
        .maybeSingle();

      const prof =
        profById ||
        (current.email
          ? (
              await sbAdmin
                .from("profiles")
                .select("id, game_high_score, total_runs, total_distance, loyalty_points")
                .ilike("email", current.email)
                .maybeSingle()
            ).data
          : null);

      if (prof) {
        targetProfileId = prof.id;
        existingDbBest = Math.max(existingDbBest, Number(prof.game_high_score) || 0);
        existingDbRuns = Math.max(existingDbRuns, Number(prof.total_runs) || 0);
        existingDbDistance = Math.max(existingDbDistance, Number(prof.total_distance) || 0);
        existingDbPoints = Math.max(existingDbPoints, Number(prof.loyalty_points) || 0);
      }
    }

    const isNewBest = distance > existingDbBest;
    const updatedUser = {
      ...current,
      gameHighScore: Math.max(existingDbBest, distance),
      totalRuns: existingDbRuns + 1,
      totalDistance: existingDbDistance + distance,
      loyaltyPoints: existingDbPoints + pointsEarned,
      updatedAt: new Date().toISOString(),
    };

    store.users[idx] = updatedUser;
    store.gameRuns = [
      {
        id: `run_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        userId: updatedUser.id,
        userName: updatedUser.fullName || updatedUser.email.split("@")[0],
        distance,
        pointsEarned,
        createdAt: new Date().toISOString(),
      },
      ...(store.gameRuns || []),
    ].slice(0, 200);

    if (updatedUser.phone) {
      store.loyalty[updatedUser.phone] = {
        mobile_number: updatedUser.phone,
        available_points: updatedUser.loyaltyPoints,
        blocked: store.loyalty[updatedUser.phone]?.blocked || {},
      };
    }

    writeStore(store);

    if (sbAdmin) {
      await sbAdmin
        .from("profiles")
        .update({
          game_high_score: updatedUser.gameHighScore,
          total_runs: updatedUser.totalRuns,
          total_distance: updatedUser.totalDistance,
          loyalty_points: updatedUser.loyaltyPoints,
          updated_at: updatedUser.updatedAt,
        })
        .eq("id", targetProfileId);

      await sbAdmin.from("game_runs").insert({
        user_id: targetProfileId,
        distance,
        points_earned: pointsEarned,
      });
    }

    const leaderboard = await buildLeaderboard(store.users);

    return NextResponse.json({
      ok: true,
      distance,
      pointsEarned,
      isNewBest,
      user: sanitizeUser(updatedUser),
      leaderboard,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed saving score." },
      { status: 500 }
    );
  }
}
