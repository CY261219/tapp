import { motion } from 'framer-motion'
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

  return (
    <div className="flex flex-col min-h-full bg-canvas relative pb-20">
      <PageHeader title="Daftar Transaksi" />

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

      {/* Floating Action Button */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        type="button"
        onClick={handleAdd}
        className="fixed right-4 bottom-[calc(5rem+env(safe-area-inset-bottom,0px))] flex items-center justify-center w-14 h-14 bg-zinc-900 text-white rounded-full shadow-lg hover:bg-zinc-800 transition-colors z-40"
        aria-label="Tambah Transaksi"
      >
        <Plus size={28} strokeWidth={2.5} />
      </motion.button>
    </div>
  )
}
