"use client";

import { forwardRef, useId } from "react";
import { Input } from "@/components/ui/input";
import { getCallingCode, phoneCountries, type CountryCode } from "@/lib/phone";

type PhoneInputProps = {
  country: CountryCode;
  onCountryChange: (country: CountryCode) => void;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  loading?: boolean;
};

export const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(
  function PhoneInput(
    { country, onCountryChange, value, onChange, error, loading = false },
    ref,
  ) {
    const countryId = useId();

    return (
      <div className="auth-phone-field">
        <div className="ui-field">
          <label htmlFor={countryId}>Country code</label>
          <select
            id={countryId}
            className="ui-input ui-control auth-country-code"
            autoComplete="tel-country-code"
            value={country}
            disabled={loading}
            onChange={(event) =>
              onCountryChange(event.currentTarget.value as CountryCode)
            }
          >
            {phoneCountries.map((code) => (
              <option key={code} value={code}>
                {code} ({getCallingCode(code)})
              </option>
            ))}
          </select>
        </div>
        <Input
          ref={ref}
          label="Phone number"
          name="phone"
          type="tel"
          placeholder="Phone number"
          autoComplete="tel-national"
          inputMode="tel"
          value={value}
          onChange={(event) => onChange(event.currentTarget.value)}
          error={error}
          loading={loading}
        />
      </div>
    );
  },
);
