"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function PasscodeForm() {
  const router = useRouter();
  const passcodeRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLInputElement>(null);
  const [passcode, setPasscode] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<{ passcode?: string; confirm?: string }>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (!/^\d{6}$/.test(passcode)) nextErrors.passcode = "Choose a six-digit numeric passcode.";
    else if (passcode !== confirm) nextErrors.confirm = "The passcodes do not match. Enter them again.";
    else if (!/^\d{6}$/.test(confirm)) nextErrors.confirm = "Enter the same six digits to confirm.";
    setErrors(nextErrors);
    setFormError("");
    if (nextErrors.passcode) {
      passcodeRef.current?.focus();
      return;
    }
    if (nextErrors.confirm) {
      confirmRef.current?.focus();
      return;
    }

    setLoading(true);
    try {
      // The mock session never stores or validates the entered passcode.
      const response = await fetch("/api/auth/complete-sign-up", { method: "POST" });
      const result = (await response.json()) as { next?: string; error?: string };
      if (!response.ok || !result.next) throw new Error(result.error ?? "Sign-up could not be completed.");
      router.push(result.next);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="auth-form" onSubmit={submit} noValidate>
      <Input
        ref={passcodeRef}
        label="Create a six-digit passcode"
        name="new-passcode"
        type="password"
        inputMode="numeric"
        autoComplete="new-password"
        maxLength={6}
        value={passcode}
        onChange={(event) => setPasscode(event.currentTarget.value.replace(/\D/g, "").slice(0, 6))}
        error={errors.passcode}
        loading={loading}
      />
      <Input
        ref={confirmRef}
        label="Confirm passcode"
        name="confirm-passcode"
        type="password"
        inputMode="numeric"
        autoComplete="new-password"
        maxLength={6}
        value={confirm}
        onChange={(event) => setConfirm(event.currentTarget.value.replace(/\D/g, "").slice(0, 6))}
        error={errors.confirm}
        loading={loading}
      />
      <ul className="auth-rules">
        <li>Use six digits.</li>
        <li>Enter the same six digits in both fields.</li>
        <li>This demo does not save your passcode.</li>
      </ul>
      {formError && <p className="auth-form-error" role="alert">{formError}</p>}
      <Button type="submit" loading={loading} className="auth-submit">Finish sign-up</Button>
    </form>
  );
}
