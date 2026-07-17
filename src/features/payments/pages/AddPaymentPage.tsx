import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import PageHeader from '@/components/layout/PageHeader'
import PaymentForm from '../components/PaymentForm'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import { paymentService } from '../services/paymentService'
import { customerService } from '@/features/customers/services/customerService'
import type { DebtTransaction } from '@/types/payment.types'
import type { Customer } from '@/types/customer.types'
import type { PaymentSelection } from '../services/paymentService'

export default function AddPaymentPage() {
  const { customerId } = useParams<{ customerId: string }>()
  const navigate = useNavigate()

  const [customer, setCustomer] = useState<Customer | null>(null)
  const [debts, setDebts] = useState<DebtTransaction[] | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    async function loadData() {
      if (!customerId) return navigate('/payments', { replace: true })
      
      const [cust, debtList] = await Promise.all([
        customerService.getAll().then(res => res.find(c => c.id === customerId)),
        paymentService.getCustomerDebt(customerId)
      ])
      
      if (!cust) return navigate('/payments', { replace: true })
      
      setCustomer(cust)
      setDebts(debtList)
    }
    loadData()
  }, [customerId, navigate])

  const handleSubmit = async (selections: PaymentSelection[]) => {
    if (!customerId) return
    setIsSaving(true)
    try {
      await paymentService.recordPayment(customerId, selections)
      // Navigate back to the debt list on success
      navigate('/payments', { replace: true })
    } catch (err) {
      console.error('Failed to record payment:', err)
    } finally {
      setIsSaving(false)
    }
  }

  if (!customer || !debts) {
    return (
      <div className="flex flex-col min-h-full bg-canvas">
        <PageHeader title="Penerimaan Pembayaran" showBack />
        <LoadingSpinner fullPage />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-full bg-canvas">
      <PageHeader 
        title={`Terima dari ${customer.name}`} 
        showBack 
      />
      
      {debts.length === 0 ? (
        <div className="p-8 text-center text-sm text-zinc-500">
          Tidak ada tagihan yang belum dibayar.
        </div>
      ) : (
        <PaymentForm
          debts={debts}
          onSubmit={handleSubmit}
          isSaving={isSaving}
        />
      )}
    </div>
  )
}
