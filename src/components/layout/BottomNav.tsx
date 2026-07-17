import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  ArrowLeftRight,
  Users,
  Wallet,
  BarChart2,
  Settings,
} from 'lucide-react'

const NAV_ITEMS = [
  { to: '/',             label: 'Dashboard',  Icon: LayoutDashboard, id: 'nav-dashboard' },
  { to: '/transactions', label: 'Transaksi',  Icon: ArrowLeftRight,  id: 'nav-transaksi' },
  { to: '/customers',    label: 'Pelanggan',  Icon: Users,           id: 'nav-pelanggan' },
  { to: '/payments',     label: 'Pembayaran', Icon: Wallet,          id: 'nav-pembayaran' },
  { to: '/reports',      label: 'Laporan',    Icon: BarChart2,       id: 'nav-laporan' },
  { to: '/settings',     label: 'Pengaturan', Icon: Settings,        id: 'nav-pengaturan' },
] as const

export default function BottomNav() {
  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed bottom-0 left-0 right-0 h-nav bg-white border-t border-zinc-200 flex items-start pt-1 z-50"
    >
      {NAV_ITEMS.map(({ to, label, Icon, id }) => (
        <NavLink
          key={to}
          to={to}
          id={id}
          end={to === '/'}
          aria-label={label}
          className="flex-1 no-underline"
        >
          {({ isActive }) => (
            <div
              className={[
                'flex flex-col items-center justify-center gap-0.5 min-h-11 py-1',
                isActive ? 'text-zinc-900' : 'text-zinc-400',
              ].join(' ')}
            >
              <Icon
                size={20}
                strokeWidth={isActive ? 2.5 : 1.75}
                aria-hidden="true"
              />
              <span
                className={[
                  'text-[0.6rem] leading-none tracking-wide',
                  isActive ? 'font-semibold' : 'font-normal',
                ].join(' ')}
              >
                {label}
              </span>
            </div>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
