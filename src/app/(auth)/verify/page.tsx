import { redirect } from "next/navigation";
import { AuthPage } from "@/components/auth/auth-page";
import { VerifyForm } from "@/components/auth/verify-form";
import { getMockChallenge, getMockSession } from "@/lib/auth-session";

export default async function VerifyPage() {
  if (await getMockSession()) redirect("/dashboard");
  const challenge = await getMockChallenge();
  if (!challenge || challenge.stage !== "otp") redirect("/sign-in");

  return (
    <AuthPage
      eyebrow="One-time code"
      title="Check your code."
      description="Enter the six-digit code for this mock flow. It expires after 60 seconds."
    >
      <VerifyForm flow={challenge.flow} expiresAt={challenge.expiresAt} />
    </AuthPage>
  );
}
