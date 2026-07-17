import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Users, Search } from 'lucide-react'
import PageHeader from '@/components/layout/PageHeader'
import CustomerCard from '../components/CustomerCard'
import EmptyState from '@/components/ui/EmptyState'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import { customerService } from '../services/customerService'
import { db } from '@/database/db'

export default function CustomerListPage() {
  const [search, setSearch] = useState('')

  // Live query fetching customers with stats.
  // Re-runs on customer, transaction, or payment_detail changes.
  const customers = useLiveQuery(
    () => customerService.getAllWithStats(),
    [db.customers, db.transactions, db.payment_details],
    undefined
  )

  const filteredCustomers = customers?.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="flex flex-col min-h-full bg-canvas">
      <PageHeader title="Pelanggan" />

      {/* Search Bar */}
      <div className="px-4 pt-4 pb-2 sticky top-0 bg-canvas z-10">
        <div className="relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama pelanggan..."
            className="w-full h-10 pl-10 pr-4 rounded-xl border border-zinc-200 bg-white text-sm focus:outline-none focus:border-zinc-900 focus:ring-2 focus:ring-zinc-100 transition-colors"
          />
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
        </div>
      </div>

      <div className="flex flex-col gap-3 p-4">
        {filteredCustomers === undefined ? (
          <LoadingSpinner fullPage />
        ) : filteredCustomers.length === 0 ? (
          <EmptyState
            icon={Users}
            title={search ? "Tidak ditemukan" : "Belum ada pelanggan"}
            description={
              search
                ? "Coba gunakan kata kunci lain."
                : "Data pelanggan akan otomatis dibuat saat Anda mencatat transaksi."
            }
          />
        ) : (
          filteredCustomers.map((customer) => (
            <CustomerCard key={customer.id} customer={customer} />
          ))
        )}
      </div>
    </div>
  )
}
