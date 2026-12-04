import Link from "next/link";
import { StoreBadges } from "@/components/site/store-badges";
import { Waitlist } from "@/components/waitlist/waitlist";

const FEATURES = [
  ["📚", "Everyday English", "Learn the words you'll actually use, one small step at a time."],
  ["🗣️", "Speaking practice", "Listen, repeat and say it out loud, in short sessions you can finish anywhere."],
  ["🔥", "Daily streaks", "Check in every day, build a habit and watch your progress grow."],
] as const;

export default function HomePage() {
  return (
    <>
      <Waitlist />

      <section className="mx-auto w-full max-w-3xl px-4 py-12 text-center sm:py-16" aria-labelledby="features-title">
        <h2 id="features-title" className="text-2xl font-bold sm:text-3xl">
          What you&apos;ll get with Gatoling
        </h2>
        <ul className="mt-6 grid gap-4 text-left sm:grid-cols-3">
          {FEATURES.map(([icon, title, body]) => (
            <li key={title} className="rounded-2xl border-[2.5px] border-line bg-paper p-5 shadow-drawn">
              <div className="text-3xl" aria-hidden="true">
                {icon}
              </div>
              <h3 className="mt-2 font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted">{body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 rounded-2xl border-[2.5px] border-dashed border-line/50 bg-paper/60 p-5 text-left sm:text-center">
          <h3 className="font-semibold">🛠️ We&apos;re rebuilding the app</h3>
          <p className="mt-1 text-sm text-muted">
            The new Gatoling will be faster, simpler and more focused on speaking. While we build it, you can already{" "}
            <Link href="/register" className="font-semibold text-[#c4553a] underline underline-offset-4">
              create a free account
            </Link>{" "}
            and start your daily streak while we work on the new lessons.
          </p>
        </div>

        <p className="mt-10 text-muted">Need Gatoling today? The current version is still available on the stores:</p>
        <StoreBadges className="mt-4" />
      </section>
    </>
  );
}
