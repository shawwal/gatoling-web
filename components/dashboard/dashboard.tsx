"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getSupabaseAuth } from "@/lib/supabase";
import { checkInAndLoad, type Learner, type Streak } from "@/lib/streak";
import { AppHeader } from "@/components/app/app-header";
import { FriendsCard } from "@/components/dashboard/friends-card";
import { StreakBar } from "@/components/dashboard/streak-bar";
import { daysToNextReward, REWARD_EVERY } from "@/lib/levels";
import { buttonPrimary, buttonSecondary, card } from "@/components/ui/styles";

type Phase = "loading" | "ready" | "error";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** Adds days to a "YYYY-MM-DD" date without time-zone surprises. */
function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

function streakMessage(streak: number): string {
  if (streak <= 1) return "Great start! Come back tomorrow to make it 2 days.";
  if (streak < 7) return "Nice! Come back tomorrow to keep it going.";
  return "You're on fire! Don't break the chain.";
}

export function Dashboard() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("loading");
  const [error, setError] = useState("");
  const [learner, setLearner] = useState<Learner | null>(null);
  const [streak, setStreak] = useState<Streak | null>(null);

  useEffect(() => {
    let cancelled = false;
    const supabase = getSupabaseAuth();

    async function load() {
      try {
        // Google sends errors back in the URL, e.g. when the user cancels.
        const params = new URLSearchParams(window.location.search);
        const oauthError = params.get("error_description");
        if (oauthError) throw new Error(oauthError);

        const result = await checkInAndLoad();
        if (!result) {
          router.replace("/login");
          return;
        }
        if (params.has("code")) window.history.replaceState(null, "", "/dashboard");

        if (cancelled) return;
        setLearner(result.learner);
        setStreak(result.streak);
        setPhase("ready");
      } catch (err) {
        console.error(err);
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Something went wrong.");
        setPhase("error");
      }
    }

    load();
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") router.replace("/login");
    });
    return () => {
      cancelled = true;
      sub.subscription.unsubscribe();
    };
  }, [router]);

  return (
    <>
      <AppHeader active="dashboard" />

      <div className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:py-10">
        {phase === "loading" && (
          <p role="status" className="py-20 text-center font-hand text-3xl text-line">
            Loading your streak…
          </p>
        )}

        {phase === "error" && (
          <div className={`mx-auto max-w-md p-6 text-center ${card}`} role="alert">
            <p className="font-hand text-4xl text-line">Oops!</p>
            <p className="mt-2 text-muted">{error}</p>
            <div className="mt-6 grid gap-3">
              <button type="button" onClick={() => window.location.assign("/dashboard")} className={buttonPrimary}>
                Try again
              </button>
              <Link href="/login" className={buttonSecondary}>
                Back to log in
              </Link>
            </div>
          </div>
        )}

        {phase === "ready" && learner && streak && <DashboardContent learner={learner} streak={streak} />}
      </div>
    </>
  );
}

