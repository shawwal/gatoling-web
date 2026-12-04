"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { getSupabaseAuth } from "@/lib/supabase";
import { buttonPrimary, card, input } from "@/components/ui/styles";

type Person = { id: string; name: string; username: string | null; avatar_url: string | null };
type Friend = Person & { streak: number; shared_streak: number; checked_in_today: boolean };
type FriendsData = { friends: Friend[]; incoming: Person[]; outgoing: Person[] };
type Message = { tone: "ok" | "error"; text: string } | null;

const SEND_RESULT: Record<string, Message> = {
  sent: { tone: "ok", text: "Friend request sent!" },
  accepted: { tone: "ok", text: "You're now friends! 🎉" },
  not_found: { tone: "error", text: "We couldn't find that username." },
  self: { tone: "error", text: "That's you! Try a friend's username." },
  already_friends: { tone: "error", text: "You're already friends." },
  already_sent: { tone: "error", text: "You've already sent them a request." },
};

function Avatar({ person }: { person: Person }) {
  if (person.avatar_url) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={person.avatar_url}
        alt=""
        referrerPolicy="no-referrer"
        className="size-11 shrink-0 rounded-full border-[2.5px] border-line object-cover"
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className="flex size-11 shrink-0 items-center justify-center rounded-full border-[2.5px] border-line bg-sky font-bold"
    >
      {person.name.charAt(0).toUpperCase()}
    </div>
  );
}

function Who({ person }: { person: Person }) {
  return (
    <div className="min-w-0 flex-1">
      <p className="truncate font-semibold">{person.name}</p>
      {person.username && <p className="truncate text-sm text-muted">@{person.username}</p>}
    </div>
  );
}

const smallButton =
  "min-h-10 shrink-0 rounded-xl border-[2.5px] border-line px-3 text-sm font-semibold shadow-[0_2px_0_var(--line)] active:translate-y-0.5 active:shadow-none disabled:opacity-60";

