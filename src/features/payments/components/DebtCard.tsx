import { Link } from 'react-router-dom'
import Card from '@/components/ui/Card'
import AmountDisplay from '@/components/ui/AmountDisplay'
import { ChevronRight } from 'lucide-react'
import type { CustomerWithStats } from '@/types/customer.types'

interface DebtCardProps {
  customer: CustomerWithStats
}

export default function DebtCard({ customer }: DebtCardProps) {
  return (
    <Link to={`/payments/${customer.id}/pay`} className="block no-underline outline-none">
      <Card className="hover:bg-zinc-50 flex items-center justify-between p-4">
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-bold text-zinc-900 truncate max-w-[200px]">
            {customer.name}
          </h3>
          <p className="text-xs text-zinc-500">
            {customer.totalTransactions} transaksi
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end">
            <span className="text-[0.65rem] font-bold tracking-wider text-red-500 uppercase mb-0.5">
              Sisa Piutang
            </span>
            <AmountDisplay amount={customer.totalDebt} size="md" className="text-red-600" />
          </div>
          <ChevronRight size={18} className="text-zinc-300" />
        </div>
      </Card>
    </Link>
  )
}
