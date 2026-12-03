import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "/about", label: "About" },
  { href: "/language-instructors", label: "Instructors" },
  { href: "/become-a-language-mentor", label: "Become a mentor" },
  { href: "/donation", label: "Donate" },
  { href: "/privacy-policy", label: "Privacy policy" },
  { href: site.contactUrl, label: "Contact ↗" },
];

export function SiteFooter() {
  return (
    <footer className="border-t-[3px] border-line bg-paper pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="py-1 text-muted hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>
        <p className="text-sm text-muted">©2023–{new Date().getFullYear()} Gatoling. All rights reserved.</p>
      </div>
    </footer>
  );
}
