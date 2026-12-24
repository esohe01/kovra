import { redirect } from "next/navigation";
import { AuthPage } from "@/components/auth/auth-page";
import { SignInForm } from "@/components/auth/sign-in-form";
import { getMockSession } from "@/lib/auth-session";

export default async function SignInPage() {
  if (await getMockSession()) redirect("/dashboard");
  return (
    <AuthPage
      eyebrow="Welcome back"
      title="Log in to the demo."
      description="Enter any valid Nigerian mobile number and six-digit passcode to start the mock OTP step."
    >
      <SignInForm />
    </AuthPage>
  );
}
