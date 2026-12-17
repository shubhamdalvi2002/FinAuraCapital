export function formatCurrency(value: number): string {
  if (!Number.isFinite(value) || value === 0) return '₹0';
  const sign = value < 0 ? '-' : '';
  const abs = Math.abs(value);

  if (abs >= 10000000) return `${sign}₹${(abs / 10000000).toFixed(2)} Cr`;
  if (abs >= 100000) return `${sign}₹${(abs / 100000).toFixed(2)} L`;
  return `${sign}₹${Math.round(abs).toLocaleString('en-IN')}`;
}

export function formatCurrencyShort(value: number): string {
  if (!Number.isFinite(value) || value === 0) return '0';
  const sign = value < 0 ? '-' : '';
  const abs = Math.abs(value);

  if (abs >= 10000000) return `${sign}${(abs / 10000000).toFixed(1)}Cr`;
  if (abs >= 100000) return `${sign}${(abs / 100000).toFixed(1)}L`;
  if (abs >= 1000) return `${sign}${(abs / 1000).toFixed(0)}K`;
  return `${sign}${Math.round(abs)}`;
}

/**
 * Formats exact INR amounts with 2 decimal places (en-IN grouping) and never
 * abbreviates amounts into Lakhs (L) or Crores (Cr). Used across GST UI,
 * summary sheets, and PDF exports.
 */
export function formatExactInr(value: number, prefix = '₹'): string {
  if (!Number.isFinite(value) || Math.abs(value) < 0.005) {
    return `${prefix}0.00`;
  }
  const sign = value < 0 ? '-' : '';
  const absRounded = Math.round(Math.abs(value) * 100) / 100;
  const formatted = absRounded.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${sign}${prefix}${formatted}`;
}

