import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  onClick?: () => void
  className?: string
  noPadding?: boolean
}

export default function Card({ children, onClick, className = '', noPadding = false }: CardProps) {
  const isClickable = !!onClick

  return (
    <div
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        isClickable
          ? (e) => { if (e.key === 'Enter' || e.key === ' ') onClick() }
          : undefined
      }
      className={[
        'bg-white rounded-2xl border border-zinc-100 shadow-sm',
        noPadding ? '' : 'p-4',
        isClickable ? 'cursor-pointer active:bg-zinc-50 transition-colors duration-100 select-none' : '',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  )
}
