import { Link } from 'react-router-dom'
import Card from '@/components/ui/Card'
import AmountDisplay from '@/components/ui/AmountDisplay'
import { ChevronRight, User } from 'lucide-react'
import type { CustomerWithStats } from '@/types/customer.types'

interface CustomerCardProps {
  customer: CustomerWithStats
}

export default function CustomerCard({ customer }: CustomerCardProps) {
  return (
    <Link to={`/customers/${customer.id}`} className="block no-underline outline-none">
      <Card className="hover:bg-zinc-50 flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-zinc-100 text-zinc-400">
            <User size={20} />
          </div>
          <div className="flex flex-col gap-0.5">
            <h3 className="text-sm font-bold text-zinc-900 truncate max-w-[150px]">
              {customer.name}
            </h3>
            <p className="text-[0.65rem] text-zinc-500">
              {customer.totalTransactions} Trx • {customer.totalEggs} butir
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end">
            <span className="text-[0.6rem] font-bold tracking-wider text-zinc-400 uppercase mb-0.5">
              Piutang
            </span>
            <AmountDisplay 
              amount={customer.totalDebt} 
              size="sm" 
              className={customer.totalDebt > 0 ? 'text-red-600 font-bold' : 'text-zinc-400'} 
            />
          </div>
          <ChevronRight size={18} className="text-zinc-300" />
        </div>
      </Card>
    </Link>
  )
}
