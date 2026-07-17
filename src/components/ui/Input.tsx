import type { InputHTMLAttributes } from 'react'
import type { UseFormRegisterReturn } from 'react-hook-form'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  registration?: UseFormRegisterReturn
}

export default function Input({ label, error, registration, id, className = '', ...props }: InputProps) {
  const inputId = id ?? registration?.name

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-medium text-zinc-700 leading-none"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        {...registration}
        {...props}
        className={[
          'h-11 w-full rounded-xl border px-3.5 text-sm text-zinc-900 bg-white',
          'placeholder:text-zinc-400 outline-none transition-colors duration-150',
          error
            ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
            : 'border-zinc-200 focus:border-zinc-900 focus:ring-2 focus:ring-zinc-100',
          className,
        ].join(' ')}
      />
      {error && (
        <p role="alert" className="text-[0.75rem] text-red-600 leading-tight">
          {error}
        </p>
      )}
    </div>
  )
}
