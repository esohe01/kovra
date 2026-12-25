import { brand } from "../config/brand";

const dateFormatter = new Intl.DateTimeFormat(brand.locale, {
  timeZone: brand.timeZone,
  day: "numeric",
  month: "short",
  year: "numeric",
});

/** Format a valid date in the configured time zone as day, month, year. */
export function formatDate(date: Date | string | number): string {
  const value = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(value.getTime())) {
    throw new RangeError("Invalid date.");
  }
  const parts = dateFormatter.formatToParts(value);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? "";
  return part("day") + " " + part("month") + " " + part("year");
}
