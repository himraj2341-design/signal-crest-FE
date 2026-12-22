/** Shared, framework-free validators. Keep these pure so the backend can reuse them. */

export const digitsOnly = (value: string) => value.replace(/\D/g, "");

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

/** NANP: 10 digits (optional leading 1); area code and exchange cannot start with 0 or 1. */
export function isValidUsPhone(value: string): boolean {
  let digits = digitsOnly(value);
  if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(digits);
}

/** Formats up to 10 digits as (555) 555-5555 while typing. */
export function formatUsPhone(value: string): string {
  let digits = digitsOnly(value);
  if (digits.length > 10 && digits.startsWith("1")) digits = digits.slice(1);
  digits = digits.slice(0, 10);
  if (digits.length < 4) return digits;
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

/** Freshway accepts 5-digit ZIP codes only (no ZIP+4). */
export function isValidZip(value: string): boolean {
  return /^\d{5}$/.test(value.trim());
}

/** Rejects structurally impossible SSNs (000/666/9xx area, 00 group, 0000 serial). */
export function isValidSsn(value: string): boolean {
  const d = digitsOnly(value);
  if (!/^\d{9}$/.test(d)) return false;
  const area = d.slice(0, 3);
  if (area === "000" || area === "666" || area.startsWith("9")) return false;
  if (d.slice(3, 5) === "00" || d.slice(5) === "0000") return false;
  return true;
}

/** ABA routing number: 9 digits with a valid 3-7-1 checksum. */
export function isValidRoutingNumber(value: string): boolean {
  const d = digitsOnly(value);
  if (!/^\d{9}$/.test(d)) return false;
  const n = d.split("").map(Number);
  const sum = 3 * (n[0] + n[3] + n[6]) + 7 * (n[1] + n[4] + n[7]) + (n[2] + n[5] + n[8]);
  return sum % 10 === 0;
}

export function isWholeNumber(value: string): boolean {
  return /^\d+$/.test(value.trim());
}

/** Parses "1,250.50" or "1250" into a number; NaN when not numeric. */
export function parseAmount(value: string): number {
  const cleaned = value.replace(/[,$\s]/g, "");
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return Number.NaN;
  return Number(cleaned);
}

/** Local YYYY-MM-DD for "today" — used to compare with <input type="date"> values. */
export function todayIso(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

export function ageOn(dateOfBirth: string, onIso = todayIso()): number {
  const [by, bm, bd] = dateOfBirth.split("-").map(Number);
  const [ty, tm, td] = onIso.split("-").map(Number);
  let age = ty - by;
  if (tm < bm || (tm === bm && td < bd)) age -= 1;
  return age;
}
