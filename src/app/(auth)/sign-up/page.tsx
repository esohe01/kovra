import { redirect } from "next/navigation";
import { AuthPage } from "@/components/auth/auth-page";
import { SignUpForm } from "@/components/auth/sign-up-form";
import { getMockSession } from "@/lib/auth-session";

export default async function SignUpPage() {
  if (await getMockSession()) redirect("/dashboard");
  return (
    <AuthPage
      eyebrow="Open your account"
      title="Start with your details."
      description="Enter a name and Nigerian mobile number to continue through this mock sign-up."
    >
      <SignUpForm />
    </AuthPage>
  );
}
