import Card from '@/components/ui/Card'
import AmountDisplay from '@/components/ui/AmountDisplay'
import { Calendar } from 'lucide-react'
import type { PeriodReport } from '@/features/reports/services/reportService'

interface SalesSummaryProps {
  report: PeriodReport
  isPrivate?: boolean
}

export default function SalesSummary({ report, isPrivate = false }: SalesSummaryProps) {
  return (
    <Card className="flex flex-col gap-4 bg-gradient-to-br from-zinc-900 to-zinc-800 text-white border-0 shadow-lg relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 p-8 opacity-5">
        <Calendar size={120} />
      </div>

      <div className="relative z-10 flex flex-col gap-1">
        <h2 className="text-sm font-medium text-zinc-400">Penjualan Hari Ini</h2>
        <AmountDisplay 
          amount={report.totalSales} 
          size="xl" 
          className="text-white"
          isPrivate={isPrivate}
        />
      </div>

      <div className="relative z-10 grid grid-cols-2 gap-4 pt-4 border-t border-white/10 mt-2">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-zinc-400">Telur Terjual</span>
          <span className="text-sm font-semibold">{report.totalEggs} butir</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-xs text-zinc-400">Est. Profit</span>
          <span className={`text-sm font-semibold ${!isPrivate && report.totalProfit >= 0 ? 'text-green-400' : (!isPrivate ? 'text-red-400' : 'text-zinc-300')}`}>
            {isPrivate ? '•••••••' : (
              <>
                {report.totalProfit >= 0 ? '+' : '-'}
                Rp {Math.abs(report.totalProfit).toLocaleString('id-ID')}
              </>
            )}
          </span>
        </div>
      </div>
    </Card>
  )
}
