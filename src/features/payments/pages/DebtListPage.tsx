import { useLiveQuery } from 'dexie-react-hooks'
import PageHeader from '@/components/layout/PageHeader'
import DebtCard from '../components/DebtCard'
import EmptyState from '@/components/ui/EmptyState'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import { CheckCircle2 } from 'lucide-react'
import { paymentService } from '../services/paymentService'
import { db } from '@/database/db'

export default function DebtListPage() {
  // Listen to both transactions and payments to live-update the debt list
  const customersWithDebt = useLiveQuery(
    () => paymentService.getDebtList(),
    [db.transactions, db.payments, db.payment_details],
    undefined
  )

  return (
    <div className="flex flex-col min-h-full bg-canvas">
      <PageHeader title="Daftar Piutang" />

      <div className="flex flex-col gap-3 p-4">
        {customersWithDebt === undefined ? (
          <LoadingSpinner fullPage />
        ) : customersWithDebt.length === 0 ? (
          <EmptyState
            icon={CheckCircle2}
            title="Tidak ada piutang"
            description="Semua pelanggan telah melunasi pembayaran mereka."
          />
        ) : (
          customersWithDebt.map((customer) => (
            <DebtCard key={customer.id} customer={customer} />
          ))
        )}
      </div>
    </div>
  )
}
