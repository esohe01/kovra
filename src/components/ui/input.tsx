"use client";

import { useId, type InputHTMLAttributes } from "react";

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  label: string;
  error?: string;
  loading?: boolean;
};

export function Input({
  label,
  error,
  loading = false,
  disabled,
  id,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <div className="ui-field">
      <label htmlFor={inputId}>{label}</label>
      <input
        {...props}
        id={inputId}
        className="ui-input ui-control"
        disabled={disabled || loading}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? inputId + "-error" : undefined}
        aria-busy={loading || undefined}
      />
      {error && (
        <span className="ui-error" id={inputId + "-error"}>
          {error}
        </span>
      )}
    </div>
  );
}
