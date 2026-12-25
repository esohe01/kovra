"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { brand } from "@/config/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { normalizePhone, type CountryCode } from "@/lib/phone";
import { PhoneInput } from "./phone-input";

export function SignInForm() {
  const router = useRouter();
  const phoneRef = useRef<HTMLInputElement>(null);
  const passcodeRef = useRef<HTMLInputElement>(null);
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState<CountryCode>(brand.defaultPhoneCountry);
  const [passcode, setPasscode] = useState("");
  const [errors, setErrors] = useState<{ phone?: string; passcode?: string }>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    const normalizedPhone = normalizePhone(phone, country);
    if (!phone.trim()) nextErrors.phone = "Enter your phone number.";
    else if (!normalizedPhone)
      nextErrors.phone = "Enter a valid phone number for the selected country.";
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
    if (!normalizedPhone) return;

    setLoading(true);
    setPhone(normalizedPhone);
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
      <PhoneInput
        ref={phoneRef}
        country={country}
        onCountryChange={setCountry}
        value={phone}
        onChange={setPhone}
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
