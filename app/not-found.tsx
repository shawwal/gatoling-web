import Link from "next/link";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export default function NotFound() {
  return (
    <>
    <SiteHeader />
    <main className="flex flex-1 flex-col">
    <div className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center px-4 py-20 text-center">
      <p className="font-hand text-5xl text-line">Oops!</p>
      <h1 className="mt-2 text-2xl font-bold">This road doesn&apos;t go anywhere</h1>
      <p className="mt-2 text-muted">The page you&apos;re looking for has wandered off.</p>
      <Link href="/" className="mt-6 inline-flex min-h-11 items-center rounded-xl border-[2.5px] border-line bg-orange px-5 font-semibold text-white shadow-[0_3px_0_var(--line)]">
        Back home
      </Link>
    </div>
    </main>
    <SiteFooter />
    </>
  );
}
