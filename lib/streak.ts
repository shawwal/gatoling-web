import type { User } from "@supabase/supabase-js";
import { getSupabaseAuth } from "@/lib/supabase";

/** Shape returned by the `check_in()` function in Supabase. */
export type Streak = {
  today: string; // "YYYY-MM-DD" in the learner's time zone
  current_streak: number;
  longest_streak: number;
  total_days: number;
  monthly_rewards?: number; // 30-day badges earned (added in migration 003)
  week_start: string; // Monday of this week
  week_days: string[]; // days checked in this week
};

export type Learner = { name: string; username: string | null; email: string; avatarUrl: string | null };

/**
 * For a logged-in visitor: logs today's check-in and returns the streak.
 * Returns null when nobody is logged in.
 */
export async function checkInAndLoad(): Promise<{ user: User; learner: Learner; streak: Streak } | null> {
  const supabase = getSupabaseAuth();

  // Also finishes the Google login when the URL has ?code=
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) return null;

  const user = session.user;
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, username, avatar_url, timezone")
    .eq("id", user.id)
    .maybeSingle();

  // Keep the profile's time zone in sync so "today" matches the learner's clock.
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (profile && timeZone && profile.timezone !== timeZone) {
    await supabase.from("profiles").update({ timezone: timeZone }).eq("id", user.id);
  }

  const { data, error } = await supabase.rpc("check_in");
  if (error) throw error;

  const meta = user.user_metadata ?? {};
  return {
    user,
    learner: {
      name: profile?.full_name || meta.full_name || meta.name || (user.email ?? "").split("@")[0] || "there",
      username: profile?.username ?? null,
      email: user.email ?? "",
      avatarUrl: profile?.avatar_url || meta.avatar_url || null,
    },
    streak: data as Streak,
  };
}
