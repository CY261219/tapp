type Size = 'sm' | 'md' | 'lg'

interface LoadingSpinnerProps {
  size?: Size
  fullPage?: boolean
}

const SIZE_CLASS: Record<Size, string> = {
  sm: 'w-4 h-4 border-2',
  md: 'w-6 h-6 border-2',
  lg: 'w-8 h-8 border-[3px]',
}

export default function LoadingSpinner({ size = 'md', fullPage = false }: LoadingSpinnerProps) {
  const spinner = (
    <span
      role="status"
      aria-label="Memuat..."
      className={`inline-block rounded-full border-zinc-200 border-t-zinc-900 animate-spin ${SIZE_CLASS[size]}`}
    />
  )

  if (fullPage) {
    return (
      <div className="flex items-center justify-center min-h-48">
        {spinner}
      </div>
    )
  }

  return spinner
}
