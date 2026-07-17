import { useLiveQuery } from 'dexie-react-hooks'
import { useNavigate } from 'react-router-dom'
import { Plus, ArrowLeftRight } from 'lucide-react'
import PageHeader from '@/components/layout/PageHeader'
import TransactionCard from '../components/TransactionCard'
import EmptyState from '@/components/ui/EmptyState'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import { transactionService } from '../services/transactionService'
import { customerService } from '@/features/customers/services/customerService'
import type { TransactionWithCustomer } from '@/types/transaction.types'

export default function TransactionListPage() {
  const navigate = useNavigate()

  const transactions = useLiveQuery(async () => {
    const txs = await transactionService.getAll()
    const customers = await customerService.getAll()
    const customerMap = new Map(customers.map(c => [c.id, c.name]))
    
    return txs.map(tx => ({
      ...tx,
      customer_name: customerMap.get(tx.customer_id) || 'Unknown',
    })) as TransactionWithCustomer[]
  }, [], undefined)

  const handleAdd = () => navigate('/transactions/add')

  const actionButton = (
    <button
      type="button"
      onClick={handleAdd}
      aria-label="Tambah Transaksi"
      className="flex items-center justify-center w-11 h-11 rounded-full text-zinc-900 hover:bg-zinc-100 active:bg-zinc-200 transition-colors"
    >
      <Plus size={24} strokeWidth={2.5} />
    </button>
  )

  return (
    <div className="flex flex-col min-h-full bg-canvas">
      <PageHeader title="Daftar Transaksi" action={actionButton} />

      <div className="flex flex-col gap-3 p-4">
        {transactions === undefined ? (
          <LoadingSpinner fullPage />
        ) : transactions.length === 0 ? (
          <EmptyState
            icon={ArrowLeftRight}
            title="Belum ada transaksi"
            description="Mulai catat penjualan telur pertamamu hari ini."
          />
        ) : (
          transactions.map((tx) => (
            <TransactionCard key={tx.id} transaction={tx} />
          ))
        )}
      </div>
    </div>
  )
}
