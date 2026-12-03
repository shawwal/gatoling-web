import type { Metadata, Viewport } from "next";
import { Caveat, Fredoka } from "next/font/google";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

const fredoka = Fredoka({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-fredoka" });
const caveat = Caveat({ subsets: ["latin"], weight: ["700"], variable: "--font-caveat" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  applicationName: site.name,
  title: { default: `${site.name} · ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  icons: { icon: "/images/icon.png", apple: "/images/icon.png" },
  openGraph: { siteName: site.name, type: "website", title: site.name, description: site.description, images: ["/images/icon.png"] },
  twitter: { card: "summary" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#bfe4f3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fredoka.variable} ${caveat.variable} h-full`}>
      <body className="flex min-h-full flex-col font-sans antialiased">{children}</body>
    </html>
  );
}
