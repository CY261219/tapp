import { Check } from 'lucide-react'
import { formatDateShort } from '@/utils/date'
import AmountDisplay from '@/components/ui/AmountDisplay'
import type { DebtTransaction } from '@/types/payment.types'

interface TransactionDebtItemProps {
  transaction: DebtTransaction
  isSelected: boolean
  payAmount: number
  onToggle: () => void
  onChangeAmount: (amount: number) => void
}

export default function TransactionDebtItem({
  transaction,
  isSelected,
  payAmount,
  onToggle,
  onChangeAmount,
}: TransactionDebtItemProps) {
  // We use a local string state for the input to allow empty string while typing
  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    let val = Number(e.target.value.replace(/\D/g, ''))
    if (val > transaction.remaining_balance) {
      val = transaction.remaining_balance
    }
    onChangeAmount(val)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value.replace(/\D/g, ''))
    onChangeAmount(val) // Send raw number, we'll clamp on blur or submit
  }

  return (
    <div
      className={[
        'flex flex-col gap-3 p-4 rounded-xl border transition-all duration-200',
        isSelected
          ? 'bg-blue-50/50 border-blue-200 shadow-sm'
          : 'bg-white border-zinc-200 hover:border-zinc-300 cursor-pointer',
      ].join(' ')}
      onClick={() => !isSelected && onToggle()}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          {/* Checkbox */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onToggle()
            }}
            className={[
              'shrink-0 flex items-center justify-center w-6 h-6 rounded-md border mt-0.5 transition-colors',
              isSelected
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'bg-white border-zinc-300 text-transparent',
            ].join(' ')}
          >
            <Check size={14} strokeWidth={3} />
          </button>

          <div className="flex flex-col gap-1">
            <span className="text-sm font-bold text-zinc-900">
              {formatDateShort(transaction.purchase_date)}
            </span>
            <span className="text-xs text-zinc-500">
              {transaction.quantity} butir @ {transaction.price_per_egg}
            </span>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-[0.65rem] font-medium text-zinc-400 bg-zinc-100 px-1.5 py-0.5 rounded">
                Sisa:
              </span>
              <AmountDisplay amount={transaction.remaining_balance} size="sm" className="text-red-600 font-bold" />
            </div>
          </div>
        </div>
      </div>

      {/* Expanded Payment Input */}
      {isSelected && (
        <div 
          className="pl-9 pt-3 border-t border-blue-100/50 mt-1"
          onClick={(e) => e.stopPropagation()}
        >
          <label className="text-xs font-semibold text-blue-900 mb-1.5 block">
            Nominal Dibayar (Rp)
          </label>
          <input
            type="number"
            inputMode="numeric"
            value={payAmount || ''}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            className="w-full h-10 px-3 rounded-lg border border-blue-200 bg-white text-sm font-bold text-zinc-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="0"
          />
          {payAmount > transaction.remaining_balance && (
            <p className="text-[0.7rem] text-red-500 mt-1">
              Maksimal Rp {transaction.remaining_balance.toLocaleString('id-ID')}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
