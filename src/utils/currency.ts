/**
 * Format a number as Indonesian Rupiah currency.
 * e.g. 35000 → "Rp 35.000"
 */
export function formatIDR(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

/**
 * Parse a formatted IDR string back to a number.
 * e.g. "Rp 35.000" → 35000
 */
export function parseIDR(value: string): number {
  return Number(value.replace(/[^\d]/g, ''))
}
