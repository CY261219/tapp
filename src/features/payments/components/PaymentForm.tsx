import { useState, useMemo } from 'react'
import Button from '@/components/ui/Button'
import AmountDisplay from '@/components/ui/AmountDisplay'
import TransactionDebtItem from './TransactionDebtItem'
import type { DebtTransaction } from '@/types/payment.types'
import type { PaymentSelection } from '../services/paymentService'

interface PaymentFormProps {
  debts: DebtTransaction[]
  onSubmit: (selections: PaymentSelection[]) => Promise<void>
  isSaving: boolean
}

export default function PaymentForm({ debts, onSubmit, isSaving }: PaymentFormProps) {
  // Map of transaction_id -> payment amount
  const [selections, setSelections] = useState<Record<string, number>>({})

  // Compute total selected to pay
  const totalPayment = useMemo(() => {
    return Object.values(selections).reduce((sum, amount) => sum + amount, 0)
  }, [selections])

  const handleToggle = (txId: string, remainingBalance: number) => {
    setSelections((prev) => {
      const next = { ...prev }
      if (next[txId] !== undefined) {
        delete next[txId] // Unselect
      } else {
        next[txId] = remainingBalance // Select with full remaining amount by default
      }
      return next
    })
  }

  const handleChangeAmount = (txId: string, amount: number) => {
    setSelections((prev) => ({
      ...prev,
      [txId]: amount,
    }))
  }

  const handlePayAll = () => {
    const all: Record<string, number> = {}
    debts.forEach((d) => {
      all[d.transaction_id] = d.remaining_balance
    })
    setSelections(all)
  }

  const handleClear = () => setSelections({})

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Filter out 0 or invalid amounts, clamp to max remaining just in case
    const validSelections: PaymentSelection[] = []
    
    for (const [txId, amount] of Object.entries(selections)) {
      if (amount <= 0) continue
      const debt = debts.find((d) => d.transaction_id === txId)
      if (!debt) continue
      
      const clampedAmount = Math.min(amount, debt.remaining_balance)
      validSelections.push({ transactionId: txId, amount: clampedAmount })
    }

    if (validSelections.length === 0) return

    await onSubmit(validSelections)
  }

  const hasSelections = Object.keys(selections).length > 0
  const isAllSelected = Object.keys(selections).length === debts.length

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full relative">
      
      {/* Header Actions */}
      <div className="flex items-center justify-between px-4 py-4 sticky top-0 bg-canvas z-10">
        <h2 className="text-sm font-bold text-zinc-900">
          Pilih Transaksi ({debts.length})
        </h2>
        
        {isAllSelected ? (
          <button
            type="button"
            onClick={handleClear}
            className="text-xs font-semibold text-zinc-500 hover:text-zinc-700 transition-colors"
          >
            Batal Semua
          </button>
        ) : (
          <button
            type="button"
            onClick={handlePayAll}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors bg-blue-50 px-3 py-1.5 rounded-full"
          >
            Pilih Semua
          </button>
        )}
      </div>

      {/* List */}
      <div className="flex flex-col gap-3 px-4 pb-4">
        {debts.map((debt) => (
          <TransactionDebtItem
            key={debt.transaction_id}
            transaction={debt}
            isSelected={selections[debt.transaction_id] !== undefined}
            payAmount={selections[debt.transaction_id] || 0}
            onToggle={() => handleToggle(debt.transaction_id, debt.remaining_balance)}
            onChangeAmount={(amount) => handleChangeAmount(debt.transaction_id, amount)}
          />
        ))}
      </div>

      {/* Floating Action Area */}
      <div className="sticky bottom-0 mt-4 bg-white border-t border-zinc-200 px-4 py-4 pb-safe flex flex-col gap-3 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)] z-40">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-zinc-500">Total Pembayaran</span>
          <AmountDisplay amount={totalPayment} size="lg" className="text-blue-600 font-bold" />
        </div>
        
        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          disabled={!hasSelections || totalPayment <= 0}
          loading={isSaving}
        >
          Konfirmasi Pembayaran
        </Button>
      </div>
    </form>
  )
}
