import Image from "next/image";
import { site } from "@/lib/site";

export function StoreBadges({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center justify-center gap-3 ${className}`}>
      <a href={site.appStoreUrl} target="_blank" rel="noreferrer" aria-label="Download on the App Store">
        <Image src="/images/app_store.png" alt="Download on the App Store" width={166} height={48} className="h-12 w-auto" />
      </a>
      <a href={site.playStoreUrl} target="_blank" rel="noreferrer" aria-label="Get it on Google Play">
        <Image src="/images/google_play.png" alt="Get it on Google Play" width={166} height={48} className="h-12 w-auto" />
      </a>
    </div>
  );
}
