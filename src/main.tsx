import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/index.css'
import App from './app/App'
import { seedDatabase } from './database/db'
import { registerSW } from 'virtual:pwa-register'

// Register PWA service worker with auto-update
if ('serviceWorker' in navigator) {
  registerSW({ immediate: true })
}

// Seed default data on first launch (no-op if already seeded)
seedDatabase().catch(() => {
  // Fail silently — app still works, user will just have 0 defaults
})

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Root element not found')

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
)
