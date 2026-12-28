import {
  getCountries,
  getCountryCallingCode,
  parsePhoneNumberFromString,
  type CountryCode,
} from "libphonenumber-js";

export type { CountryCode } from "libphonenumber-js";

export const phoneCountries = getCountries();

export function getCallingCode(country: CountryCode): string {
  return "+" + getCountryCallingCode(country);
}

/** Return a validated international E.164 phone number or null. */
export function normalizePhone(
  input: string,
  country: CountryCode,
): string | null {
  const value = input.trim();
  if (!value) return null;

  const parsed = parsePhoneNumberFromString(value, country);
  return parsed?.isValid() ? parsed.number : null;
}
