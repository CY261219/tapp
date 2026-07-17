import { Link } from 'react-router-dom'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import AmountDisplay from '@/components/ui/AmountDisplay'
import { formatDateShort } from '@/utils/date'
import type { TransactionWithCustomer } from '@/types/transaction.types'

interface TransactionCardProps {
  transaction: TransactionWithCustomer
}

export default function TransactionCard({ transaction }: TransactionCardProps) {
  return (
    <Link to={`/transactions/${transaction.id}/edit`} className="block no-underline outline-none">
      <Card className="hover:bg-zinc-50 flex flex-col gap-3">
        {/* Header: Date and Status */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-zinc-500 font-medium">
            {formatDateShort(transaction.purchase_date)}
          </span>
          <Badge status={transaction.payment_status} />
        </div>

        {/* Body: Customer Name and Total */}
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-1">
            <h3 className="text-sm font-bold text-zinc-900 truncate max-w-[150px]">
              {transaction.customer_name}
            </h3>
            <p className="text-xs text-zinc-500">
              {transaction.quantity} butir @ {transaction.price_per_egg}
            </p>
          </div>
          
          <AmountDisplay amount={transaction.total_price} size="md" />
        </div>
      </Card>
    </Link>
  )
}
