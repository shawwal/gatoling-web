import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Create an account", description: "Create a free Gatoling account." };

export default function RegisterPage() {
  return <AuthForm mode="register" />;
}
