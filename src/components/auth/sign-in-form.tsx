"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isValidNigerianPhone } from "@/lib/nigerian-phone";

export function SignInForm() {
  const router = useRouter();
  const phoneRef = useRef<HTMLInputElement>(null);
  const passcodeRef = useRef<HTMLInputElement>(null);
  const [phone, setPhone] = useState("");
  const [passcode, setPasscode] = useState("");
  const [errors, setErrors] = useState<{ phone?: string; passcode?: string }>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (!phone.trim()) nextErrors.phone = "Enter your Nigerian phone number.";
    else if (!isValidNigerianPhone(phone)) nextErrors.phone = "Enter a valid Nigerian mobile number.";
    if (!/^\d{6}$/.test(passcode)) nextErrors.passcode = "Enter your six-digit passcode.";
    setErrors(nextErrors);
    setFormError("");
    if (nextErrors.phone) {
      phoneRef.current?.focus();
      return;
    }
    if (nextErrors.passcode) {
      passcodeRef.current?.focus();
      return;
    }

    setLoading(true);
    try {
      // Credentials stay in this browser; the mock server receives only a flow label.
      const response = await fetch("/api/auth/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ flow: "sign-in" }),
      });
      if (!response.ok) throw new Error("The mock sign-in could not start. Try again.");
      router.push("/verify");
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="auth-form" onSubmit={submit} noValidate>
      <Input
        ref={phoneRef}
        label="Nigerian phone number"
        name="phone"
        type="tel"
        placeholder="0803 000 0000"
        autoComplete="tel-national"
        inputMode="tel"
        value={phone}
        onChange={(event) => setPhone(event.currentTarget.value)}
        error={errors.phone}
        loading={loading}
      />
      <Input
        ref={passcodeRef}
        label="Six-digit passcode"
        name="passcode"
        type="password"
        inputMode="numeric"
        autoComplete="current-password"
        maxLength={6}
        value={passcode}
        onChange={(event) => setPasscode(event.currentTarget.value.replace(/\D/g, ""))}
        error={errors.passcode}
        loading={loading}
      />
      {formError && <p className="auth-form-error" role="alert">{formError}</p>}
      <Button type="submit" loading={loading} className="auth-submit">Continue</Button>
      <p className="auth-switch">New to the demo? <Link href="/sign-up">Open an account</Link></p>
    </form>
  );
}
