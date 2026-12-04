"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { getSupabaseAuth } from "@/lib/supabase";
import { site } from "@/lib/site";

const LINKS = [
  { href: "/dashboard", label: "Dashboard", icon: "🔥", key: "dashboard" },
  { href: "/profile", label: "Profile", icon: "👤", key: "profile" },
] as const;

/** Top bar for logged-in pages (dashboard, profile). */
export function AppHeader({ active }: { active: "dashboard" | "profile" }) {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    setSigningOut(true);
    await getSupabaseAuth().auth.signOut();
    router.replace("/");
  }

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-line bg-paper/95 pt-[env(safe-area-inset-top)] backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-4">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-xl font-bold text-ink" aria-label={`${site.name} home`}>
          <Image src="/images/icon.png" alt="" width={32} height={32} className="rounded-lg" priority />
          <span className="hidden sm:inline">{site.name}</span>
        </Link>

        <nav aria-label="Account" className="flex items-center gap-1 sm:gap-2">
          {LINKS.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              aria-current={active === link.key ? "page" : undefined}
              className={`flex min-h-11 items-center gap-1.5 rounded-xl px-3 font-medium ${
                active === link.key ? "bg-sun text-ink" : "text-muted hover:bg-cream hover:text-ink"
              }`}
            >
              <span aria-hidden="true">{link.icon}</span>
              <span className="sr-only sm:not-sr-only">{link.label}</span>
            </Link>
          ))}
          <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
            className="ml-1 min-h-11 rounded-xl border-[2.5px] border-line bg-white px-3 font-medium shadow-[0_3px_0_var(--line)] active:translate-y-0.5 active:shadow-[0_1px_0_var(--line)] disabled:opacity-60 sm:px-4"
          >
            {signingOut ? "…" : "Log out"}
          </button>
        </nav>
      </div>
    </header>
  );
}
