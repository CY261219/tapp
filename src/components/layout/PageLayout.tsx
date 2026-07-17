import { useLocation, useOutlet } from 'react-router-dom'
import React from 'react'
import { AnimatePresence } from 'framer-motion'
import BottomNav from './BottomNav'

export default function PageLayout() {
  const location = useLocation()
  const outlet = useOutlet()

  return (
    <div className="flex flex-col min-h-dvh bg-canvas">
      <main className="flex-1 overflow-y-auto pb-safe-nav relative overflow-x-hidden">
        <AnimatePresence mode="wait" initial={false}>
          {outlet ? React.cloneElement(outlet as React.ReactElement, { key: location.pathname }) : null}
        </AnimatePresence>
      </main>
      <BottomNav />
    </div>
  )
}
