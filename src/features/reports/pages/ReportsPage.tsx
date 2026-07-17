import PageHeader from '@/components/layout/PageHeader'
import ReportFilter from '../components/ReportFilter'
import ReportSummary from '../components/ReportSummary'
import TransactionCard from '@/features/transactions/components/TransactionCard'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import EmptyState from '@/components/ui/EmptyState'
import { FileBarChart } from 'lucide-react'
import { useReports } from '../hooks/useReports'
import { customerService } from '@/features/customers/services/customerService'
import type { TransactionWithCustomer } from '@/types/transaction.types'
import { db } from '@/database/db'
import { useLiveQuery } from 'dexie-react-hooks'

export default function ReportsPage() {
  const filterProps = useReports()
  
  // Fetch customer map to enrich transactions
  const customers = useLiveQuery(() => customerService.getAll(), [db.customers], [])

  if (filterProps.isLoading || !filterProps.report || !customers) {
    return (
      <div className="flex flex-col min-h-full bg-canvas">
        <PageHeader title="Laporan" />
        <LoadingSpinner fullPage />
      </div>
    )
  }

  const customerMap = new Map(customers.map(c => [c.id, c.name]))
  
  const enrichedTransactions: TransactionWithCustomer[] = filterProps.report.transactions.map(tx => ({
    ...tx,
    customer_name: customerMap.get(tx.customer_id) || 'Unknown'
  }))

  return (
    <div className="flex flex-col min-h-full bg-canvas pb-8">
      <PageHeader title="Laporan" />
      
      <ReportFilter {...filterProps} />

      <div className="flex flex-col gap-6 p-4">
        <ReportSummary report={filterProps.report} />

        <section aria-labelledby="section-trx" className="flex flex-col gap-3">
          <h3 id="section-trx" className="text-sm font-bold text-zinc-900">
            Rincian Transaksi ({enrichedTransactions.length})
          </h3>
          
          <div className="flex flex-col gap-3">
            {enrichedTransactions.length === 0 ? (
              <EmptyState
                icon={FileBarChart}
                title="Tidak ada data"
                description="Tidak ada transaksi pada periode yang dipilih."
              />
            ) : (
              enrichedTransactions.map(tx => (
                <TransactionCard key={tx.id} transaction={tx} />
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
