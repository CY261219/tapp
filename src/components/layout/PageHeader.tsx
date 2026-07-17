import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  onBack?: () => void
  action?: ReactNode
  showBack?: boolean
}

export default function PageHeader({ title, onBack, action, showBack = false }: PageHeaderProps) {
  const navigate = useNavigate()

  const handleBack = () => {
    if (onBack) onBack()
    else navigate(-1)
  }

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-zinc-200 flex items-center h-13 px-4 gap-2">
      {showBack && (
        <button
          type="button"
          onClick={handleBack}
          aria-label="Kembali"
          className="flex items-center justify-center w-11 h-11 rounded-full text-zinc-900 hover:bg-zinc-100 active:bg-zinc-200 transition-colors shrink-0 -ml-2"
        >
          <ArrowLeft size={20} strokeWidth={2} aria-hidden="true" />
        </button>
      )}

      <h1 className="flex-1 text-[1.0625rem] font-bold text-zinc-900 truncate leading-tight">
        {title}
      </h1>

      {action && <div className="shrink-0">{action}</div>}
    </header>
  )
}
