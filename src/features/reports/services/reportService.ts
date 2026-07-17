import { transactionRepository } from '@/database/repositories/transactionRepository'
import { settingsRepository } from '@/database/repositories/settingsRepository'
import { calcTransactionMargin, calcDailyOverhead, calcPeriodProfit } from '@/utils/calculation'
import { today, startOfWeek, startOfMonth } from '@/utils/date'
import dayjs from 'dayjs'
import type { Transaction } from '@/types/transaction.types'

export interface PeriodReport {
  startDate: string
  endDate: string
  transactions: Transaction[]
  totalSales: number        // Sum of total_price for all transactions in period
  totalEggs: number         // Sum of quantity
  totalMargin: number       // Sum of (price_per_egg - egg_cost) × quantity
  dailyOverhead: number     // gas + packaging + other per day
  activeDays: number        // Number of distinct selling dates
  totalProfit: number       // totalMargin - (dailyOverhead × activeDays)
  paidSales: number         // Sales where payment_status = 'paid'
  unpaidSales: number       // Remaining receivables
}

export const reportService = {
  /** Daily report — transactions for a single date */
  async getDailyReport(date: string): Promise<PeriodReport> {
    return reportService.getReport(date, date)
  },

  /** Weekly report — from start of current week to today */
  async getWeeklyReport(): Promise<PeriodReport> {
    return reportService.getReport(startOfWeek(), today())
  },

  /** Monthly report — from start of current month to today */
  async getMonthlyReport(): Promise<PeriodReport> {
    return reportService.getReport(startOfMonth(), today())
  },

  /** Custom date range report */
  async getCustomReport(startDate: string, endDate: string): Promise<PeriodReport> {
    return reportService.getReport(startDate, endDate)
  },

  /**
   * Core aggregation — compute all report metrics for any date range.
   * - totalMargin = Σ (price_per_egg - egg_cost) × quantity
   * - dailyOverhead = gas + packaging + other (per day)
   * - activeDays = distinct selling dates in range
   * - totalProfit = totalMargin - (dailyOverhead × activeDays)
   */
  async getReport(startDate: string, endDate: string): Promise<PeriodReport> {
    const [transactions, settings, activeDays] = await Promise.all([
      transactionRepository.getByDateRange(startDate, endDate),
      settingsRepository.get(),
      transactionRepository.countActiveDays(startDate, endDate),
    ])

    const dailyOverhead = calcDailyOverhead(settings)

    let totalSales = 0
    let totalEggs = 0
    let totalMargin = 0
    let paidSales = 0
    let unpaidSales = 0

    for (const tx of transactions) {
      totalSales += tx.total_price
      totalEggs += tx.quantity
      totalMargin += calcTransactionMargin(tx.quantity, tx.price_per_egg, settings.egg_cost)

      if (tx.payment_status === 'paid') {
        paidSales += tx.total_price
      } else {
        unpaidSales += tx.total_price
      }
    }

    const totalProfit = calcPeriodProfit(totalMargin, dailyOverhead, activeDays)

    return {
      startDate,
      endDate,
      transactions,
      totalSales,
      totalEggs,
      totalMargin,
      dailyOverhead,
      activeDays,
      totalProfit,
      paidSales,
      unpaidSales,
    }
  },

  /** Get all-time totals for the dashboard */
  async getAllTimeTotals(): Promise<{
    totalRevenue: number
    totalEggs: number
    totalReceivables: number
    totalProfit: number
  }> {
    // Use very wide date range to capture all records
    const report = await reportService.getReport('2000-01-01', dayjs().format('YYYY-MM-DD'))
    return {
      totalRevenue: report.totalSales,
      totalEggs: report.totalEggs,
      totalReceivables: report.unpaidSales,
      totalProfit: report.totalProfit,
    }
  },
}
