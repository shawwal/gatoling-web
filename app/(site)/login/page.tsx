import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Log in", description: "Log in to Gatoling and keep your streak going." };

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
