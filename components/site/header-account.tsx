"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabaseAuth } from "@/lib/supabase";
import { checkInAndLoad } from "@/lib/streak";

type State = { kind: "checking" } | { kind: "guest" } | { kind: "member"; streak: number | null };

const pill =
  "flex min-h-11 items-center gap-1.5 rounded-xl border-[2.5px] border-line px-4 font-semibold shadow-[0_3px_0_var(--line)] active:translate-y-0.5 active:shadow-[0_1px_0_var(--line)]";

function tryGetSupabaseAuth() {
  try {
    return getSupabaseAuth();
  } catch (err) {
    console.error(err);
    return null;
  }
}

/** Header button: "Log in" for visitors, or the 🔥 streak for logged-in learners. */
export function HeaderAccount() {
  const [state, setState] = useState<State>({ kind: "checking" });

  useEffect(() => {
    let cancelled = false;
    const supabase = tryGetSupabaseAuth();
    if (!supabase) {
      // Supabase isn't configured (missing env vars): just show "Log in".
      const id = setTimeout(() => setState({ kind: "guest" }), 0);
      return () => clearTimeout(id);
    }

    const load = async () => {
      // Reading the saved session is instant, so show the fire right away…
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (cancelled) return;
      if (!session) {
        setState({ kind: "guest" });
        return;
      }
      setState({ kind: "member", streak: null });

      // …then fill in the number (this also counts today's visit as a check-in).
      try {
        const result = await checkInAndLoad();
        if (!cancelled && result) setState({ kind: "member", streak: result.streak.current_streak });
      } catch (err) {
        console.error(err);
      }
    };

    load();
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") setState({ kind: "guest" });
    });
    return () => {
      cancelled = true;
      sub.subscription.unsubscribe();
    };
  }, []);

  if (state.kind === "checking") {
    // Same size as the button, so the header doesn't jump.
    return <span aria-hidden="true" className="block h-11 w-20 rounded-xl bg-line/10" />;
  }

  if (state.kind === "guest") {
    return (
      <Link href="/login" className={`${pill} bg-orange text-white hover:bg-orange-hover`}>
        Log in
      </Link>
    );
  }

  const label = state.streak === null ? "Open your dashboard" : `${state.streak}-day streak. Open your dashboard`;
  return (
    <Link href="/dashboard" aria-label={label} title={label} className={`${pill} bg-sun text-ink hover:brightness-95`}>
      <span aria-hidden="true">🔥</span>
      <span className="min-w-[1ch] text-lg tabular-nums">{state.streak ?? "…"}</span>
    </Link>
  );
}
