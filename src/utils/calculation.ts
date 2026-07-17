import type { Settings } from '@/types/settings.types'

/**
 * Calculate total price for a transaction.
 * total = quantity × price_per_egg
 */
export function calcTotalPrice(quantity: number, pricePerEgg: number): number {
  return quantity * pricePerEgg
}

/**
 * Calculate per-transaction profit margin.
 * margin = (price_per_egg − egg_cost) × quantity
 */
export function calcTransactionMargin(
  quantity: number,
  pricePerEgg: number,
  eggCost: number
): number {
  return (pricePerEgg - eggCost) * quantity
}

/**
 * Calculate daily overhead costs from settings.
 * overhead = gas_cost + packaging_cost + other_cost
 */
export function calcDailyOverhead(settings: Pick<Settings, 'gas_cost' | 'packaging_cost' | 'other_cost'>): number {
  return settings.gas_cost + settings.packaging_cost + settings.other_cost
}

/**
 * Calculate period profit.
 * profit = Σ(transaction margins) − (daily overhead × active selling days)
 */
export function calcPeriodProfit(
  totalMargin: number,
  dailyOverhead: number,
  activeDays: number
): number {
  return totalMargin - dailyOverhead * activeDays
}

/**
 * Calculate remaining balance for a transaction.
 * remaining = total_price − sum of paid amounts
 */
export function calcRemainingBalance(totalPrice: number, totalPaid: number): number {
  return Math.max(0, totalPrice - totalPaid)
}
