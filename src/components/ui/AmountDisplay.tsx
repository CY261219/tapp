import { formatIDR } from '@/utils/currency'

type Size = 'sm' | 'md' | 'lg' | 'xl'

interface AmountDisplayProps {
  amount: number
  size?: Size
  className?: string
  isPrivate?: boolean
}

const SIZE_CLASS: Record<Size, string> = {
  sm: 'text-sm font-semibold',
  md: 'text-base font-bold',
  lg: 'text-xl font-bold',
  xl: 'text-3xl font-black',
}

export default function AmountDisplay({
  amount,
  size = 'md',
  className = 'text-zinc-900',
  isPrivate = false,
}: AmountDisplayProps) {
  return (
    <span className={`${SIZE_CLASS[size]} ${className} tabular-nums`}>
      {isPrivate ? 'Rp •••••••' : formatIDR(amount)}
    </span>
  )
}
