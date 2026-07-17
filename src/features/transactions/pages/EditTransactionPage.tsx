import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import PageHeader from '@/components/layout/PageHeader'
import TransactionForm from '../components/TransactionForm'
import ConfirmDialog from '@/components/ui/ConfirmDialog'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import { transactionService } from '../services/transactionService'
import { customerService } from '@/features/customers/services/customerService'
import { useConfirm } from '@/hooks/useConfirm'
import type { TransactionFormValues } from '@/types/transaction.types'

export default function EditTransactionPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  
  const [isSaving, setIsSaving] = useState(false)
  const [defaultValues, setDefaultValues] = useState<Partial<TransactionFormValues> | null>(null)
  
  const confirm = useConfirm()

  useEffect(() => {
    async function loadData() {
      if (!id) return navigate('/transactions', { replace: true })
      
      const tx = await transactionService.getById(id)
      if (!tx) return navigate('/transactions', { replace: true })
      
      const customer = await customerService.getAll().then(res => res.find(c => c.id === tx.customer_id))
      
      setDefaultValues({
        customer_id: tx.customer_id,
        customer_name: customer?.name || 'Unknown',
        quantity: tx.quantity,
        price_per_egg: tx.price_per_egg,
        payment_status: tx.payment_status,
        purchase_date: tx.purchase_date,
        notes: tx.notes || '',
      })
    }
    loadData()
  }, [id, navigate])

  const handleSubmit = async (data: TransactionFormValues) => {
    if (!id) return
    setIsSaving(true)
    try {
      await transactionService.updateTransaction(id, data)
      navigate('/transactions', { replace: true })
    } catch (err) {
      console.error('Failed to update transaction:', err)
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!id) return
    await transactionService.deleteTransaction(id)
    navigate('/transactions', { replace: true })
  }

  const actionButton = (
    <button
      type="button"
      onClick={confirm.open}
      aria-label="Hapus transaksi"
      className="flex items-center justify-center w-11 h-11 rounded-full text-red-500 hover:bg-red-50 active:bg-red-100 transition-colors"
    >
      <Trash2 size={20} strokeWidth={2} />
    </button>
  )

  return (
    <div className="flex flex-col min-h-full bg-canvas">
      <PageHeader title="Edit Transaksi" showBack action={actionButton} />
      
      {defaultValues === null ? (
        <LoadingSpinner fullPage />
      ) : (
        <TransactionForm
          isEdit
          defaultValues={defaultValues}
          onSubmit={handleSubmit}
          isSaving={isSaving}
        />
      )}

      <ConfirmDialog
        {...confirm.getConfirmProps(handleDelete)}
        title="Hapus Transaksi?"
        message="Data transaksi ini akan dihapus permanen. Aksi ini tidak dapat dibatalkan."
        confirmLabel="Ya, hapus"
      />
    </div>
  )
}
