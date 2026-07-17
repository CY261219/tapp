import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHeader from '@/components/layout/PageHeader'
import TransactionForm from '../components/TransactionForm'
import { transactionService } from '../services/transactionService'
import type { TransactionFormValues } from '@/types/transaction.types'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function AddTransactionPage() {
  const navigate = useNavigate()
  const [isSaving, setIsSaving] = useState(false)
  const [defaultPrice, setDefaultPrice] = useState<number | null>(null)

  useEffect(() => {
    // Load default selling price from settings on mount
    transactionService.getDefaultSellingPrice().then(setDefaultPrice)
  }, [])

  const handleSubmit = async (data: TransactionFormValues) => {
    setIsSaving(true)
    try {
      await transactionService.createTransaction(data)
      navigate('/transactions', { replace: true })
    } catch (err) {
      console.error('Failed to save transaction:', err)
      // Ideally show a toast here in a real app, but this is fine for MVP
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="flex flex-col min-h-full bg-canvas">
      <PageHeader title="Tambah Transaksi" showBack />
      
      {defaultPrice === null ? (
        <LoadingSpinner fullPage />
      ) : (
        <TransactionForm
          defaultValues={{ price_per_egg: defaultPrice }}
          onSubmit={handleSubmit}
          isSaving={isSaving}
        />
      )}
    </div>
  )
}
