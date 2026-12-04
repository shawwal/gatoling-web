"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { getSupabaseAuth } from "@/lib/supabase";
import { buttonPrimary, buttonSecondary, card, input } from "@/components/ui/styles";

type Mode = "login" | "register";
type Status = "idle" | "loading" | "google";

const COPY = {
  login: {
    title: "Welcome back!",
    subtitle: "Log in to keep your streak going.",
    submit: "Log in",
    switchText: "New to Gatoling?",
    switchLink: "Create an account",
    switchHref: "/register",
  },
  register: {
    title: "Create your account",
    subtitle: "Start learning English one day at a time.",
    submit: "Create account",
    switchText: "Already have an account?",
    switchLink: "Log in",
    switchHref: "/login",
  },
} as const;

const MIN_PASSWORD = 8;

/** Turns Supabase error messages into something a learner understands. */
function friendlyError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("invalid login credentials")) return "Wrong email or password.";
  if (m.includes("already registered")) return "This email is already registered. Try logging in instead.";
  if (m.includes("email not confirmed")) return "Please confirm your email first. Check your inbox.";
  if (m.includes("rate limit") || m.includes("too many")) return "Too many attempts. Please wait a minute and try again.";
  if (m.includes("provider is not enabled")) return "Google login isn't switched on yet. Please use email for now.";
  return message;
}

function redirectUrl() {
  return `${window.location.origin}/dashboard`;
}

export function AuthForm({ mode }: { mode: Mode }) {
  const copy = COPY[mode];
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Already logged in? Go straight to the dashboard.
  useEffect(() => {
    try {
      getSupabaseAuth()
        .auth.getSession()
        .then(({ data }) => {
          if (data.session) router.replace("/dashboard");
        });
    } catch (err) {
      console.error(err);
    }
  }, [router]);

  const busy = status !== "idle";

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setNotice("");

    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail)) return setError("Please enter a valid email address.");
    if (mode === "register" && !name.trim()) return setError("Please tell us your name.");
    if (mode === "register" && password.length < MIN_PASSWORD)
      return setError(`Your password needs at least ${MIN_PASSWORD} characters.`);
    if (!password) return setError("Please enter your password.");

    setStatus("loading");
    try {
      const auth = getSupabaseAuth().auth;

      if (mode === "login") {
        const { error } = await auth.signInWithPassword({ email: cleanEmail, password });
        if (error) throw error;
        router.replace("/dashboard");
        return;
      }

      const { data, error } = await auth.signUp({
        email: cleanEmail,
        password,
        options: { data: { full_name: name.trim() }, emailRedirectTo: redirectUrl() },
      });
      if (error) throw error;

      if (data.session) {
        router.replace("/dashboard");
        return;
      }
      // With "Confirm email" on, Supabase hides whether the email exists: no identities = already registered.
      if (data.user && data.user.identities?.length === 0) {
        setError("This email is already registered. Try logging in instead.");
      } else {
        setNotice("Almost there! Check your inbox and click the link to confirm your account.");
      }
      setStatus("idle");
    } catch (err) {
      setError(friendlyError(err instanceof Error ? err.message : String(err)));
      setStatus("idle");
    }
  }

  async function handleGoogle() {
    setError("");
    setNotice("");
    setStatus("google");
    try {
      const { error } = await getSupabaseAuth().auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: redirectUrl() },
      });
      if (error) throw error;
      // On success the browser is sent to Google, so the button stays in its loading state.
    } catch (err) {
      setError(friendlyError(err instanceof Error ? err.message : String(err)));
      setStatus("idle");
    }
  }

  return (
    <div className="mx-auto grid w-full max-w-5xl flex-1 items-center gap-6 px-4 py-8 sm:py-12 md:grid-cols-2 md:gap-10">
      {/* Side panel: shown under the form on phones, on the left from tablet up */}
      <aside className="order-2 text-center md:order-1 md:text-left">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/waitlist/cat-head.png" alt="" className="mx-auto w-20 md:mx-0 md:w-28" aria-hidden="true" />
        <p className="mt-3 font-hand text-3xl text-line md:text-4xl">Your little travel buddy</p>
        <ul className="mx-auto mt-4 max-w-sm space-y-2 text-left text-muted md:mx-0">
          <li>🗣️ Practise speaking everyday English</li>
          <li>🔥 Build a daily streak, one day at a time</li>
          <li>📈 See your progress grow</li>
        </ul>
      </aside>

      <section className={`order-1 w-full p-5 sm:p-8 md:order-2 ${card}`} aria-labelledby="auth-title">
        <h1 id="auth-title" className="text-2xl font-bold sm:text-3xl">
          {copy.title}
        </h1>
        <p className="mt-1 text-muted">{copy.subtitle}</p>

        <button type="button" onClick={handleGoogle} disabled={busy} className={`mt-6 ${buttonSecondary}`}>
          {status === "google" ? "Opening Google…" : "Continue with Google"}
        </button>

        <div className="my-5 flex items-center gap-3 text-sm text-muted" aria-hidden="true">
          <span className="h-0.5 flex-1 bg-line/20" />
          or use your email
          <span className="h-0.5 flex-1 bg-line/20" />
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {mode === "register" && (
            <div>
              <label htmlFor="name" className="mb-1 block font-medium">
                Name
              </label>
              <input
                id="name"
                autoComplete="name"
                className={input}
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={busy}
                placeholder="Your name"
              />
            </div>
          )}

          <div>
            <label htmlFor="email" className="mb-1 block font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              className={input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={busy}
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block font-medium">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                className={`${input} pr-20`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={busy}
                placeholder={mode === "register" ? `At least ${MIN_PASSWORD} characters` : "Your password"}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute inset-y-0 right-2 my-auto h-9 rounded-lg px-3 text-sm font-medium text-muted hover:bg-cream"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <p role="status" aria-live="polite" className="min-h-5 text-sm">
            {error && <span className="font-semibold text-[#c4553a]">{error}</span>}
            {notice && <span className="font-semibold text-[#3d7a2e]">{notice}</span>}
          </p>

          <button type="submit" disabled={busy} className={buttonPrimary}>
            {status === "loading" ? "Please wait…" : copy.submit}
          </button>
        </form>

        <p className="mt-6 text-center text-muted">
          {copy.switchText}{" "}
          <Link href={copy.switchHref} className="font-semibold text-[#c4553a] underline underline-offset-4">
            {copy.switchLink}
          </Link>
        </p>
      </section>
    </div>
  );
}
