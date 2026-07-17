import type { SelectHTMLAttributes } from 'react'
import type { UseFormRegisterReturn } from 'react-hook-form'
import { ChevronDown } from 'lucide-react'

interface SelectOption {
  value: string | number
  label: string
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  options: SelectOption[]
  placeholder?: string
  registration?: UseFormRegisterReturn
}

export default function Select({
  label,
  error,
  options,
  placeholder,
  registration,
  id,
  className = '',
  ...props
}: SelectProps) {
  const inputId = id ?? registration?.name

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={inputId} className="text-xs font-medium text-zinc-700 leading-none">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={inputId}
          {...registration}
          {...props}
          className={[
            'h-11 w-full rounded-xl border px-3.5 pr-9 text-sm text-zinc-900 bg-white',
            'appearance-none outline-none transition-colors duration-150 cursor-pointer',
            error
              ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
              : 'border-zinc-200 focus:border-zinc-900 focus:ring-2 focus:ring-zinc-100',
            className,
          ].join(' ')}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none"
          aria-hidden="true"
        />
      </div>
      {error && (
        <p role="alert" className="text-[0.75rem] text-red-600 leading-tight">
          {error}
        </p>
      )}
    </div>
  )
}
