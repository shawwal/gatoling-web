import type { ReactNode } from "react";

/** Card wrapper for long-form text pages. */
export function ProsePage({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-12">
      <article className="prose-gato rounded-3xl border-[3px] border-line bg-paper px-5 py-7 shadow-drawn sm:px-10 sm:py-10">
        {children}
      </article>
    </div>
  );
}

export function ButtonLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="mt-4 inline-flex min-h-11 items-center rounded-xl border-[2.5px] border-line bg-orange px-5 font-semibold !text-white !no-underline shadow-[0_3px_0_var(--line)] hover:bg-orange-hover active:translate-y-0.5 active:shadow-[0_1px_0_var(--line)]"
    >
      {children}
    </a>
  );
}
