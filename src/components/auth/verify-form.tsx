"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { OtpInput } from "@/components/ui/otp-input";

const MOCK_CODE = "123456";

export function VerifyForm({
  flow,
  expiresAt: initialExpiry,
}: {
  flow: "sign-up" | "sign-in";
  expiresAt: number;
}) {
  const router = useRouter();
  const otpRef = useRef<HTMLDivElement>(null);
  const [code, setCode] = useState("");
  const [otpKey, setOtpKey] = useState(0);
  const [expiresAt, setExpiresAt] = useState(initialExpiry);
  const [remaining, setRemaining] = useState(60);
  const [error, setError] = useState("");
  const [locked, setLocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  useEffect(() => {
    const update = () => setRemaining(Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000)));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [expiresAt]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\d{6}$/.test(code)) {
      setError("Enter all six digits of the code.");
      otpRef.current?.querySelector<HTMLInputElement>("input")?.focus();
      return;
    }

    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const result = (await response.json()) as {
        next?: string;
        error?: string;
        locked?: boolean;
      };
      if (!response.ok || !result.next) {
        setError(result.error ?? "That code could not be checked. Try again.");
        setLocked(result.locked ?? false);
        if (response.status === 410) setRemaining(0);
        otpRef.current?.querySelector<HTMLInputElement>("input")?.focus();
        return;
      }
      router.push(result.next);
    } catch {
      setError("The mock code could not be checked. Try again.");
      otpRef.current?.querySelector<HTMLInputElement>("input")?.focus();
    } finally {
      setLoading(false);
    }
  }

  async function resend() {
    setError("");
    setResending(true);
    try {
      const response = await fetch("/api/auth/resend", { method: "POST" });
      const result = (await response.json()) as { expiresAt?: number; error?: string };
      if (!response.ok || !result.expiresAt) {
        setError(result.error ?? "A new code could not be requested.");
        setLocked(response.status === 429);
        return;
      }
      setCode("");
      setOtpKey((current) => current + 1);
      setExpiresAt(result.expiresAt);
      otpRef.current?.querySelector<HTMLInputElement>("input")?.focus();
    } catch {
      setError("A new code could not be requested. Try again.");
    } finally {
      setResending(false);
    }
  }

  return (
    <form className="auth-form" onSubmit={submit} noValidate>
      <div ref={otpRef}>
        <OtpInput
          key={otpKey}
          label="Six-digit code"
          error={error}
          loading={loading || locked}
          onValueChange={setCode}
        />
      </div>
      {process.env.NODE_ENV === "development" && (
        <p className="auth-dev-hint">Development code: <strong>{MOCK_CODE}</strong></p>
      )}
      <p className="auth-countdown" aria-live="polite">
        {remaining > 0 ? `Code expires in 0:${String(remaining).padStart(2, "0")}` : "This code has expired. Request a new one."}
      </p>
      {locked && <p className="auth-form-error" role="alert">Too many incorrect codes. Start again to continue.</p>}
      <Button type="submit" loading={loading} disabled={locked || remaining === 0} className="auth-submit">
        Verify code
      </Button>
      <Button type="button" variant="secondary" loading={resending} disabled={locked || remaining > 0} onClick={resend} className="auth-submit">
        Resend code
      </Button>
      <p className="auth-hint">This is a mock {flow === "sign-up" ? "sign-up" : "sign-in"} check. No SMS is sent.</p>
    </form>
  );
}
