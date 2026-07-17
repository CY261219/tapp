import type { TextareaHTMLAttributes } from 'react'
import type { UseFormRegisterReturn } from 'react-hook-form'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  registration?: UseFormRegisterReturn
}

export default function Textarea({ label, error, registration, id, className = '', ...props }: TextareaProps) {
  const inputId = id ?? registration?.name

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={inputId} className="text-xs font-medium text-zinc-700 leading-none">
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        rows={3}
        {...registration}
        {...props}
        className={[
          'w-full rounded-xl border px-3.5 py-3 text-sm text-zinc-900 bg-white resize-none',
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
