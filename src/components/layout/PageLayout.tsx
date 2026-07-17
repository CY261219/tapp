import { Outlet } from 'react-router-dom'
import BottomNav from './BottomNav'

export default function PageLayout() {
  return (
    <div className="flex flex-col min-h-dvh bg-canvas">
      <main className="flex-1 overflow-y-auto pb-safe-nav">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
