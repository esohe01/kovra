/** Format an exact integer number of kobo without floating-point arithmetic. */
export function formatNaira(kobo: number | bigint): string {
  if (typeof kobo === "number" && !Number.isSafeInteger(kobo)) {
    throw new RangeError("Kobo must be a safe integer or bigint.");
  }

  const amount = BigInt(kobo);
  const negative = amount < 0n;
  const absolute = negative ? -amount : amount;
  const naira = (absolute / 100n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const remainder = (absolute % 100n).toString().padStart(2, "0");

  return (negative ? "-" : "") + "₦" + naira + "." + remainder;
}
