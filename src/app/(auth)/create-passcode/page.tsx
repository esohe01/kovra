import { redirect } from "next/navigation";
import { AuthPage } from "@/components/auth/auth-page";
import { PasscodeForm } from "@/components/auth/passcode-form";
import { getMockChallenge, getMockSession } from "@/lib/auth-session";

export default async function CreatePasscodePage() {
  if (await getMockSession()) redirect("/dashboard");
  const challenge = await getMockChallenge();
  if (
    !challenge ||
    challenge.flow !== "sign-up" ||
    challenge.stage !== "passcode"
  ) {
    redirect("/sign-up");
  }

  return (
    <AuthPage
      eyebrow="Secure your demo"
      title="Create a passcode."
      description="Choose six digits and confirm them to finish the mock sign-up."
    >
      <PasscodeForm />
    </AuthPage>
  );
}
