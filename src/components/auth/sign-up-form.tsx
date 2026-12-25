"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { brand } from "@/config/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { normalizePhone, type CountryCode } from "@/lib/phone";
import { PhoneInput } from "./phone-input";

export function SignUpForm() {
  const router = useRouter();
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState<CountryCode>(brand.defaultPhoneCountry);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    const normalizedPhone = normalizePhone(phone, country);
    if (name.trim().split(/\s+/).filter(Boolean).length < 2)
      nextErrors.name = "Enter your first and last name.";
    if (!phone.trim()) nextErrors.phone = "Enter your phone number.";
    else if (!normalizedPhone)
      nextErrors.phone = "Enter a valid phone number for the selected country.";
    setErrors(nextErrors);
    setFormError("");
    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.phone) {
      phoneRef.current?.focus();
      return;
    }
    if (!normalizedPhone) return;

    setLoading(true);
    setPhone(normalizedPhone);
    try {
      // Form values stay in this browser. The mock server receives only a flow label.
      const response = await fetch("/api/auth/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ flow: "sign-up" }),
      });
      if (!response.ok) throw new Error("The mock sign-up could not start. Try again.");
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
        ref={nameRef}
        label="Full name"
        name="name"
        autoComplete="name"
        autoCapitalize="words"
        inputMode="text"
        value={name}
        onChange={(event) => setName(event.currentTarget.value)}
        error={errors.name}
        loading={loading}
      />
      <PhoneInput
        ref={phoneRef}
        country={country}
        onCountryChange={setCountry}
        value={phone}
        onChange={setPhone}
        error={errors.phone}
        loading={loading}
      />
      {formError && <p className="auth-form-error" role="alert">{formError}</p>}
      <Button type="submit" loading={loading} className="auth-submit">Continue</Button>
      <p className="auth-switch">Already have a demo account? <Link href="/sign-in">Log in</Link></p>
    </form>
  );
}