function DashboardContent({ learner, streak }: { learner: Learner; streak: Streak }) {
  const firstName = learner.name.split(" ")[0];
  const week = WEEKDAYS.map((label, i) => {
    const date = addDays(streak.week_start, i);
    return {
      label,
      date,
      done: streak.week_days.includes(date),
      isToday: date === streak.today,
      isFuture: date > streak.today,
    };
  });
  const daysThisWeek = week.filter((d) => d.done).length;

  const rewards = streak.monthly_rewards ?? 0;
  const earnedToday = streak.current_streak > 0 && streak.current_streak % REWARD_EVERY === 0;
  // Like the level bar: never empty, and full on the day a badge is earned
  const rewardPercent = earnedToday
    ? 100
    : Math.max(12, Math.round(((streak.current_streak % REWARD_EVERY) / REWARD_EVERY) * 100));

  return (
    // Phones: one column. Tablet and desktop: two columns.
    <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
      {/* ---------- Greeting ---------- */}
      <section className={`flex items-center gap-4 p-5 sm:p-6 md:col-span-2 ${card}`}>
        {learner.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={learner.avatarUrl}
            alt=""
            referrerPolicy="no-referrer"
            className="size-14 shrink-0 rounded-full border-[2.5px] border-line object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex size-14 shrink-0 items-center justify-center rounded-full border-[2.5px] border-line bg-sun text-2xl font-bold"
          >
            {firstName.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="min-w-0">
          <h1 className="truncate text-2xl font-bold sm:text-3xl">Hi, {firstName}! 👋</h1>
          <p className="truncate text-muted">
            {learner.username ? `@${learner.username} · ` : ""}You&apos;ve checked in for today ✅
          </p>
          <Link href="/profile" className="text-sm font-semibold text-[#c4553a] underline underline-offset-4">
            {learner.username ? "Edit profile" : "Add a username and photo"}
          </Link>
        </div>
      </section>

      {/* ---------- Streak ---------- */}
      <section className={`p-5 sm:p-6 ${card}`} aria-labelledby="streak-title">
        <h2 id="streak-title" className="font-semibold text-muted">
          Daily streak
        </h2>
        <div className="mt-2 flex items-center gap-3">
          <span className={`text-6xl ${streak.current_streak > 0 ? "" : "grayscale"}`} aria-hidden="true">
            🔥
          </span>
          <p>
            <span className="block text-5xl font-bold leading-none">{streak.current_streak}</span>
            <span className="text-muted">{streak.current_streak === 1 ? "day in a row" : "days in a row"}</span>
          </p>
        </div>
        <p className="mt-3 text-sm text-muted">{streakMessage(streak.current_streak)}</p>

        <div className="mt-5">
          <StreakBar streak={streak.current_streak} />
        </div>

        <h3 className="mt-6 flex items-baseline justify-between font-semibold">
          This week
          <span className="text-sm font-normal text-muted">{daysThisWeek} of 7 days</span>
        </h3>
        <ol className="mt-3 grid grid-cols-7 gap-1.5 sm:gap-2">
          {week.map((day) => (
            <li key={day.date} className="flex flex-col items-center gap-1">
              <span className={`text-xs ${day.isToday ? "font-bold text-ink" : "text-muted"}`}>{day.label}</span>
              <span
                aria-label={`${day.label}: ${day.done ? "checked in" : day.isFuture ? "upcoming" : "missed"}`}
                className={[
                  "flex aspect-square w-full max-w-11 items-center justify-center rounded-full border-[2.5px] text-base",
                  day.done ? "border-line bg-orange text-white" : "border-line/30 bg-white",
                  day.isFuture ? "opacity-50" : "",
                  day.isToday ? "ring-4 ring-sun" : "",
                ].join(" ")}
              >
                {day.done ? "✓" : ""}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- Stats ---------- */}
      <section className={`p-5 sm:p-6 ${card}`} aria-labelledby="stats-title">
        <h2 id="stats-title" className="font-semibold text-muted">
          Your progress
        </h2>
        <dl className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border-[2.5px] border-line bg-cream p-4">
            <dt className="text-sm text-muted">Longest streak</dt>
            <dd className="text-3xl font-bold">🏆 {streak.longest_streak}</dd>
          </div>
          <div className="rounded-2xl border-[2.5px] border-line bg-cream p-4">
            <dt className="text-sm text-muted">Total days</dt>
            <dd className="text-3xl font-bold">📅 {streak.total_days}</dd>
          </div>
        </dl>

        {/* ---------- Monthly rewards ---------- */}
        <div className="mt-4 rounded-2xl border-[2.5px] border-line bg-sun/30 p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold">🏅 Monthly badges</h3>
            <span className="text-2xl font-bold">{rewards}</span>
          </div>
          {rewards > 0 && (
            <p className="mt-1 text-xl tracking-wider" aria-hidden="true">
              {"🏅".repeat(Math.min(rewards, 10))}
              {rewards > 10 && <span className="text-sm text-muted"> +{rewards - 10}</span>}
            </p>
          )}
          <p className="mt-2 text-sm text-muted">
            {earnedToday
              ? "🎉 A full month in a row! You just earned a new badge."
              : `Keep your streak for ${REWARD_EVERY} days in a row to earn a badge. ${daysToNextReward(
                  streak.current_streak,
                )} days to go!`}
          </p>
          <div
            role="progressbar"
            aria-label="Progress to your next monthly badge"
            aria-valuemin={0}
            aria-valuemax={REWARD_EVERY}
            aria-valuenow={earnedToday ? REWARD_EVERY : streak.current_streak % REWARD_EVERY}
            className="mt-2 h-3 overflow-hidden rounded-full border-[2.5px] border-line bg-white"
          >
            <div className="h-full rounded-full bg-orange" style={{ width: `${rewardPercent}%` }} />
          </div>
        </div>

        <div className="mt-4 rounded-2xl border-[2.5px] border-dashed border-line/50 p-4">
          <p className="font-semibold">🗣️ Lessons are coming soon</p>
          <p className="mt-1 text-sm text-muted">
            We&apos;re rebuilding Gatoling. Your English lessons will appear here soon. Keep your streak alive until then!
          </p>
        </div>
        <p className="mt-4 truncate text-sm text-muted">Logged in as {learner.email}</p>
      </section>

      <FriendsCard hasUsername={Boolean(learner.username)} />
    </div>
  );
}
