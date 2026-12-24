const localPhonePattern = /^[789]\d{9}$/;

export function normalizeNigerianPhone(input: string): string | null {
  const compact = input.trim().replace(/[\s()-]/g, "");
  let local = compact;

  if (compact.startsWith("+234")) local = compact.slice(4);
  else if (compact.startsWith("234")) local = compact.slice(3);
  if (local.startsWith("0")) local = local.slice(1);

  if (!localPhonePattern.test(local)) return null;
  return "+234" + local;
}

export function isValidNigerianPhone(input: string): boolean {
  return normalizeNigerianPhone(input) !== null;
}
