import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import PageHeader from '@/components/layout/PageHeader'
import StatCard from '@/components/ui/StatCard'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import ConfirmDialog from '@/components/ui/ConfirmDialog'
import TransactionCard from '@/features/transactions/components/TransactionCard'
import { customerService } from '../services/customerService'
import { transactionRepository } from '@/database/repositories/transactionRepository'
import { useConfirm } from '@/hooks/useConfirm'
import type { CustomerWithStats } from '@/types/customer.types'
import type { TransactionWithCustomer } from '@/types/transaction.types'

export default function CustomerDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  
  const [customer, setCustomer] = useState<CustomerWithStats | null>(null)
  const [transactions, setTransactions] = useState<TransactionWithCustomer[]>([])
  
  const confirm = useConfirm()

  useEffect(() => {
    async function loadData() {
      if (!id) return navigate('/customers', { replace: true })
      
      const [custData, txs] = await Promise.all([
        customerService.getCustomerWithStats(id),
        transactionRepository.getByCustomer(id)
      ])
      
      if (!custData) return navigate('/customers', { replace: true })
      
      setCustomer(custData)
      setTransactions(
        txs.map(t => ({ ...t, customer_name: custData.name }))
      )
    }
    loadData()
  }, [id, navigate])

  const handleDelete = async () => {
    if (!id) return
    await customerService.deleteCustomer(id)
    navigate('/customers', { replace: true })
  }

  const actionButton = (
    <button
      type="button"
      onClick={confirm.open}
      aria-label="Hapus pelanggan"
      className="flex items-center justify-center w-11 h-11 rounded-full text-red-500 hover:bg-red-50 active:bg-red-100 transition-colors"
    >
      <Trash2 size={20} strokeWidth={2} />
    </button>
  )

  if (!customer) {
    return (
      <div className="flex flex-col min-h-full bg-canvas">
        <PageHeader title="Detail Pelanggan" showBack />
        <LoadingSpinner fullPage />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-full bg-canvas pb-8">
      <PageHeader title={customer.name} showBack action={actionButton} />
      
      <div className="p-4 flex flex-col gap-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            title="Total Piutang"
            value={customer.totalDebt}
            isCurrency
            trend="down"
            className={customer.totalDebt > 0 ? 'bg-red-50 border-red-100 text-red-900' : ''}
          />
          <StatCard
            title="Total Telur"
            value={customer.totalEggs}
            suffix=" butir"
          />
        </div>

        {/* Transaction History */}
        <section aria-labelledby="section-history" className="flex flex-col gap-3">
          <h3 id="section-history" className="text-sm font-bold text-zinc-900">
            Riwayat Transaksi
          </h3>
          
          <div className="flex flex-col gap-3">
            {transactions.length === 0 ? (
              <p className="text-sm text-zinc-500 text-center py-4">Belum ada transaksi.</p>
            ) : (
              transactions.map(tx => (
                <TransactionCard key={tx.id} transaction={tx} />
              ))
            )}
          </div>
        </section>
      </div>

      <ConfirmDialog
        {...confirm.getConfirmProps(handleDelete)}
        title="Hapus Pelanggan?"
        message="Semua data transaksi dan pembayaran untuk pelanggan ini akan dihapus permanen. Aksi ini tidak dapat dibatalkan."
        confirmLabel="Ya, hapus"
      />
    </div>
  )
}
