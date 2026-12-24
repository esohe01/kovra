"use client";

import {
  useRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent,
} from "react";

type OtpInputProps = {
  label: string;
  disabled?: boolean;
  loading?: boolean;
  error?: string;
  onComplete?: (code: string) => void;
  onValueChange?: (code: string) => void;
};

export function OtpInput({
  label,
  disabled,
  loading,
  error,
  onComplete,
  onValueChange,
}: OtpInputProps) {
  const [digits, setDigits] = useState<string[]>(Array(6).fill(""));
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  function fill(text: string, start: number) {
    const incoming = text.replace(/\D/g, "").slice(0, 6 - start);
    if (!incoming) return;
    const next = [...digits];
    for (let i = 0; i < incoming.length; i++) next[start + i] = incoming[i];
    setDigits(next);
    onValueChange?.(next.join(""));
    refs.current[Math.min(start + incoming.length, 5)]?.focus();
    if (next.every(Boolean)) onComplete?.(next.join(""));
  }

  function handleKey(event: KeyboardEvent<HTMLInputElement>, index: number) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      refs.current[
        Math.max(0, Math.min(5, index + (event.key === "ArrowLeft" ? -1 : 1)))
      ]?.focus();
    }
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      event.preventDefault();
      const next = [...digits];
      next[index - 1] = "";
      setDigits(next);
      onValueChange?.(next.join(""));
      refs.current[index - 1]?.focus();
    }
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>, index: number) {
    event.preventDefault();
    const text = event.clipboardData.getData("text");
    fill(text, text.replace(/\D/g, "").length >= 6 ? 0 : index);
  }

  return (
    <fieldset
      className="ui-otp"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      <legend>{label}</legend>
      <div className="ui-otp-row">
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(element) => {
              refs.current[index] = element;
            }}
            className="ui-input ui-control"
            aria-label={"Digit " + (index + 1)}
            aria-invalid={error ? true : undefined}
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={index === 0 ? 6 : 1}
            value={digit}
            onFocus={(event) => event.currentTarget.select()}
            onChange={(event) => {
              const value = event.currentTarget.value;
              if (value) fill(value, value.length >= 6 ? 0 : index);
                else {
                  const next = digits.map((item, i) =>
                    i === index ? "" : item,
                  );
                  setDigits(next);
                  onValueChange?.(next.join(""));
                }
            }}
            onKeyDown={(event) => handleKey(event, index)}
            onPaste={(event) => handlePaste(event, index)}
          />
        ))}
      </div>
      {error && <span className="ui-error">{error}</span>}
    </fieldset>
  );
}
