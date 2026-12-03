import { StoreBadges } from "@/components/site/store-badges";
import { Waitlist } from "@/components/waitlist/waitlist";

export default function HomePage() {
  return (
    <>
      <Waitlist />
      <section className="mx-auto w-full max-w-3xl px-4 py-12 text-center sm:py-16">
        <h2 className="text-2xl font-bold sm:text-3xl">Why Gatoling?</h2>
        <ul className="mt-6 grid gap-4 text-left sm:grid-cols-3">
          {[
            ["📚", "850 common words", "A curated list that covers what you need for everyday conversation."],
            ["🎯", "Bite-sized lessons", "Fun, interactive practice you can finish on your commute."],
            ["📈", "Track your progress", "See how far you've come, one stamp at a time."],
          ].map(([icon, title, body]) => (
            <li key={title} className="rounded-2xl border-[2.5px] border-line bg-paper p-5 shadow-drawn">
              <div className="text-3xl" aria-hidden="true">{icon}</div>
              <h3 className="mt-2 font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted">{body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-muted">Already on the go? The current app is on the stores:</p>
        <StoreBadges className="mt-4" />
      </section>
    </>
  );
}
