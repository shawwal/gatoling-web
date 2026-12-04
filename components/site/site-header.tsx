import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";
import { HeaderAccount } from "@/components/site/header-account";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-line bg-paper/95 pt-[env(safe-area-inset-top)] backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-ink">
          <Image src="/images/icon.png" alt="" width={32} height={32} className="rounded-lg" priority />
          {site.name}
        </Link>

        <div className="flex items-center gap-2">
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-lg px-3 py-2 font-medium text-muted hover:bg-cream hover:text-ink">
                {item.label}
              </Link>
            ))}
          </nav>

          <HeaderAccount />

          {/* Phones: a no-JS disclosure menu */}
          <details className="group relative md:hidden">
            <summary
              aria-label="Menu"
              className="flex size-11 cursor-pointer list-none items-center justify-center rounded-xl border-[2.5px] border-line bg-white shadow-[0_3px_0_var(--line)] [&::-webkit-details-marker]:hidden"
            >
              <svg viewBox="0 0 24 24" className="size-5 stroke-line" fill="none" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" className="group-open:hidden" />
                <path d="M6 6l12 12M18 6L6 18" className="hidden group-open:block" />
              </svg>
            </summary>
            <nav
              aria-label="Main"
              className="absolute right-0 mt-2 flex w-56 flex-col rounded-2xl border-[3px] border-line bg-paper p-2 shadow-drawn"
            >
              {nav.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-lg px-3 py-3 font-medium text-ink active:bg-cream">
                  {item.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
