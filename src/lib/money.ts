import { brand } from "../config/brand";

/** Format an integer number of cents without converting money through floats. */
export function formatMoney(
  minorUnits: number | bigint,
  currency: string = brand.currency,
): string {
  if (typeof minorUnits === "number" && !Number.isSafeInteger(minorUnits)) {
    throw new RangeError("Money must be a safe integer or bigint.");
  }

  const amount = BigInt(minorUnits);
  const negative = amount < 0n;
  const absolute = negative ? -amount : amount;
  const whole = absolute / 100n;
  const fraction = (absolute % 100n).toString().padStart(2, "0");

  const currencyFormatter = new Intl.NumberFormat(brand.locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const template = currencyFormatter.formatToParts(
    negative ? -(whole || 1n) : whole,
  );
  const numberParts = new Intl.NumberFormat(brand.locale, {
    useGrouping: true,
    maximumFractionDigits: 0,
  })
    .formatToParts(whole)
    .filter((part) => part.type === "integer" || part.type === "group");
  const integerStart = template.findIndex((part) => part.type === "integer");
  const decimalIndex = template.findIndex((part) => part.type === "decimal");
  const fractionIndex = template.findIndex((part) => part.type === "fraction");

  if (integerStart < 0 || decimalIndex < 0 || fractionIndex < 0) {
    throw new RangeError("Currency formatting is not supported for this locale.");
  }

  const parts = [
    ...template.slice(0, integerStart),
    ...numberParts,
    template[decimalIndex],
    { type: "fraction", value: fraction },
    ...template.slice(fractionIndex + 1),
  ];
  return parts.map((part) => part.value).join("");
}
