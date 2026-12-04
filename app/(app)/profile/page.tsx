import type { Metadata } from "next";
import { AppHeader } from "@/components/app/app-header";
import { ProfileForm } from "@/components/profile/profile-form";

export const metadata: Metadata = { title: "Profile", robots: { index: false, follow: false } };

export default function ProfilePage() {
  return (
    <>
      <AppHeader active="profile" />
      <div className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:py-10">
        <ProfileForm />
      </div>
    </>
  );
}
