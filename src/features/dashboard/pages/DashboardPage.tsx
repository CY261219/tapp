import PageHeader from '@/components/layout/PageHeader'
import StatCard from '@/components/ui/StatCard'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import SalesSummary from '../components/SalesSummary'
import { useDashboard } from '../hooks/useDashboard'
import { Wallet, TrendingUp, Egg, AlertCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function DashboardPage() {
  const { stats, todayStats, isLoading } = useDashboard()

  return (
    <div className="flex flex-col min-h-full bg-canvas">
      <PageHeader title="Dashboard" />
      
      {isLoading || !stats || !todayStats ? (
        <LoadingSpinner fullPage />
      ) : (
        <div className="flex flex-col gap-6 px-4 py-5">
          {/* Main Today Summary */}
          <SalesSummary report={todayStats} />
          
          {/* All-time stats grid */}
          <section aria-labelledby="section-all-time" className="flex flex-col gap-3">
            <div className="flex items-center justify-between mb-1">
              <h3 id="section-all-time" className="text-sm font-bold text-zinc-900">
                Total Keseluruhan
              </h3>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <StatCard
                title="Total Omzet"
                value={stats.totalRevenue}
                icon={Wallet}
                isCurrency
              />
              <StatCard
                title="Total Profit"
                value={stats.totalProfit}
                icon={TrendingUp}
                isCurrency
                trend={stats.totalProfit >= 0 ? 'up' : 'down'}
              />
              <StatCard
                title="Telur Terjual"
                value={stats.totalEggs}
                icon={Egg}
                suffix=" butir"
              />
              
              <Link to="/payments" className="block no-underline outline-none">
                <StatCard
                  title="Piutang (Belum Lunas)"
                  value={stats.totalReceivables}
                  icon={AlertCircle}
                  isCurrency
                  trend="down"
                />
              </Link>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
