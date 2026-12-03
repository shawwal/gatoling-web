export const site = {
  name: "Gatoling",
  tagline: "Learn English with a little travel buddy",
  description: "Learn English with Gatoling, your little travel buddy.",
  appStoreUrl: "https://apps.apple.com/us/app/gatoling/id6470147151",
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.shawwals.gatoling",
  githubUrl: "https://github.com/shawwal/gatoling-web",
  contactUrl: "https://twitter.com/m_shawwal",
  email: "shawwals@proton.me",
} as const;

/** Main navigation. Paths here are also linked from the iOS and Android apps: do not rename them. */
export const nav = [
  { href: "/about", label: "About" },
  { href: "/language-instructors", label: "Instructors" },
  { href: "/become-a-language-mentor", label: "Mentors" },
  { href: "/donation", label: "Donate" },
] as const;

export function siteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "https://gatoling.shawwals.com").replace(/\/$/, "");
}
