/** Shared Tailwind classes for the hand-drawn look (brown outline + solid offset shadow). */
export const card = "rounded-3xl border-[3px] border-line bg-paper shadow-drawn";

export const input =
  "block min-h-12 w-full rounded-xl border-[2.5px] border-line bg-white px-4 text-base text-ink placeholder:text-[#b3a291] focus:outline-none focus:ring-4 focus:ring-sun/70 disabled:opacity-60";

const button =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border-[2.5px] border-line px-5 text-base font-semibold shadow-[0_3px_0_var(--line)] transition active:translate-y-0.5 active:shadow-[0_1px_0_var(--line)] disabled:cursor-wait disabled:opacity-60";

export const buttonPrimary = `${button} bg-orange text-white hover:bg-orange-hover`;
export const buttonSecondary = `${button} bg-white text-ink hover:bg-cream`;
