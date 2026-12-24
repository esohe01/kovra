"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isValidNigerianPhone } from "@/lib/nigerian-phone";

export function SignUpForm() {
  const router = useRouter();
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (name.trim().split(/\s+/).filter(Boolean).length < 2)
      nextErrors.name = "Enter your first and last name.";
    if (!phone.trim()) nextErrors.phone = "Enter your Nigerian phone number.";
    else if (!isValidNigerianPhone(phone))
      nextErrors.phone = "Enter a valid Nigerian mobile number, such as 0803 000 0000.";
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

    setLoading(true);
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
      <p className="auth-hint">Use a number starting with 0, +234 or the 10-digit mobile number.</p>
      {formError && <p className="auth-form-error" role="alert">{formError}</p>}
      <Button type="submit" loading={loading} className="auth-submit">Continue</Button>
      <p className="auth-switch">Already have a demo account? <Link href="/sign-in">Log in</Link></p>
    </form>
  );
}
