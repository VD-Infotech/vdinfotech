import type { Metadata } from "next";
import { redirectIfAuthenticated } from "@/lib/auth";
import { AuthForm } from "../auth-form";
import { AuthShell } from "../auth-shell";

export const metadata: Metadata = {
  title: "Create Account | VD INFOTECH SOLUTIONS PRIVATE LIMITED",
  description: "Create your VD INFOTECH SOLUTIONS PRIVATE LIMITED dashboard account.",
};

export default async function SignupPage() {
  await redirectIfAuthenticated();

  return (
    <AuthShell
      eyebrow="Get started"
      title="Create your workspace account."
      description="Set up your secure account and continue directly to your dashboard."
    >
      <AuthForm mode="signup" />
    </AuthShell>
  );
}
