import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return ["", "/about", "/language-instructors", "/become-a-language-mentor", "/donation", "/privacy-policy"].map((p) => ({
    url: `${base}${p}`,
    priority: p === "" ? 1 : 0.6,
  }));
}
