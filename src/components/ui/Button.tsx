import type { ReactNode } from 'react'
import type { HTMLMotionProps } from 'framer-motion'
import LoadingSpinner from './LoadingSpinner'

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends Omit<HTMLMotionProps<"button">, 'children'> {
  variant?: Variant
  size?: Size
  loading?: boolean
  fullWidth?: boolean
  children: ReactNode
}

const VARIANT_CLASS: Record<Variant, string> = {
  primary:   'bg-zinc-900 text-white border-transparent hover:bg-zinc-800 active:bg-zinc-950',
  secondary: 'bg-transparent text-zinc-900 border-zinc-300 hover:bg-zinc-50 active:bg-zinc-100',
  danger:    'bg-red-600 text-white border-transparent hover:bg-red-700 active:bg-red-800',
  ghost:     'bg-transparent text-zinc-500 border-transparent hover:bg-zinc-100 active:bg-zinc-200',
}

const SIZE_CLASS: Record<Size, string> = {
  sm: 'h-9  px-3.5 text-sm   rounded-lg',
  md: 'h-11 px-5   text-sm   rounded-xl',
  lg: 'h-12 px-6   text-[0.9375rem] rounded-xl',
}

import { motion } from 'framer-motion'

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  disabled,
  children,
  className = '',
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading

  return (
    <motion.button
      whileTap={!isDisabled ? { scale: 0.96 } : undefined}
      type="button"
      disabled={isDisabled}
      className={[
        'inline-flex items-center justify-center gap-2 font-semibold tracking-wide',
        'border transition-colors duration-150 select-none',
        'disabled:opacity-55 disabled:cursor-not-allowed',
        VARIANT_CLASS[variant],
        SIZE_CLASS[size],
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      {...props}
    >
      {loading ? <LoadingSpinner size="sm" /> : children}
    </motion.button>
  )
}
