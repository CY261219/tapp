import { useLiveQuery } from 'dexie-react-hooks'
import { reportService } from '@/features/reports/services/reportService'
import { db } from '@/database/db'
import dayjs from 'dayjs'

export function useDashboard() {
  // We use db.transactions and db.payment_details as dependencies
  // so the query reruns whenever any transaction or payment happens
  const stats = useLiveQuery(
    () => reportService.getAllTimeTotals(),
    [db.transactions, db.payment_details],
    null
  )

  // Also fetch today's sales specifically to show some immediate activity
  const todayStats = useLiveQuery(
    () => reportService.getDailyReport(dayjs().format('YYYY-MM-DD')),
    [db.transactions, db.payment_details],
    null
  )

  return {
    stats,
    todayStats,
    isLoading: stats === null || todayStats === null,
  }
}
