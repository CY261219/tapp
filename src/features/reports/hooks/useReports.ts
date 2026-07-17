import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { reportService } from '../services/reportService'
import { db } from '@/database/db'
import dayjs from 'dayjs'

export type ReportPeriod = 'daily' | 'weekly' | 'monthly' | 'custom'

export function useReports() {
  const [period, setPeriod] = useState<ReportPeriod>('daily')
  const [customStart, setCustomStart] = useState(dayjs().subtract(7, 'day').format('YYYY-MM-DD'))
  const [customEnd, setCustomEnd] = useState(dayjs().format('YYYY-MM-DD'))
  
  // Date parameter for daily view
  const [currentDate, setCurrentDate] = useState(dayjs().format('YYYY-MM-DD'))

  const report = useLiveQuery(
    async () => {
      switch (period) {
        case 'daily':
          return reportService.getDailyReport(currentDate)
        case 'weekly':
          return reportService.getWeeklyReport()
        case 'monthly':
          return reportService.getMonthlyReport()
        case 'custom':
          return reportService.getCustomReport(customStart, customEnd)
      }
    },
    [period, currentDate, customStart, customEnd, db.transactions, db.payment_details, db.settings],
    undefined
  )

  return {
    period,
    setPeriod,
    currentDate,
    setCurrentDate,
    customStart,
    setCustomStart,
    customEnd,
    setCustomEnd,
    report,
    isLoading: report === undefined,
  }
}
