import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import type { ReportPeriod } from '../hooks/useReports'

interface ReportFilterProps {
  period: ReportPeriod
  setPeriod: (p: ReportPeriod) => void
  currentDate: string
  setCurrentDate: (d: string) => void
  customStart: string
  setCustomStart: (d: string) => void
  customEnd: string
  setCustomEnd: (d: string) => void
}

export default function ReportFilter({
  period,
  setPeriod,
  currentDate,
  setCurrentDate,
  customStart,
  setCustomStart,
  customEnd,
  setCustomEnd,
}: ReportFilterProps) {
  return (
    <div className="flex flex-col gap-3 p-4 bg-white border-b border-zinc-200 sticky top-0 z-10">
      <Select
        value={period}
        onChange={(e) => setPeriod(e.target.value as ReportPeriod)}
        options={[
          { value: 'daily', label: 'Harian' },
          { value: 'weekly', label: 'Minggu Ini' },
          { value: 'monthly', label: 'Bulan Ini' },
          { value: 'custom', label: 'Kustom Tanggal' },
        ]}
      />

      {period === 'daily' && (
        <Input
          type="date"
          value={currentDate}
          onChange={(e) => setCurrentDate(e.target.value)}
        />
      )}

      {period === 'custom' && (
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <Input
              type="date"
              value={customStart}
              onChange={(e) => setCustomStart(e.target.value)}
            />
          </div>
          <span className="text-zinc-400 text-sm">-</span>
          <div className="flex-1">
            <Input
              type="date"
              value={customEnd}
              onChange={(e) => setCustomEnd(e.target.value)}
            />
          </div>
        </div>
      )}
    </div>
  )
}
