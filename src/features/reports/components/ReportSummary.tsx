import Card from '@/components/ui/Card'
import AmountDisplay from '@/components/ui/AmountDisplay'
import type { PeriodReport } from '../services/reportService'

interface ReportSummaryProps {
  report: PeriodReport
}

export default function ReportSummary({ report }: ReportSummaryProps) {
  return (
    <Card className="flex flex-col gap-4 p-4">
      <div className="flex flex-col gap-1 text-center py-2">
        <span className="text-xs font-medium text-zinc-500 uppercase tracking-widest">
          Total Omzet
        </span>
        <AmountDisplay amount={report.totalSales} size="xl" className="justify-center text-zinc-900" />
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-100">
        <div className="flex flex-col gap-1">
          <span className="text-[0.65rem] text-zinc-500 uppercase">Margin Kotor</span>
          <AmountDisplay amount={report.totalMargin} size="sm" className="text-zinc-700" />
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[0.65rem] text-zinc-500 uppercase">
            Operasional ({report.activeDays} Hari)
          </span>
          <AmountDisplay amount={report.dailyOverhead * report.activeDays} size="sm" className="text-red-500" />
        </div>
      </div>

      <div className="flex items-center justify-between p-3 bg-zinc-50 rounded-lg mt-2">
        <span className="text-sm font-bold text-zinc-700">Profit Bersih</span>
        <span className={`text-lg font-bold ${report.totalProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          {report.totalProfit >= 0 ? '+' : '-'}Rp {Math.abs(report.totalProfit).toLocaleString('id-ID')}
        </span>
      </div>
    </Card>
  )
}
