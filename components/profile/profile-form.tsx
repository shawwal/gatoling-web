"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { getSupabaseAuth } from "@/lib/supabase";
import { buttonPrimary, buttonSecondary, card, input } from "@/components/ui/styles";

type Phase = "loading" | "ready" | "error";
type Message = { tone: "ok" | "error"; text: string } | null;

const USERNAME_PATTERN = /^[a-z0-9_]{3,20}$/;
const MAX_NAME = 50;
const MIN_PASSWORD = 8;
const MAX_PHOTO_BYTES = 2 * 1024 * 1024;
const PHOTO_TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

function errorText(err: unknown): string {
  if (err && typeof err === "object" && "message" in err) return String((err as { message: unknown }).message);
  return "Something went wrong. Please try again.";
}

function Feedback({ message }: { message: Message }) {
  return (
    <p role="status" aria-live="polite" className="min-h-5 text-sm font-semibold">
      {message && <span className={message.tone === "ok" ? "text-[#3d7a2e]" : "text-[#c4553a]"}>{message.text}</span>}
    </p>
  );
}

export function ProfileForm() {
  const router = useRouter();
  const fileInput = useRef<HTMLInputElement>(null);

  const [phase, setPhase] = useState<Phase>("loading");
  const [loadError, setLoadError] = useState("");
  const [userId, setUserId] = useState("");
  const [email, setEmail] = useState("");

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  const [savingDetails, setSavingDetails] = useState(false);
  const [detailsMsg, setDetailsMsg] = useState<Message>(null);
  const [savingPhoto, setSavingPhoto] = useState(false);
  const [photoMsg, setPhotoMsg] = useState<Message>(null);
  const [password, setPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordMsg, setPasswordMsg] = useState<Message>(null);

  useEffect(() => {
    let cancelled = false;
    const supabase = getSupabaseAuth();

    const load = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (!session) {
          router.replace("/login");
          return;
        }
        const user = session.user;
        const { data: profile, error } = await supabase
          .from("profiles")
          .select("full_name, username, avatar_url")
          .eq("id", user.id)
          .maybeSingle();
        if (error) throw error;
        if (cancelled) return;

        const meta = user.user_metadata ?? {};
        setUserId(user.id);
        setEmail(user.email ?? "");
        setName(profile?.full_name ?? meta.full_name ?? meta.name ?? "");
        setUsername(profile?.username ?? "");
        setAvatarUrl(profile?.avatar_url ?? meta.avatar_url ?? null);
        setPhase("ready");
      } catch (err) {
        console.error(err);
        if (cancelled) return;
        setLoadError(errorText(err));
        setPhase("error");
      }
    };

    load();
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") router.replace("/login");
    });
    return () => {
      cancelled = true;
      sub.subscription.unsubscribe();
    };
  }, [router]);

  async function saveDetails(e: FormEvent) {
    e.preventDefault();
    setDetailsMsg(null);

    const cleanName = name.trim();
    const cleanUsername = username.trim().toLowerCase().replace(/^@/, "");
    if (!cleanName) return setDetailsMsg({ tone: "error", text: "Please enter your name." });
    if (cleanName.length > MAX_NAME) return setDetailsMsg({ tone: "error", text: `Your name can be up to ${MAX_NAME} characters.` });
    if (cleanUsername && !USERNAME_PATTERN.test(cleanUsername)) {
      return setDetailsMsg({
        tone: "error",
        text: "Usernames are 3–20 characters: lowercase letters, numbers and _ only.",
      });
    }

    setSavingDetails(true);
    const { error } = await getSupabaseAuth()
      .from("profiles")
      .update({ full_name: cleanName, username: cleanUsername || null })
      .eq("id", userId);
    setSavingDetails(false);

    if (!error) {
      setName(cleanName);
      setUsername(cleanUsername);
      setDetailsMsg({ tone: "ok", text: "Profile saved!" });
    } else if (error.code === "23505") {
      setDetailsMsg({ tone: "error", text: `@${cleanUsername} is already taken. Try another one.` });
    } else if (error.code === "23514") {
      setDetailsMsg({ tone: "error", text: "Usernames are 3–20 characters: lowercase letters, numbers and _ only." });
    } else {
      console.error(error);
      setDetailsMsg({ tone: "error", text: errorText(error) });
    }
  }

  async function updatePhoto(url: string | null) {
    const { error } = await getSupabaseAuth().from("profiles").update({ avatar_url: url }).eq("id", userId);
    if (error) throw error;
    setAvatarUrl(url);
  }

  async function handlePhotoChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = ""; // lets the same file be picked again later
    if (!file) return;
    setPhotoMsg(null);

    const ext = PHOTO_TYPES[file.type];
    if (!ext) return setPhotoMsg({ tone: "error", text: "Please choose a JPG, PNG or WebP image." });
    if (file.size > MAX_PHOTO_BYTES) return setPhotoMsg({ tone: "error", text: "That photo is too big. The limit is 2 MB." });

    setSavingPhoto(true);
    try {
      const storage = getSupabaseAuth().storage.from("avatars");
      const path = `${userId}/${Date.now()}.${ext}`;
      const { error } = await storage.upload(path, file, { contentType: file.type, cacheControl: "3600" });
      if (error) throw error;
      await updatePhoto(storage.getPublicUrl(path).data.publicUrl);
      setPhotoMsg({ tone: "ok", text: "Photo updated!" });
    } catch (err) {
      console.error(err);
      setPhotoMsg({ tone: "error", text: errorText(err) });
    } finally {
      setSavingPhoto(false);
    }
  }

  async function handleRemovePhoto() {
    setPhotoMsg(null);
    setSavingPhoto(true);
    try {
      await updatePhoto(null);
      setPhotoMsg({ tone: "ok", text: "Photo removed." });
    } catch (err) {
      console.error(err);
      setPhotoMsg({ tone: "error", text: errorText(err) });
    } finally {
      setSavingPhoto(false);
    }
  }

  async function savePassword(e: FormEvent) {
    e.preventDefault();
    setPasswordMsg(null);
    if (password.length < MIN_PASSWORD) {
      return setPasswordMsg({ tone: "error", text: `Your new password needs at least ${MIN_PASSWORD} characters.` });
    }
    setSavingPassword(true);
    const { error } = await getSupabaseAuth().auth.updateUser({ password });
    setSavingPassword(false);
    if (error) {
      setPasswordMsg({ tone: "error", text: errorText(error) });
    } else {
      setPassword("");
      setPasswordMsg({ tone: "ok", text: "Password changed!" });
    }
  }

  if (phase === "loading") {
    return (
      <p role="status" className="py-20 text-center font-hand text-3xl text-line">
        Loading your profile…
      </p>
    );
  }

  if (phase === "error") {
    return (
      <div className={`mx-auto max-w-md p-6 text-center ${card}`} role="alert">
        <p className="font-hand text-4xl text-line">Oops!</p>
        <p className="mt-2 text-muted">{loadError}</p>
        <button type="button" onClick={() => window.location.reload()} className={`mt-6 ${buttonPrimary}`}>
          Try again
        </button>
      </div>
    );
  }

  const initial = (name || email).charAt(0).toUpperCase();

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold sm:mb-6 sm:text-3xl">Your profile</h1>

      {/* Phones: one column. Tablet and desktop: two columns. */}
      <div className="grid items-start gap-4 sm:gap-6 md:grid-cols-2">
        {/* ---------- Photo ---------- */}
        <section className={`p-5 sm:p-6 ${card}`} aria-labelledby="photo-title">
          <h2 id="photo-title" className="font-semibold text-muted">
            Profile photo
          </h2>
          <div className="mt-4 flex flex-col items-center gap-4 text-center">
            {avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarUrl}
                alt="Your profile photo"
                referrerPolicy="no-referrer"
                className="size-28 rounded-full border-[3px] border-line object-cover"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex size-28 items-center justify-center rounded-full border-[3px] border-line bg-sun text-5xl font-bold"
              >
                {initial}
              </div>
            )}
            <p className="font-semibold">
              {name || "No name yet"}
              {username && <span className="block font-normal text-muted">@{username}</span>}
            </p>

            <input
              ref={fileInput}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={handlePhotoChange}
              aria-label="Choose a profile photo"
            />
            <div className="grid w-full gap-3 sm:grid-cols-2">
              <button type="button" onClick={() => fileInput.current?.click()} disabled={savingPhoto} className={buttonPrimary}>
                {savingPhoto ? "Saving…" : avatarUrl ? "Change photo" : "Upload photo"}
              </button>
              {avatarUrl && (
                <button type="button" onClick={handleRemovePhoto} disabled={savingPhoto} className={buttonSecondary}>
                  Remove photo
                </button>
              )}
            </div>
            <p className="text-xs text-muted">JPG, PNG or WebP, up to 2 MB.</p>
            <Feedback message={photoMsg} />
          </div>
        </section>

        {/* ---------- Details ---------- */}
        <section className={`p-5 sm:p-6 ${card}`} aria-labelledby="details-title">
          <h2 id="details-title" className="font-semibold text-muted">
            Your details
          </h2>
          <form onSubmit={saveDetails} noValidate className="mt-4 space-y-4">
            <div>
              <label htmlFor="profile-name" className="mb-1 block font-medium">
                Name
              </label>
              <input
                id="profile-name"
                autoComplete="name"
                maxLength={MAX_NAME}
                className={input}
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={savingDetails}
              />
            </div>

            <div>
              <label htmlFor="profile-username" className="mb-1 block font-medium">
                Username
              </label>
              <div className="relative">
                <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-muted">
                  @
                </span>
                <input
                  id="profile-username"
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  maxLength={20}
                  placeholder="your_name"
                  className={`${input} pl-9`}
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s/g, ""))}
                  disabled={savingDetails}
                  aria-describedby="username-hint"
                />
              </div>
              <p id="username-hint" className="mt-1 text-xs text-muted">
                3–20 characters: lowercase letters, numbers and _
              </p>
            </div>

            <div>
              <p className="mb-1 font-medium">Email</p>
              <p className="truncate rounded-xl border-[2.5px] border-line/30 bg-cream px-4 py-3 text-muted">{email}</p>
            </div>

            <Feedback message={detailsMsg} />
            <button type="submit" disabled={savingDetails} className={buttonPrimary}>
              {savingDetails ? "Saving…" : "Save changes"}
            </button>
          </form>
        </section>

        {/* ---------- Password ---------- */}
        <section className={`p-5 sm:p-6 ${card}`} aria-labelledby="password-title">
          <h2 id="password-title" className="font-semibold text-muted">
            Change password
          </h2>
          <form onSubmit={savePassword} noValidate className="mt-4 space-y-4">
            <div>
              <label htmlFor="new-password" className="mb-1 block font-medium">
                New password
              </label>
              <input
                id="new-password"
                type="password"
                autoComplete="new-password"
                placeholder={`At least ${MIN_PASSWORD} characters`}
                className={input}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={savingPassword}
              />
            </div>
            <Feedback message={passwordMsg} />
            <button type="submit" disabled={savingPassword} className={buttonSecondary}>
              {savingPassword ? "Saving…" : "Update password"}
            </button>
          </form>
        </section>
      </div>
    </>
  );
}
