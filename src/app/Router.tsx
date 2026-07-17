import { createBrowserRouter, Navigate } from 'react-router-dom'
import PageLayout from '@/components/layout/PageLayout'

// Lazy-loaded pages — each feature loaded on demand
import { lazy, Suspense } from 'react'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

const DashboardPage = lazy(() => import('@/features/dashboard/pages/DashboardPage'))
const TransactionListPage = lazy(() => import('@/features/transactions/pages/TransactionListPage'))
const AddTransactionPage = lazy(() => import('@/features/transactions/pages/AddTransactionPage'))
const EditTransactionPage = lazy(() => import('@/features/transactions/pages/EditTransactionPage'))
const CustomerListPage = lazy(() => import('@/features/customers/pages/CustomerListPage'))
const CustomerDetailPage = lazy(() => import('@/features/customers/pages/CustomerDetailPage'))
const DebtListPage = lazy(() => import('@/features/payments/pages/DebtListPage'))
const AddPaymentPage = lazy(() => import('@/features/payments/pages/AddPaymentPage'))
const ReportsPage = lazy(() => import('@/features/reports/pages/ReportsPage'))
const SettingsPage = lazy(() => import('@/features/settings/pages/SettingsPage'))

import AnimatedPage from '@/components/layout/AnimatedPage'

function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<LoadingSpinner fullPage />}>
      <AnimatedPage>{children}</AnimatedPage>
    </Suspense>
  )
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PageLayout />,
    children: [
      { index: true, element: <SuspenseWrapper><DashboardPage /></SuspenseWrapper> },
      { path: 'transactions', element: <SuspenseWrapper><TransactionListPage /></SuspenseWrapper> },
      { path: 'transactions/add', element: <SuspenseWrapper><AddTransactionPage /></SuspenseWrapper> },
      { path: 'transactions/:id/edit', element: <SuspenseWrapper><EditTransactionPage /></SuspenseWrapper> },
      { path: 'customers', element: <SuspenseWrapper><CustomerListPage /></SuspenseWrapper> },
      { path: 'customers/:id', element: <SuspenseWrapper><CustomerDetailPage /></SuspenseWrapper> },
      { path: "payments", element: <SuspenseWrapper><DebtListPage /></SuspenseWrapper> },
      { path: "payments/:customerId/pay", element: <SuspenseWrapper><AddPaymentPage /></SuspenseWrapper> },
      { path: 'reports', element: <SuspenseWrapper><ReportsPage /></SuspenseWrapper> },
      { path: 'settings', element: <SuspenseWrapper><SettingsPage /></SuspenseWrapper> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])
