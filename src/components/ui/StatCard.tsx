import type { LucideIcon } from 'lucide-react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { formatIDR } from '@/utils/currency'

interface StatCardProps {
  title: string
  value: number | string
  icon?: LucideIcon
  isCurrency?: boolean
  suffix?: string
  trend?: 'up' | 'down'
  className?: string
  isPrivate?: boolean
}

export default function StatCard({ title, value, icon: Icon, isCurrency, suffix, trend, className = '', isPrivate = false }: StatCardProps) {
  const displayValue = isCurrency && typeof value === 'number' ? formatIDR(Math.abs(value)) : value
  
  return (
    <div className={`bg-white rounded-2xl border border-zinc-100 shadow-sm p-4 flex flex-col gap-2 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-zinc-500 leading-none">{title}</span>
        {Icon && (
          <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-zinc-50">
            <Icon size={16} className="text-zinc-400" aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="flex items-center gap-1.5 mt-1">
        {trend === 'up' && <TrendingUp size={16} className="text-green-500" />}
        {trend === 'down' && <TrendingDown size={16} className="text-red-500" />}
        <p className="text-xl font-bold leading-tight text-zinc-900">
          {isPrivate && isCurrency ? '•••••••' : (
            <>
              {isCurrency && typeof value === 'number' && value < 0 ? '-' : ''}
              {displayValue}{suffix || ''}
            </>
          )}
        </p>
      </div>
    </div>
  )
}
