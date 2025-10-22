export function formatCurrency(amount: number, currency: string = "NGN"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
}


const DEFAULT_SUFFIXES = ["", "K", "M", "B", "T", "P"]; // thousand, million, billion, trillion, quadrillion

export function AggregatrAmount(
  value: number | null | undefined,
): string {
  if (value === null || value === undefined) return "";
  if (!isFinite(value)) return String(value);

  const decimals = 2 as number;
  const space = true;
  const suffixes = DEFAULT_SUFFIXES;
  const fallbackForSmall = true;
  const locale = "en-US";

  const abs = Math.abs(value);

  // handle small numbers
  if (abs < 1000) {
    if (!fallbackForSmall) {
      // still return raw number but trimmed decimals
      return Number(value.toFixed(decimals)).toString();
    }
    return new Intl.NumberFormat(locale).format(value);
  }

  // determine magnitude
  // each step is 1000 -> index 1 = K, 2 = M, 3 = B, ...
  const idx = Math.floor(Math.log10(abs) / 3);
  const suffix = suffixes[idx] ?? `e${idx * 3}`; // fallback to scientific-ish suffix

  const scaled = value / Math.pow(1000, idx);

  // Avoid showing trailing .0 when not needed:
  const formattedNumber =
    Number.isInteger(scaled) && decimals === 0
      ? String(Math.trunc(scaled))
      : scaled.toFixed(decimals).replace(/\.0+$/, "");

  return `${formattedNumber}${space ? " " : ""}${suffix}`;
}