/** Friend streaks: add friends by username and keep a streak going together. */
export function FriendsCard({ hasUsername }: { hasUsername: boolean }) {
  const [data, setData] = useState<FriendsData | null>(null);
  const [loadError, setLoadError] = useState("");
  const [username, setUsername] = useState("");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState<Message>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    const { data, error } = await getSupabaseAuth().rpc("list_friends");
    if (error) {
      console.error(error);
      setLoadError("Couldn't load your friends. Please refresh the page.");
      return;
    }
    setLoadError("");
    setData(data as FriendsData);
  }, []);

  useEffect(() => {
    // Runs after the first paint; state is only set once the request returns.
    const id = setTimeout(refresh, 0);
    return () => clearTimeout(id);
  }, [refresh]);

  async function handleAdd(e: FormEvent) {
    e.preventDefault();
    const clean = username.trim().replace(/^@/, "").toLowerCase();
    if (!clean) return setMessage({ tone: "error", text: "Type your friend's username." });

    setSending(true);
    setMessage(null);
    const { data: result, error } = await getSupabaseAuth().rpc("send_friend_request", { p_username: clean });
    setSending(false);
    if (error) {
      console.error(error);
      return setMessage({ tone: "error", text: "Something went wrong. Please try again." });
    }
    setMessage(SEND_RESULT[result as string] ?? null);
    if (result === "sent" || result === "accepted") setUsername("");
    await refresh();
  }

  async function act(id: string, run: () => PromiseLike<{ error: unknown }>) {
    setBusyId(id);
    const { error } = await run();
    if (error) console.error(error);
    await refresh();
    setBusyId(null);
  }

  const respond = (id: string, accept: boolean) =>
    act(id, () => getSupabaseAuth().rpc("respond_friend_request", { p_requester: id, p_accept: accept }));
  const remove = (id: string, confirmText?: string) => {
    if (confirmText && !window.confirm(confirmText)) return;
    return act(id, () => getSupabaseAuth().rpc("remove_friend", { p_friend: id }));
  };

  return (
    <section className={`p-5 sm:p-6 md:col-span-2 ${card}`} aria-labelledby="friends-title">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="friends-title" className="text-xl font-bold">
          🤝 Friend streaks
        </h2>
        <p className="text-sm text-muted">Check in on the same days to grow a streak together.</p>
      </div>

      {/* Phones: stacked. Tablet and desktop: form on the left, list on the right. */}
      <div className="mt-4 grid gap-5 md:grid-cols-2 md:gap-8">
        <div>
          <form onSubmit={handleAdd} noValidate>
            <label htmlFor="friend-username" className="mb-1 block font-medium">
              Add a friend
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-muted">
                  @
                </span>
                <input
                  id="friend-username"
                  autoCapitalize="none"
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="their_username"
                  className={`${input} pl-9`}
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s/g, ""))}
                  disabled={sending}
                />
              </div>
              <button type="submit" disabled={sending} className={`${buttonPrimary} !w-auto`}>
                {sending ? "…" : "Add"}
              </button>
            </div>
            <p role="status" aria-live="polite" className="mt-2 min-h-5 text-sm font-semibold">
              {message && <span className={message.tone === "ok" ? "text-[#3d7a2e]" : "text-[#c4553a]"}>{message.text}</span>}
            </p>
          </form>

          {!hasUsername && (
            <p className="rounded-2xl border-[2.5px] border-dashed border-line/50 p-3 text-sm text-muted">
              Friends add you by username.{" "}
              <Link href="/profile" className="font-semibold text-[#c4553a] underline underline-offset-4">
                Set your username
              </Link>{" "}
              so they can find you.
            </p>
          )}

          {data && data.incoming.length > 0 && (
            <div className="mt-4">
              <h3 className="mb-2 font-semibold">Friend requests</h3>
              <ul className="space-y-2">
                {data.incoming.map((p) => (
                  <li key={p.id} className="flex items-center gap-3 rounded-2xl bg-cream p-3">
                    <Avatar person={p} />
                    <Who person={p} />
                    <button
                      type="button"
                      onClick={() => respond(p.id, true)}
                      disabled={busyId === p.id}
                      className={`${smallButton} bg-orange text-white`}
                    >
                      Accept
                    </button>
                    <button
                      type="button"
                      onClick={() => respond(p.id, false)}
                      disabled={busyId === p.id}
                      className={`${smallButton} bg-white`}
                      aria-label={`Decline ${p.name}`}
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {data && data.outgoing.length > 0 && (
            <div className="mt-4">
              <h3 className="mb-2 font-semibold text-muted">Waiting for a reply</h3>
              <ul className="space-y-2">
                {data.outgoing.map((p) => (
                  <li key={p.id} className="flex items-center gap-3 rounded-2xl border-[2.5px] border-dashed border-line/30 p-3">
                    <Avatar person={p} />
                    <Who person={p} />
                    <button
                      type="button"
                      onClick={() => remove(p.id)}
                      disabled={busyId === p.id}
                      className={`${smallButton} bg-white`}
                    >
                      Cancel
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div>
          <h3 className="mb-2 font-semibold">Your friends</h3>
          {loadError && <p className="text-sm font-semibold text-[#c4553a]">{loadError}</p>}
          {!data && !loadError && <p className="text-sm text-muted">Loading…</p>}
          {data && data.friends.length === 0 && (
            <p className="rounded-2xl bg-cream p-4 text-sm text-muted">
              No friends yet. Add someone and keep each other going! 🔥
            </p>
          )}
          {data && data.friends.length > 0 && (
            <ul className="space-y-2">
              {data.friends.map((f) => (
                <li key={f.id} className="flex items-center gap-3 rounded-2xl bg-cream p-3">
                  <Avatar person={f} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{f.name}</p>
                    <p className="truncate text-sm text-muted">
                      {f.checked_in_today ? "✅ Checked in today" : "⏳ Not yet today"}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-bold" title="Your streak together">
                      🤝 {f.shared_streak}
                    </p>
                    <p className="text-xs text-muted" title="Their own streak">
                      🔥 {f.streak}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(f.id, `Remove ${f.name} from your friends?`)}
                    disabled={busyId === f.id}
                    className="flex size-10 shrink-0 items-center justify-center rounded-xl text-muted hover:bg-white"
                    aria-label={`Remove ${f.name}`}
                    title="Remove friend"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}
          {data && data.friends.length > 0 && (
            <p className="mt-2 text-xs text-muted">🤝 = your streak together · 🔥 = their own streak</p>
          )}
        </div>
      </div>
    </section>
  );
}
